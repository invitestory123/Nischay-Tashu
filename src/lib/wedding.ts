import { invitation, type Ceremony } from "@/config/invitation";

const { event, venue } = invitation;

function toICSDate(iso: string) {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

export function buildICS(ceremony?: Ceremony) {
  const title = ceremony
    ? `${ceremony.title} — ${invitation.couple.groomShort} & ${invitation.couple.brideShort}`
    : event.title;
  const startsAt = ceremony?.startsAt ?? event.startsAt;
  const endsAt = ceremony?.endsAt ?? event.endsAt;
  const location = ceremony
    ? `${ceremony.venueName}, ${ceremony.venueAddress}`
    : `${venue.name}, ${venue.address}`;
  const description = ceremony
    ? `${ceremony.timings.join(" · ")}${ceremony.note ? ` — ${ceremony.note}` : ""}`
    : invitation.invite.line;

  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//wedding-invite//EN",
    "BEGIN:VEVENT",
    `UID:${toICSDate(startsAt)}-${ceremony?.id ?? "wedding"}@invite`,
    `DTSTAMP:${toICSDate(new Date().toISOString())}`,
    `DTSTART:${toICSDate(startsAt)}`,
    `DTEND:${toICSDate(endsAt)}`,
    `SUMMARY:${title}`,
    `LOCATION:${location}`,
    `DESCRIPTION:${description}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return lines.join("\r\n");
}

export function downloadICS(ceremony?: Ceremony) {
  const blob = new Blob([buildICS(ceremony)], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = ceremony ? `${ceremony.id}-invitation.ics` : "wedding-invitation.ics";
  a.click();
  URL.revokeObjectURL(url);
}

export function googleCalendarUrl(ceremony?: Ceremony) {
  const title = ceremony
    ? `${ceremony.title} — ${invitation.couple.groomShort} & ${invitation.couple.brideShort}`
    : event.title;
  const startsAt = ceremony?.startsAt ?? event.startsAt;
  const endsAt = ceremony?.endsAt ?? event.endsAt;
  const location = ceremony
    ? `${ceremony.venueName}, ${ceremony.venueAddress}`
    : `${venue.name}, ${venue.address}`;
  const details = ceremony
    ? `${invitation.couple.groomParents} invite you to ${ceremony.title} (${ceremony.dayLabel}, ${ceremony.fullDate}).\n\nTimings: ${ceremony.timings.join(" · ")}${ceremony.note ? `\n${ceremony.note}` : ""}\nVenue: ${location}\nMap: ${ceremony.mapUrl}`
    : `${invitation.invite.kicker} — ${invitation.invite.line}\n\nVenue: ${location}\nDress code: ${event.dressCode}`;

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: title,
    dates: `${toICSDate(startsAt)}/${toICSDate(endsAt)}`,
    details,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function mapsUrl(customUrl?: string) {
  if (customUrl) {
    return customUrl;
  }
  if ("url" in venue && venue.url) {
    return venue.url;
  }
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(venue.mapsQuery)}`;
}

export function directionsUrl(customUrl?: string) {
  return mapsUrl(customUrl);
}

export type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

export function timeLeft(target = event.startsAt): TimeLeft {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  return {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60,
    done: false,
  };
}
