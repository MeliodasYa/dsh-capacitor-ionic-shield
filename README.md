# dsh-capacitor-ionic-shield

Zero-token Capacitor & Cordova hybrid-mobile security auditor: flags server.cleartext:true or dev server.url left in capacitor.config, wildcard <access origin='*'/> / allow-navigation href='*', allowMixedContent:true, localStorage auth tokens, and webContentsDebuggingEnabled:true in prod.

Built for **DeepSeek Harness (`dsh`)**: zero npm dependencies, zero LLM tokens, owner-only API routes.

## Agent tools

- `capacitor_ionic_shield_scan`: Scan capacitor.config/config.xml/src for cleartext/remote server.url, wildcard access/allow-navigation, allowMixedContent, webContentsDebuggingEnabled, and localStorage tokens.
- `capacitor_ionic_shield_generate_config`: Generate hardened capacitor.config.ts with strict allowNavigation & disabled debugging from 'appId=com.example.app allowedHost=api.example.com'.

## Develop

```bash
npm run check
```

## License

MIT
