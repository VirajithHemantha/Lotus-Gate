// Adapt the original Vite component only when Next.js compiles it.
module.exports = function adaptRsvpEnv(source) {
  return source.replace("import.meta.env.VITE_GOOGLE_SCRIPT_URL", "process.env.NEXT_PUBLIC_RSVP_URL");
};
