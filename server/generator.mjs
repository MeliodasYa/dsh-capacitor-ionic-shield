function parseKv(input) {
  const out = {};
  for (const part of String(input || "").trim().split(/\s+/)) {
    const idx = part.indexOf("=");
    if (idx > 0) out[part.slice(0, idx).trim()] = part.slice(idx + 1).trim();
  }
  return out;
}
export function generate({ input = "appId=com.example.app allowedHost=api.example.com" } = {}) {
  const kv = parseKv(input);
  const appId = kv.appId || "com.example.app";
  const allowedHost = kv.allowedHost || "api.example.com";
  if (!/^[a-zA-Z0-9.-]+$/.test(appId) || allowedHost === "*") {
    return { ok: false, error: "appId must be valid reverse-DNS and allowedHost cannot be '*'." };
  }
  const lines = [
    "export default {",
    "  appId: " + JSON.stringify(appId) + ",",
    "  webDir: \"dist\",",
    "  server: { androidScheme: \"https\", cleartext: false, allowNavigation: [" + JSON.stringify(allowedHost) + "] },",
    "  android: { allowMixedContent: false, webContentsDebuggingEnabled: false },",
    "};",
  ];
  return { ok: true, appId, allowedHost, code: lines.join("\n") + "\n" };
}
