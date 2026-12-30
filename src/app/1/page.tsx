import { INVITATION } from "./invitation";
import LotusInvitation from "./LotusInvitation";

export const metadata = {
  title: INVITATION.couple.first + " & " + INVITATION.couple.second + " | Wedding Invitation"
};

export default function Page() {
  /* split so the page can set the day large between the weekday and the month */
  const dates = ["si-LK", "en-GB"].map(locale => {
    const parts = new Intl.DateTimeFormat(locale, {
      weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Colombo"
    }).formatToParts(new Date(INVITATION.date.startsAt));
    const get = (type: string) => parts.find(part => part.type === type)?.value ?? "";
    return { weekday: get("weekday"), day: get("day"), month: get("month"), year: get("year") };
  });
  return <LotusInvitation dates={dates} />;
}
