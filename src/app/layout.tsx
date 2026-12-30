import "../index.css";
import "./1/rsvp.css";

export const metadata = { icons: { icon: "/favicon.png" } };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="si"><body>{children}</body></html>;
}
