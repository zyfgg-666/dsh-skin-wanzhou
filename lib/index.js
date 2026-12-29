/**
 * dsh-skin-wanzhou （挽昼皮肤） host half.
 *
 * host 侧做两件事：
 *  1. 把 assets/ 里的壁纸/挂件图通过 webServer 前缀路由发给浏览器
 *     （/dsh-skin-wanzhou/assets/*）。
 *  2. 互动挂件的余额代理：connection 路由 /api/dsh-skin-wanzhou/config
 *     与 /balance。用户在设置页填的 DeepSeek API Key 存在
 *     ~/.dsh/dsh-skin-wanzhou/config.json（0600），只用于向
 *     api.deepseek.com/user/balance 发 Authorization 头，绝不回传、
 *     绝不打日志（设置页只显示尾号）。
 * 所有视觉逻辑都在 lib/client.js。
 *
 * Fail-open：任何一步失败都只是「没有壁纸/没有余额」，绝不让 DSH 启动失败。
 */

import { readFileSync, statSync } from "node:fs";
import { mkdir, readFile, writeFile, chmod } from "node:fs/promises";
import { homedir } from "node:os";
import { dirname, extname, join, normalize, sep } from "node:path";
import { fileURLToPath } from "node:url";

export const name = "dsh-skin-wanzhou";
export const inject = ["webServer", "connection"];
export const VERSION = "0.8.3";
export const ASSET_PREFIX = "/dsh-skin-wanzhou/assets";
export const API_PREFIX = "/api/dsh-skin-wanzhou";
export const BALANCE_ROUTE = API_PREFIX + "/balance";
export const CONFIG_ROUTE = API_PREFIX + "/config";
export const DEFAULT_DEEPSEEK_BASE_URL = "https://api.deepseek.com";
export const TOP_UP_URL = "https://platform.deepseek.com/top_up";

const ASSET_DIR = fileURLToPath(new URL("../assets/", import.meta.url));

const MIME = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".mov": "video/quicktime",
  ".m4v": "video/x-m4v",
};

/** 文件扩展名 -> Content-Type，未知类型返回 null。纯函数。 */
export function mimeFor(filePath) {
  if (typeof filePath !== "string") return null;
  return MIME[extname(filePath).toLowerCase()] || null;
}

/**
 * 把请求路径解析成 assets 目录内的真实文件路径。
 * 拒绝：不属于本插件前缀、目录穿越（../、编码后的 %2e%2e 等）、
 * 绝对路径、空名、含 NUL、未知扩展名。纯函数（不碰文件系统）。
 *
 * @param pathname 例如 /dsh-skin-wanzhou/assets/wp05.jpg
 * @param rootDir assets 目录的绝对路径
 * @returns 解析后的绝对路径，或 null（应回 404）
 */
export function resolveAssetPath(pathname, rootDir) {
  if (typeof pathname !== "string" || typeof rootDir !== "string") return null;
  if (!pathname.startsWith(ASSET_PREFIX + "/")) return null;
  let rel;
  try {
    rel = decodeURIComponent(pathname.slice(ASSET_PREFIX.length + 1));
  } catch {
    return null; // 非法百分号转义
  }
  if (!rel || rel.includes("\0")) return null;
  if (rel.startsWith("/") || rel.startsWith("\\")) return null;
  if (!mimeFor(rel)) return null; // 只发图片 / 视频壁纸
  const root = rootDir.endsWith(sep) ? rootDir : rootDir + sep;
  const full = normalize(join(rootDir, rel));
  if (!full.startsWith(root)) return null; // 目录穿越
  return full;
}

function serveAsset(req, res) {
  try {
    const url = new URL((req && req.url) || "/", "http://localhost");
    const file = resolveAssetPath(url.pathname, ASSET_DIR);
    if (!file || !statSync(file).isFile()) {
      res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      res.end("not found");
      return;
    }
    const body = readFileSync(file);
    const headers = {
      "content-type": mimeFor(file),
      // 壁纸随包发布、内容不变，可以长缓存
      "cache-control": "public, max-age=31536000, immutable",
      "accept-ranges": "bytes",
    };
    // 视频壁纸：浏览器会发 Range 请求，支持 206 分段返回
    const range = req && req.headers && req.headers.range;
    const m = typeof range === "string" && /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (m && (m[1] !== "" || m[2] !== "")) {
      let start = m[1] === "" ? Math.max(0, body.byteLength - Number(m[2])) : Number(m[1]);
      let end = m[1] === "" || m[2] === "" ? body.byteLength - 1 : Number(m[2]);
      if (start > end || start >= body.byteLength) {
        res.writeHead(416, { "content-range": "bytes */" + body.byteLength });
        res.end();
        return;
      }
      end = Math.min(end, body.byteLength - 1);
      const slice = body.subarray(start, end + 1);
      headers["content-range"] = "bytes " + start + "-" + end + "/" + body.byteLength;
      headers["content-length"] = String(slice.byteLength);
      res.writeHead(206, headers);
      res.end(slice);
      return;
    }
    headers["content-length"] = String(body.byteLength);
    res.writeHead(200, headers);
    res.end(body);
  } catch {
    try {
      res.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      res.end("skin asset error");
    } catch {
      /* 响应已不可写，忽略 */
    }
  }
}

// ---------- 互动挂件：DeepSeek 余额代理 ----------
// 做法与 dsh-whale-danmaku 一致：key 存 host 侧 config 文件（0600），
// 浏览器永远拿不到 key 本体，只拿 hasKey + 尾号和余额数字。

function jsonResponse(status, payload) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

/** Normalize a DeepSeek GET /user/balance payload. Pure, exported for tests. */
export function parseBalance(payload) {
  if (!payload || typeof payload !== "object") return null;
  const infos = Array.isArray(payload.balance_infos) ? payload.balance_infos : [];
  const info = infos.find((i) => i && i.currency === "CNY") || infos[0];
  if (!info) return null;
  const num = (v) => {
    const n = Number(v);
    return Number.isFinite(n) ? n : 0;
  };
  return {
    isAvailable: payload.is_available !== false,
    currency: info.currency || "CNY",
    total: num(info.total_balance),
    granted: num(info.granted_balance),
    toppedUp: num(info.topped_up_balance),
  };
}

function configPath(env) {
  const home = (env.DSH_HOME || "").trim() || join(homedir(), ".dsh");
  return join(home, "dsh-skin-wanzhou", "config.json");
}

async function loadConfig(env) {
  try {
    const parsed = JSON.parse(await readFile(configPath(env), "utf8"));
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}

async function saveConfig(env, config) {
  const path = configPath(env);
  await mkdir(dirname(path), { recursive: true, mode: 0o700 });
  await writeFile(path, JSON.stringify(config, null, 2) + "\n", { mode: 0o600 });
  await chmod(path, 0o600).catch(() => {});
}

/**
 * Resolve DeepSeek access: env overrides win (tests route through a local
 * mock with a dummy key), then the settings-saved config file. The key is
 * only ever used in the Authorization header; never logged or returned.
 */
async function resolveAccess(env) {
  const config = await loadConfig(env);
  const apiKey = (env.DSH_SKIN_WANZHOU_DEEPSEEK_API_KEY || config.deepseekApiKey || "").trim();
  const baseUrl = (
    env.DSH_SKIN_WANZHOU_DEEPSEEK_BASE_URL ||
    config.deepseekBaseUrl ||
    DEFAULT_DEEPSEEK_BASE_URL
  ).replace(/\/+$/, "");
  return { apiKey, baseUrl };
}

function registerBalanceRoutes(ctx) {
  const env = process.env;
  const configHandler = async (request) => {
    if (request.method === "GET") {
      const { apiKey, baseUrl } = await resolveAccess(env);
      return jsonResponse(200, {
        ok: true,
        hasKey: Boolean(apiKey),
        keyTail: apiKey ? apiKey.slice(-4) : null,
        baseUrl,
        topUpUrl: TOP_UP_URL,
      });
    }
    if (request.method !== "POST") {
      return jsonResponse(405, { ok: false, code: "method_not_allowed" });
    }
    let body = null;
    try {
      body = await request.json();
    } catch {
      return jsonResponse(400, { ok: false, code: "bad_json" });
    }
    const config = await loadConfig(env);
    if (body && typeof body.apiKey === "string") {
      const key = body.apiKey.trim();
      if (key) config.deepseekApiKey = key;
      else delete config.deepseekApiKey;
    }
    await saveConfig(env, config);
    const { apiKey, baseUrl } = await resolveAccess(env);
    return jsonResponse(200, {
      ok: true,
      hasKey: Boolean(apiKey),
      keyTail: apiKey ? apiKey.slice(-4) : null,
      baseUrl,
      topUpUrl: TOP_UP_URL,
    });
  };

  const balanceHandler = async (request) => {
    if (request.method !== "GET") {
      return jsonResponse(405, { ok: false, code: "method_not_allowed" });
    }
    const { apiKey, baseUrl } = await resolveAccess(env);
    if (!apiKey) {
      return jsonResponse(200, { ok: false, code: "no_key", topUpUrl: TOP_UP_URL });
    }
    let resp;
    try {
      resp = await fetch(baseUrl + "/user/balance", {
        headers: { authorization: "Bearer " + apiKey, accept: "application/json" },
      });
    } catch {
      return jsonResponse(200, { ok: false, code: "fetch_failed", topUpUrl: TOP_UP_URL });
    }
    if (!resp.ok) {
      return jsonResponse(200, {
        ok: false,
        code: resp.status === 401 ? "bad_key" : "upstream_" + resp.status,
        topUpUrl: TOP_UP_URL,
      });
    }
    let payload = null;
    try {
      payload = await resp.json();
    } catch {
      return jsonResponse(200, { ok: false, code: "bad_payload", topUpUrl: TOP_UP_URL });
    }
    const balance = parseBalance(payload);
    if (!balance) {
      return jsonResponse(200, { ok: false, code: "bad_payload", topUpUrl: TOP_UP_URL });
    }
    return jsonResponse(200, { ok: true, balance, topUpUrl: TOP_UP_URL, at: Date.now() });
  };

  for (const [path, methods, handler] of [
    [BALANCE_ROUTE, ["GET"], balanceHandler],
    [CONFIG_ROUTE, ["GET", "POST"], configHandler],
  ]) {
    const register = () =>
      ctx.connection.fetch.register({ path, methods, requestBody: "buffered", fetch: handler });
    if (ctx && typeof ctx.effect === "function") ctx.effect(() => register());
    else register();
  }
}

export function apply(ctx) {
  try {
    if (ctx && ctx.connection && ctx.connection.fetch) registerBalanceRoutes(ctx);
  } catch (error) {
    try {
      ctx && ctx.logger && ctx.logger.warn &&
        ctx.logger.warn("[dsh-skin-wanzhou] balance route failed: " + String(error));
    } catch {
      /* fail-open */
    }
  }
  try {
    const ws = ctx && ctx.webServer;
    if (!ws || typeof ws.register !== "function") return;
    const register = () =>
      ws.register({ kind: "prefix", path: ASSET_PREFIX, handler: serveAsset });
    if (ctx && typeof ctx.effect === "function") {
      // 路由随插件卸载自动摘除
      ctx.effect(() => register());
    } else {
      register();
    }
  } catch (error) {
    try {
      ctx && ctx.logger && ctx.logger.warn &&
        ctx.logger.warn("[dsh-skin-wanzhou] asset route failed: " + String(error));
    } catch {
      /* fail-open */
    }
  }
}

export default { name, inject, apply };
