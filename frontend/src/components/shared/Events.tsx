import { Section } from "@/components/layout/Section";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { wedding } from "@/data/wedding";
import { googleCalendarUrl, icsDataUrl } from "@/utils/calendar";
import { formatLongDate, formatTimeRange } from "@/utils/date";
import { mapsSearchUrl } from "@/utils/links";
import { Ceremony, type CeremonyData } from "./Ceremony";

/** A short introduction, then every ceremony in its own full-width section. Dates are formatted on the server. */
export function Events() {
  const { events, site, couple } = wedding;
  const coupleNames = `${couple.partnerOne.firstName} & ${couple.partnerTwo.firstName}`;
  const short = new Intl.DateTimeFormat(site.locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: site.timeZone,
  });

  const items: CeremonyData[] = events.items.map((item) => {
    const calendarEvent = {
      id: item.id,
      title: `${item.name} · ${coupleNames}`,
      details: item.description,
      location: `${item.venue.name}, ${item.venue.address}`,
      start: item.start,
      end: item.end,
    };
    return {
      id: item.id,
      name: item.name,
      tagline: item.tagline,
      description: item.description,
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

  const labels = {
    calendar: events.calendarLabel,
    googleCalendar: events.googleCalendarLabel,
    ics: events.icsLabel,
    directions: events.directionsLabel,
  };

  return (
    <>
      <Section id="events" tone="paper" edge seed={3} className="pb-8 md:pb-10">
        <SectionTitle
          eyebrow={events.eyebrow}
          title={events.title}
          subtitle={events.subtitle}
        />
      </Section>
      {items.map((item, index) => (
        <Ceremony key={item.id} item={item} index={index} labels={labels} />
      ))}
    </>
  );
}
