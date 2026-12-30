export default {
  devIndicators: false,
  turbopack: {
    rules: {
      "src/Rsvp.tsx": { loaders: ["./scripts/vite-rsvp-env.cjs"] }
    }
  },
  env: { NEXT_PUBLIC_RSVP_URL: process.env.VITE_GOOGLE_SCRIPT_URL || "" }
}
