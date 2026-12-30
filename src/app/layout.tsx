import "../index.css";
import "../envelope.css";
import { INVITATION } from "../invitation";

export const metadata = {
  title: INVITATION.couple.first + " & " + INVITATION.couple.second + " | Wedding Invitation",
  icons: { icon: "/favicon.png" }
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
