import { useEffect, useState } from "react";

import { INVITATION } from "./invitation";
import RsvpForm from "./Rsvp";

const START = new Date(INVITATION.date.startsAt).getTime();

function Countdown() {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const left = Math.floor((START - now) / 1000);
  if (left <= 0) return <p className="count-over">The celebration has begun</p>;

  const units = [
    ["Days", Math.floor(left / 86400)],
    ["Hours", Math.floor(left / 3600) % 24],
    ["Minutes", Math.floor(left / 60) % 60],
    ["Seconds", left % 60],
  ] as const;

  return (
    <div className="count" role="timer">
      {units.map(([label, value]) => (
        <div key={label}>
          <span className="count-num">{String(value).padStart(2, "0")}</span>
          <span className="count-label">{label}</span>
        </div>
      ))}
    </div>
  );
}

function Place({ event, name, detail, time, map }: Record<"event" | "name" | "detail" | "time" | "map", string>) {
  return (
    <div className="place">
      <p className="place-small">{event}</p>
      <h3 className="place-name">{name}</h3>
      <p className="place-small">{detail}</p>
      <p className="place-small">{time}</p>
      <a
        className="map-btn"
        href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(map)}`}
        target="_blank"
        rel="noreferrer"
        aria-label={`View map for ${name}`}
      >
        View map
      </a>
    </div>
  );
}

/* Wraps only between the two parents, never inside a name */
function Parents({ lines }: { lines: readonly [string, string] }) {
  return (
    <p className="invite-parents">
      <span className="inline-block">{lines[0]}</span> <span className="inline-block">{lines[1]}</span>
    </p>
  );
}

/* Sections below the hero, reached by scrolling once the envelope is open */
export default function Details({ guestName, onClose }: { guestName: string | null; onClose: () => void }) {
  const { parents, date, ceremony, reception, contacts } = INVITATION;

  return (
    <div className="details">
      <section id="invitation" className="section invite">
        <Parents lines={parents[0]} />
        <p>together with</p>
        <Parents lines={parents[1]} />
        {guestName ? (
          <>
            <p className="invite-request">request the pleasure of the presence of</p>
            <p className="invite-guest">{guestName}</p>
          </>
        ) : (
          <p className="invite-request">request the pleasure of your presence</p>
        )}
        <p>to celebrate the marriage of their children</p>
      </section>

      <section id="countdown" className="section">
        <h2 className="section-title">Countdown</h2>
        <p className="section-sub">
          {date.weekday}, {date.day} {date.monthYear}
        </p>
        <Countdown />
      </section>

      <section id="location" className="section">
        <h2 className="section-title">Location</h2>
        <Place
          event="Holy Matrimony"
          name={ceremony.church}
          detail={ceremony.area}
          time={`At ${ceremony.time}`}
          map={`${ceremony.church} ${ceremony.area} Colombo`}
        />
        <Place
          event="Reception"
          name={reception.venue}
          detail={reception.hall}
          time={`From ${reception.time} onwards`}
          map={reception.venue}
        />
      </section>

      <section id="rsvp" className="section">
        <h2 className="section-title">RSVP</h2>
        <RsvpForm defaultName={guestName ?? ""} />
        <div className="contacts">
          {contacts.map(({ name, phone }) =>
            /* a masked sample number cannot be called, so it is plain text */
            phone.includes("*") ? (
              <p key={name}>
                {name} {phone}
              </p>
            ) : (
              <a key={name} href={`tel:${phone.replace(/\s/g, "")}`}>
                {name} {phone}
              </a>
            ),
          )}
        </div>
      </section>

      <button type="button" className="link-btn" onClick={onClose}>
        Close invitation
      </button>
    </div>
  );
}
