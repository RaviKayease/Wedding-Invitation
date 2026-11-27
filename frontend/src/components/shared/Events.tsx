import { Section } from "@/components/layout/Section";
import { wedding } from "@/data/wedding";
import { googleCalendarUrl, icsDataUrl } from "@/utils/calendar";
import { formatLongDate, formatTimeRange } from "@/utils/date";
import { mapsSearchUrl } from "@/utils/links";
import { Celebrations, type CelebrationData } from "./Celebrations";

/** Formats every event on the server, then hands them to the animated arches. */
export function Events() {
  const { events, site, couple } = wedding;
  const coupleNames = `${couple.partnerOne.firstName} & ${couple.partnerTwo.firstName}`;
  const short = new Intl.DateTimeFormat(site.locale, { day: "numeric", month: "short", timeZone: site.timeZone });

  const items: CelebrationData[] = events.items.map((item) => {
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
      name: item.name,
      tagline: item.tagline,
      description: item.description,
      dressCode: item.dressCode,
      wash: item.wash,
      flower: item.flower,
      venueName: item.venue.name,
      venueAddress: item.venue.address,
      shortDate: short.format(new Date(item.start)),
      dateLabel: formatLongDate(item.start, site),
      timeLabel: formatTimeRange(item.start, item.end, site),
      googleCalendarUrl: googleCalendarUrl(calendarEvent),
      icsUrl: icsDataUrl(calendarEvent),
      directionsUrl: mapsSearchUrl(item.venue.mapQuery),
    };
  });

  return (
    <Section id="events" tone="paper" edge seed={3}>
      <Celebrations
        items={items}
        heading={{ eyebrow: events.eyebrow, title: events.title, subtitle: events.subtitle }}
        labels={{
          openHint: events.openHint,
          close: events.closeLabel,
          dressCode: events.dressCodeLabel,
          googleCalendar: events.googleCalendarLabel,
          ics: events.icsLabel,
          directions: events.directionsLabel,
        }}
      />
    </Section>
  );
}
