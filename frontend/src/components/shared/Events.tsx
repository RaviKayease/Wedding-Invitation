import { wedding } from "@/data/wedding";
import { googleCalendarUrl, icsDataUrl } from "@/utils/calendar";
import { formatLongDate, formatTimeRange } from "@/utils/date";
import { mapsSearchUrl } from "@/utils/links";
import type { EventCardData } from "./EventCard";
import { EventsShowcase } from "./EventsShowcase";

/** Formats every event on the server, then hands the cards to the animated showcase. */
export function Events() {
  const { events, site, couple } = wedding;
  const coupleNames = `${couple.partnerOne.firstName} & ${couple.partnerTwo.firstName}`;

  const cards: EventCardData[] = events.items.map((item, index) => {
    const calendarEvent = {
      id: item.id,
      title: `${item.name} · ${coupleNames}`,
      details: `${item.description}\n${events.dressCodeLabel}: ${item.dressCode}`,
      location: `${item.venue.name}, ${item.venue.address}`,
      start: item.start,
      end: item.end,
    };
    return {
      id: item.id,
      number: String(index + 1).padStart(2, "0"),
      name: item.name,
      tagline: item.tagline,
      description: item.description,
      dressCode: item.dressCode,
      accent: item.accent,
      venueName: item.venue.name,
      venueAddress: item.venue.address,
      dateLabel: formatLongDate(item.start, site),
      timeLabel: formatTimeRange(item.start, item.end, site),
      googleCalendarUrl: googleCalendarUrl(calendarEvent),
      icsUrl: icsDataUrl(calendarEvent),
      directionsUrl: mapsSearchUrl(item.venue.mapQuery),
    };
  });

  return (
    <EventsShowcase
      cards={cards}
      heading={{ eyebrow: events.eyebrow, title: events.title, subtitle: events.subtitle, scrollHint: events.scrollHint }}
      labels={{
        tapHint: events.tapHint,
        back: events.backLabel,
        dressCode: events.dressCodeLabel,
        googleCalendar: events.googleCalendarLabel,
        ics: events.icsLabel,
        directions: events.directionsLabel,
      }}
    />
  );
}
