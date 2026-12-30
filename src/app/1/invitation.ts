/* Wedding details for /1 only. */
export const INVITATION = {
  couple: {
    first: "Amaya",
    second: "Ruwan",
    sinhala: ["අමායා", "රුවන්"],
    monogram: ["A", "R"],
  },
  /* same order as the couple; the Sinhala wording names the father and says "එම මහත්මිය" for the mother */
  parents: [
    {
      en: ["Beloved daughter of", "Mr.\u00a0Sunil\u00a0Perera &\u00a0Mrs.\u00a0Kumari\u00a0Perera"],
      si: ["සුනිල් පෙරේරා මහතා සහ එම මහත්මියගේ", "ආදරණීය දියණිය"],
    },
    {
      en: ["Beloved son of", "Mr.\u00a0Nimal\u00a0Fernando &\u00a0Mrs.\u00a0Malini\u00a0Fernando"],
      si: ["නිමල් ප්‍රනාන්දු මහතා සහ එම මහත්මියගේ", "ආදරණීය පුත්"],
    },
  ],
  date: {
    weekday: "Sunday",
    day: "16",
    daySuffix: "th",
    monthYear: "May 2027",
    /* start of the day (first agenda item), Sri Lanka time; used by the countdown */
    startsAt: "2027-05-16T09:00:00+05:30",
  },
  reception: {
    time: "9.00 AM",
    hall: "Grand Ballroom",
    venue: "Hilton Colombo",
  },
  agenda: [
    { time: "09:00", si: "අමුත්තන් පිළිගැනීම", en: "Welcoming our guests" },
    { time: "09:20", si: "පොරුවේ චාරිත්‍රය", en: "Poruwa ceremony" },
    { time: "10:30", si: "ආශිර්වාද හා සුබ පැතුම්", en: "Blessings and good wishes" },
    { time: "11:30", si: "ඡායාරූප සඳහා වේලාව", en: "Time for photographs" },
    { time: "11:30", si: "මංගල භෝජන සංග්‍රහය", en: "Wedding feast" },
    { time: "15:00", si: "මනාල යුවළගේ පිටව යාම", en: "Departure of the couple" },
  ],
  /* Google Apps Script web app URL (ends with /exec) — see scripts/rsvp-apps-script.gs */
  rsvpScriptUrl: "",
  contacts: [
    { name: "Amaya", phone: "071 ****" },
    { name: "Ruwan", phone: "071 ****" },
  ],
} as const;
