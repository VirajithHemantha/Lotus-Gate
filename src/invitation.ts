/* Wedding details shared by the invitation and the /admin link generator */
export const INVITATION = {
  couple: {
    first: "Amaya",
    second: "Ruwan",
    monogram: ["A", "R"],
  },
  /* each family is printed on two lines */
  parents: [
    ["Mr. Sunil Perera", "& Mrs. Kumari Perera"],
    ["Mr. Nimal Fernando", "& Mrs. Malini Fernando"],
  ],
  date: {
    weekday: "Sunday",
    day: "16",
    daySuffix: "th",
    monthYear: "May 2027",
    /* ceremony start, Sri Lanka time; used by the countdown */
    startsAt: "2027-05-16T16:00:00+05:30",
  },
  ceremony: {
    time: "4.00 PM",
    church: "St. Mary's Church",
    area: "Bambalapitiya",
  },
  reception: {
    time: "7.00 PM",
    hall: "Grand Ballroom",
    venue: "Hilton Colombo",
  },
  /* Google Apps Script web app URL (ends with /exec) — see scripts/rsvp-apps-script.gs */
  rsvpScriptUrl: "",
  contacts: [
    { name: "Amaya", phone: "071 ****" },
    { name: "Ruwan", phone: "071 ****" },
  ],
} as const;
