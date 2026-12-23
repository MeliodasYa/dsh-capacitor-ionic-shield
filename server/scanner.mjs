import path from "node:path";

const EXTS = new Set([".swift", ".plist", ".xml", ".kt", ".java", ".dart", ".cs", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".py", ".html", ".sql", ".json", ".yml", ".yaml", ".hcl", ".conf", ".sh"]);

export function isEligibleFile(filePath) {
  const norm = String(filePath || "").toLowerCase();
  const base = path.basename(norm);
  if (norm.endsWith(".d.ts") || norm.endsWith(".min.js") || base === "package-lock.json" || base === "last-scan.json") return false;
  return EXTS.has(path.extname(norm));
}

function codeLines(text, ext) {
  let src = String(text || "");
  const hashComment = ext === ".py" || ext === ".yml" || ext === ".yaml" || ext === ".hcl" || ext === ".conf" || ext === ".sh";
  const sqlComment = ext === ".sql";
  if (!hashComment && !sqlComment && ext !== ".xml" && ext !== ".plist" && ext !== ".html") src = src.replace(/\/\*[\s\S]*?\*\//g, (m) => m.replace(/[^\n]/g, " "));
  return src.split(/\r?\n/).map((line) => {
    if (hashComment) return line.replace(/(^|\s)#.*$/, "$1");
    if (sqlComment) return line.replace(/(^|\s)--.*$/, "$1");
    return line.replace(/(^|[^:"'\\])\/\/.*$/, "$1");
  });
}

export function scanText(rawText, fileLabel = "capacitor.config.ts") {
  const ext = path.extname(String(fileLabel).toLowerCase());
  const rawLines = String(rawText || "").split(/\r?\n/);
  const lines = codeLines(rawText, ext);
  const findings = [];
  const push = (ruleId, severity, i, col, message, fixHint) => {
    findings.push({ ruleId, severity, file: fileLabel, line: i + 1, column: Math.max(1, col + 1), snippet: String(rawLines[i] || "").trim().slice(0, 140), message, fixHint });
  };
  for (let i = 0; i < lines.length; i += 1) {
    const code = lines[i];
    if (!code.trim()) continue;
    if (/cleartext\s*:\s*true\b|url\s*:\s*["']http:\/\//.test(code)) {
      push("CAP_CLEARTEXT_OR_REMOTE_SERVER_URL", "CRITICAL", i, 0,
        "Enabling server.cleartext: true or plaintext server.url exposes the hybrid WebView bridge to MITM takeover.",
        "Serve bundled assets locally over https scheme and remove dev server.url.");
    }
    if (/<(?:access|allow-navigation|allow-intent)[^>]+(?:origin|href)\s*=\s*["']\*["']/.test(code)) {
      push("CAP_WILDCARD_ACCESS_OR_NAVIGATION", "CRITICAL", i, 0,
        "Wildcard <access origin='*'/> or <allow-navigation href='*'/> lets arbitrary sites load inside the native bridge.",
        "Pin allowNavigation strictly to explicit trusted HTTPS domains.");
    }
    if (/allowMixedContent\s*:\s*true\b/.test(code)) {
      push("CAP_ALLOW_MIXED_CONTENT_TRUE", "HIGH", i, 0,
        "allowMixedContent: true lets insecure HTTP scripts execute inside an HTTPS hybrid WebView.",
        "Keep android.allowMixedContent: false.");
    }
    if (/webContentsDebuggingEnabled\s*:\s*true\b/.test(code)) {
      push("CAP_WEB_DEBUGGING_ENABLED_PROD", "HIGH", i, 0,
        "webContentsDebuggingEnabled: true lets local attackers inspect WebView DOM, storage, and native bridges.",
        "Disable webContentsDebuggingEnabled in production builds.");
    }
    if (/localStorage\.setItem\s*\([^)]*(?:auth|jwt|session|refresh|bearer)/i.test(code)) {
      push("CAP_LOCALSTORAGE_AUTH_TOKEN", "HIGH", i, 0,
        "Persisting mobile auth tokens in WebView localStorage lacks hardware Keychain/Keystore protection.",
        "Store tokens via native Keychain/Keystore Capacitor secure-storage plugins.");
    }
  }
  return findings;
}
