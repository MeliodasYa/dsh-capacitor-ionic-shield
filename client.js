/**
 * dsh-capacitor-ionic-shield — Browser UI (Apple HIG Capacitor Shield Workbench, zero external deps).
 */
window.__ModuleLoader__.load({
  id: "dsh-capacitor-ionic-shield",
  factory: (require) => {
    const React = require("react");
    const { useState, useEffect, useCallback } = React;
    const h = React.createElement;

    const PANEL_ID = "dsh-capacitor-ionic-shield-panel";
    const SIDE_ID = "dsh-capacitor-ionic-shield-side";
    const API_BASE = "/dsh-capacitor-ionic-shield/api";
    const STYLE_ID = "dsh-capacitor-ionic-shield-style";

    const I18N = {
      "en": {
        "filesScanned": "Files",
        "critical": "Critical",
        "liveAlerts": "Live Alerts",
        "scanning": "Auditing...",
        "title": "Capacitor Shield",
        "subtitle": "cleartext/remote URL · Wildcard Access · MixedContent · Debug Enabled · localStorage JWT",
        "auditTab": "Hybrid Risks",
        "guardTab": "capacitor.config Gen",
        "hits": "Hybrid Risks",
        "scanBtn": "Audit Capacitor/Cordova",
        "genBtn": "Generate Safe Config",
        "noScan": "Click Audit Capacitor/Cordova so remote pages can never call privileged native bridges.",
        "cleanMsg": "Hybrid app bundles local web assets, disables mixed content/debugging, and pins hosts."
      },
      "zh": {
        "filesScanned": "已扫文件",
        "critical": "高危",
        "liveAlerts": "写入告警",
        "scanning": "正在审计...",
        "title": "Capacitor Shield 混合端安全盾",
        "subtitle": "明文/远程 server.url · 通配导航 · 混合内容 · 生产开调试 · 明文存令牌",
        "auditTab": "混合端隐患",
        "guardTab": "安全配置生成",
        "hits": "混合端风险",
        "scanBtn": "审计 Capacitor",
        "genBtn": "生成加固配置",
        "noScan": "点击「审计 Capacitor」，防止远程网页接管原生摄像头与文件桥接插件。",
        "cleanMsg": "本地打包资源、禁明文与调试开关、白名单 allowNavigation 均已就位！"
      }
    };

    const CSS = `
.ci-root { --ci-bg:#f5f5f7; --ci-surface:#ffffff; --ci-glass:rgba(255,255,255,0.78); --ci-fill:rgba(118,118,128,0.12); --ci-border:rgba(60,60,67,0.12); --ci-text:#1d1d1f; --ci-text-2:rgba(29,29,31,0.68); --ci-blue:#0071e3; --ci-green:#248a3d; --ci-red:#d70015; --ci-red-tint:rgba(255,59,48,0.14); --ci-font:-apple-system,BlinkMacSystemFont,"SF Pro Display","SF Pro Text","PingFang SC",sans-serif; --ci-mono:ui-monospace,"SF Mono",Menlo,Consolas,monospace; font-family:var(--ci-font); color:var(--ci-text); background:var(--ci-bg); height:100%; display:flex; flex-direction:column; overflow:hidden; -webkit-font-smoothing:antialiased; }
html.dark .ci-root,[data-theme="dark"] .ci-root,[data-color-mode="dark"] .ci-root { --ci-bg:#000000; --ci-surface:#1c1c1e; --ci-glass:rgba(28,28,30,0.78); --ci-fill:rgba(118,118,128,0.24); --ci-border:rgba(255,255,255,0.12); --ci-text:#f5f5f7; --ci-text-2:rgba(245,245,247,0.70); --ci-blue:#0a84ff; --ci-green:#30d158; --ci-red:#ff453a; --ci-red-tint:rgba(255,69,58,0.18); }
@media (prefers-color-scheme:dark) { .ci-root { --ci-bg:#000000; --ci-surface:#1c1c1e; --ci-glass:rgba(28,28,30,0.78); --ci-fill:rgba(118,118,128,0.24); --ci-border:rgba(255,255,255,0.12); --ci-text:#f5f5f7; --ci-text-2:rgba(245,245,247,0.70); --ci-blue:#0a84ff; --ci-green:#30d158; --ci-red:#ff453a; --ci-red-tint:rgba(255,69,58,0.18); } }
.ci-num { font-variant-numeric:tabular-nums; }
.ci-bar { display:flex; align-items:center; justify-content:space-between; gap:10px; padding:12px 16px; background:var(--ci-glass); backdrop-filter:blur(20px) saturate(180%); border-bottom:1px solid var(--ci-border); flex-wrap:wrap; }
.ci-seg { display:inline-flex; padding:2px; gap:2px; background:var(--ci-fill); border-radius:10px; }
.ci-seg button { border:0; background:transparent; color:var(--ci-text-2); font-size:12px; font-weight:500; padding:4px 10px; border-radius:8px; cursor:pointer; }
.ci-seg button[aria-selected="true"] { background:var(--ci-surface); color:var(--ci-text); box-shadow:0 1px 3px rgba(0,0,0,0.12); }
.ci-btn { border:0; border-radius:9999px; font-size:12px; font-weight:500; padding:6px 13px; cursor:pointer; background:var(--ci-fill); color:var(--ci-text); }
.ci-btn-primary { background:var(--ci-blue); color:#fff; }
.ci-body { flex:1; overflow-y:auto; padding:14px 16px; display:flex; flex-direction:column; gap:12px; }
.ci-bento { display:grid; grid-template-columns:repeat(auto-fit,minmax(135px,1fr)); gap:10px; }
.ci-card { background:var(--ci-surface); border:1px solid var(--ci-border); border-radius:14px; padding:13px 15px; }
.ci-kpi-label { font-size:11px; color:var(--ci-text-2); font-weight:500; }
.ci-kpi-val { font-size:21px; font-weight:600; letter-spacing:-0.025em; margin-top:3px; }
.ci-pill { display:inline-flex; align-items:center; gap:6px; padding:3px 9px; border-radius:9999px; font-size:11px; font-weight:600; border:1px solid var(--ci-border); background:var(--ci-fill); cursor:pointer; }
.ci-badge { display:inline-flex; align-items:center; padding:2px 8px; border-radius:9999px; font-size:11px; font-weight:600; }
.ci-area { width:100%; min-height:110px; box-sizing:border-box; background:var(--ci-fill); border:1px solid transparent; border-radius:10px; padding:9px 11px; color:var(--ci-text); font-family:var(--ci-mono); font-size:12px; outline:none; resize:vertical; }
`;

    function ensureStyle() { if (typeof document !== "undefined" && !document.getElementById(STYLE_ID)) { const el = document.createElement("style"); el.id = STYLE_ID; el.textContent = CSS; document.head.appendChild(el); } }
    function GlyphIcon({ size = 18 }) {
      return h("svg", { width: size, height: size, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" },
        h("path", { d: "M5 7L19 7M5 17L19 17M12 3L12 7M12 17L12 21" })
      );
    }
    async function apiFetch(route, opts = {}) { const res = await fetch(`${API_BASE}${route}`, { headers: { "Content-Type": "application/json", ...(opts.headers || {}) }, ...opts }); return res.json(); }
    class ErrorBoundary extends React.Component {
      constructor(props) { super(props); this.state = { error: null }; }
      static getDerivedStateFromError(error) { return { error }; }
      render() { return this.state.error ? h("div", { className: "ci-root", style: { padding: 16 } }, String(this.state.error.message || this.state.error)) : this.props.children; }
    }

    function MainPanel({ defaultLang = "zh" }) {
      const [lang, setLang] = useState(defaultLang);
      const t = I18N[lang] || I18N.en;
      const [tab, setTab] = useState("audit");
      const [state, setState] = useState(null);
      const [scan, setScan] = useState(null);
      const [ifaceIn, setIfaceIn] = useState("appId=com.example.app allowedHost=api.example.com");
      const [gRes, setGRes] = useState(null);
      const [busy, setBusy] = useState(false);

      useEffect(() => { ensureStyle(); }, []);
      const refresh = useCallback(async () => { try { const r = await apiFetch("/state"); if (r?.ok) { setState(r); if (r.lastScan) setScan(r.lastScan); } } catch {} }, []);
      useEffect(() => { refresh(); }, [refresh]);

      async function runScan() { setBusy(true); try { const r = await apiFetch("/scan", { method: "POST", body: JSON.stringify({}) }); if (r?.ok) setScan(r); } finally { setBusy(false); } }
      async function genGuard() { setBusy(true); try { setGRes(await apiFetch("/generate", { method: "POST", body: JSON.stringify({ input: ifaceIn }) })); } finally { setBusy(false); } }

      return h("div", { className: "ci-root" },
        h("div", { className: "ci-bar" },
          h("div", { style: { display: "flex", alignItems: "center", gap: 10 } }, h(GlyphIcon, { size: 19 }),
            h("div", null, h("div", { style: { fontSize: 14, fontWeight: 600, letterSpacing: "-0.02em" } }, t.title), h("div", { style: { fontSize: 11, color: "var(--ci-text-2)" } }, t.subtitle))
          ),
          h("div", { style: { display: "flex", alignItems: "center", gap: 8 } },
            h("div", { className: "ci-seg" },
              h("button", { "aria-selected": tab === "audit", onClick: () => setTab("audit") }, t.auditTab),
              h("button", { "aria-selected": tab === "guard", onClick: () => setTab("guard") }, t.guardTab)
            ),
            h("button", { className: "ci-btn", onClick: () => setLang(lang === "zh" ? "en" : "zh") }, lang === "zh" ? "EN" : "中文"),
            h("button", { className: "ci-btn ci-btn-primary", disabled: busy, onClick: runScan }, busy ? t.scanning : t.scanBtn)
          )
        ),
        h("div", { className: "ci-body" },
          h("div", { className: "ci-bento ci-num" },
            h("div", { className: "ci-card" }, h("div", { className: "ci-kpi-label" }, t.filesScanned), h("div", { className: "ci-kpi-val" }, scan?.filesScanned ?? 0)),
            h("div", { className: "ci-card" }, h("div", { className: "ci-kpi-label" }, t.hits), h("div", { className: "ci-kpi-val", style: { color: (scan?.totalFindings || 0) > 0 ? "var(--ci-red)" : "var(--ci-green)" } }, scan?.totalFindings ?? 0)),
            h("div", { className: "ci-card" }, h("div", { className: "ci-kpi-label" }, t.critical), h("div", { className: "ci-kpi-val", style: { color: (scan?.criticalCount || 0) > 0 ? "var(--ci-red)" : "var(--ci-text)" } }, scan?.criticalCount ?? 0)),
            h("div", { className: "ci-card" }, h("div", { className: "ci-kpi-label" }, t.liveAlerts), h("div", { className: "ci-kpi-val" }, state?.liveAlerts?.length ?? 0))
          ),
          tab === "audit" && (!scan ? h("div", { className: "ci-card", style: { color: "var(--ci-text-2)", fontSize: 13 } }, t.noScan)
            : scan.totalFindings === 0 ? h("div", { className: "ci-card", style: { color: "var(--ci-green)", fontSize: 13, fontWeight: 500 } }, t.cleanMsg)
            : h("div", { style: { display: "flex", flexDirection: "column", gap: 8 } },
                ...scan.findings.slice(0, 60).map((f, idx) => h("div", { key: idx, className: "ci-card" },
                  h("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center" } },
                    h("span", { style: { fontFamily: "var(--ci-mono)", fontWeight: 600, fontSize: 12.5 } }, `${f.file}:${f.line}:${f.column}`),
                    h("span", { className: "ci-badge", style: { background: "var(--ci-red-tint)", color: "var(--ci-red)" } }, `${f.severity} · ${f.ruleId}`)
                  ),
                  h("div", { style: { fontSize: 12, color: "var(--ci-text-2)", marginTop: 4 } }, f.message),
                  h("div", { style: { fontSize: 11.5, color: "var(--ci-green)", marginTop: 4 } }, f.fixHint)
                )))),
          tab === "guard" && h("div", { className: "ci-card", style: { display: "flex", flexDirection: "column", gap: 10 } },
            h("textarea", { className: "ci-area", value: ifaceIn, onChange: (e) => setIfaceIn(e.target.value) }),
            h("div", null, h("button", { className: "ci-btn ci-btn-primary", disabled: busy, onClick: genGuard }, t.genBtn)),
            gRes && h("pre", { style: { fontFamily: "var(--ci-mono)", fontSize: 11.5, background: "var(--ci-fill)", padding: "8px 10px", borderRadius: 10, margin: 0, overflowX: "auto" } }, gRes.code || JSON.stringify(gRes, null, 2))
          )
        )
      );
    }

    function HeaderPill({ onClick }) {
      const [scan, setScan] = useState(null);
      useEffect(() => { ensureStyle(); let a = true; const l = async () => { try { const r = await apiFetch("/state"); if (a && r?.ok) setScan(r.lastScan); } catch {} }; l(); const t = setInterval(l, 15000); return () => { a = false; clearInterval(t); }; }, []);
      const c = scan?.totalFindings ?? 0;
      return h("button", { className: "ci-pill ci-num", onClick, title: "Open Capacitor Shield" },
        h("span", { style: { width: 7, height: 7, borderRadius: "50%", background: !scan ? "#8e8e93" : c > 0 ? "#ff3b30" : "#34c759", display: "inline-block" } }),
        h("span", null, scan ? `CAP · ${c} risks` : "CAP · Ready")
      );
    }

    function apply(ctx) {
      const lang = String(ctx?.locale?.current || (typeof navigator !== "undefined" ? navigator.language : "zh")).toLowerCase().startsWith("zh") ? "zh" : "en";
      const wrap = () => () => h(ErrorBoundary, null, h(MainPanel, { defaultLang: lang }));
      try {
        ctx.slots?.inject?.("main", function* () { yield ctx.slots.register({ name: "main", key: PANEL_ID }, wrap()); });
        ctx.slots?.inject?.("sidebar.panellist", () => ctx.slots.register({ name: "sidebar.panellist", id: PANEL_ID, order: 281, label: () => "Capacitor Shield" }, () => h(GlyphIcon, { size: 18 })));
      } catch {}
      try {
        ctx.effect?.(() => ctx.sidebarRightTabs?.register?.({
          id: SIDE_ID, kind: SIDE_ID, priority: "extension", title: () => "Capacitor Shield",
          guide: [{ id: "ciguide", order: 271, title: () => "Capacitor Shield", description: () => "Capacitor & Cordova Hybrid-App Bridge & Config Auditor" }],
        }), "dsh-capacitor-ionic-shield: side tab");
        ctx.slots?.inject?.("sidebar.right.pane.tab", () => ctx.slots.register({ name: "sidebar.right.pane.tab", key: SIDE_ID }, wrap()));
        ctx.slots?.inject?.("conversation.session.header.utilities", () => ctx.slots.register({ name: "conversation.session.header.utilities", id: "dsh-capacitor-ionic-shield-hdr", order: 253 }, () =>
          h(HeaderPill, { onClick: () => ctx.sidebarRight?.open?.({ kind: SIDE_ID }) || ctx.layout?.openPanel?.(PANEL_ID) })
        ));
      } catch {}
    }

    return { apply, inject: ["slots", "locale", "sidebarRightTabs", "sidebarRight", "layout"] };
  },
});
