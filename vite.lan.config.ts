import baseConfig from './vite.config'

// dev server for LAN/Tailscale access: vite 8 refuses unknown Host headers by default;
// the tailnet domain and local IPs are exactly who this instance serves. Untracked,
// used only with `vite --config vite.lan.config.ts`.
export default {
  ...baseConfig,
  server: {
    ...baseConfig.server,
    host: '0.0.0.0',
    allowedHosts: true,
  },
}
