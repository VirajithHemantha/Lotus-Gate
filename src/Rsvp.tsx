import { useState, type FormEvent } from "react";

import { INVITATION } from "./invitation";

const SCRIPT_URL: string = INVITATION.rsvpScriptUrl || import.meta.env.VITE_GOOGLE_SCRIPT_URL || "";

type Status = "idle" | "sending" | "success" | "error";

export default function RsvpForm({ defaultName }: { defaultName: string }) {
  const [name, setName] = useState(defaultName);
  const [attending, setAttending] = useState<"yes" | "no">("yes");
  const [guests, setGuests] = useState("1");
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError("Please enter your name.");
      setStatus("error");
      return;
    }
    if (!SCRIPT_URL) {
      setError("RSVP is not connected yet. Please contact the couple directly.");
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(SCRIPT_URL, {
        method: "POST",
        body: new URLSearchParams({
          action: "rsvp",
          name: name.trim(),
          attending,
          guests: attending === "yes" ? guests : "0",
          invitee: defaultName,
          userAgent: navigator.userAgent,
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      const data = (await res.json().catch(() => ({ ok: true }))) as { ok?: boolean };
      if (data.ok === false) throw new Error("rejected");
      setStatus("success");
    } catch {
      setError("Something went wrong. Please try again.");
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rsvp-done">
        <p className="rsvp-thanks">Thank you</p>
        <p>
          {attending === "yes"
            ? "We can't wait to celebrate with you."
            : "You will be missed. Thank you for letting us know."}
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rsvp-form">
      <label className="rsvp-label">
        Name
        <input
          className="rsvp-input"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your name"
          autoComplete="name"
        />
      </label>

      <div className="rsvp-choice" role="radiogroup" aria-label="Will you attend?">
        {(
          [
            ["yes", "Joyfully accept"],
            ["no", "Regretfully decline"],
          ] as const
        ).map(([value, label]) => (
          <button
            key={value}
            type="button"
            role="radio"
            aria-checked={attending === value}
            className={`rsvp-option ${attending === value ? "is-active" : ""}`}
            onClick={() => setAttending(value)}
          >
            {label}
          </button>
        ))}
      </div>

      {attending === "yes" && (
        <label className="rsvp-label">
          Number of guests
          <select className="rsvp-input" value={guests} onChange={(e) => setGuests(e.target.value)}>
            {["1", "2", "3", "4", "5"].map((n) => (
              <option key={n} value={n}>
                {n}
              </option>
            ))}
          </select>
        </label>
      )}

      {status === "error" && <p className="rsvp-error">{error}</p>}

      <button type="submit" className="rsvp-submit" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send reply"}
      </button>
    </form>
  );
}
