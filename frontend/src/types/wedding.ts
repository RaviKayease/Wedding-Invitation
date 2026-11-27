/** An image stored in the /public folder. */
export interface ImageAsset {
  /** Path from /public, for example "/images/scenes/lake-sunset.webp". */
  src: string;
  /** Description for screen readers. */
  alt: string;
  /** Natural width of the file in pixels. */
  width: number;
  /** Natural height of the file in pixels. */
  height: number;
}

export interface Partner {
  firstName: string;
  fullName: string;
}

export interface Venue {
  name: string;
  address: string;
  /** What Google Maps should search for, usually the venue name plus the city. */
  mapQuery: string;
}

export interface WeddingEvent {
  /** Short unique id with no spaces, for example "sangeet". */
  id: string;
  name: string;
  tagline: string;
  /** ISO 8601 date and time with the India offset, for example "2027-02-12T19:00:00+05:30". */
  start: string;
  end: string;
  venue: Venue;
  dressCode: string;
  description: string;
  /** Glow colour on the card, any CSS colour, for example "#e3a13b". */
  accent: string;
}

/** Credit line for a photo or music track that requires attribution. */
export interface Credit {
  what: string;
  title: string;
  author: string;
  license: string;
  url: string;
}

export type SectionId = "home" | "invitation" | "countdown" | "events" | "venue" | "closing";

export interface NavItem {
  id: SectionId;
  label: string;
}

export interface WeddingData {
  site: {
    /** Final website address. Used for link previews on WhatsApp and social apps. */
    url: string;
    title: string;
    description: string;
    /** HTML language code, for example "en". */
    language: string;
    /** Locale for dates, for example "en-IN". */
    locale: string;
    /** Time zone for every date on the site, for example "Asia/Kolkata". */
    timeZone: string;
  };
  couple: {
    partnerOne: Partner;
    partnerTwo: Partner;
    /** Monogram on the gates, for example "M & A". */
    initials: string;
    hashtag: string;
  };
  /** Main wedding moment. The hero and countdown use it. */
  weddingDate: string;
  /** City shown under the date. */
  location: string;
  images: {
    /** Full-screen photo behind the names. */
    hero: ImageAsset;
    /** Full-width photo in the venue section. */
    venue: ImageAsset;
  };
  music: {
    /** Path from /public to the background track. */
    src: string;
    /** 0 to 1. */
    volume: number;
    playLabel: string;
    pauseLabel: string;
  };
  opening: {
    eyebrow: string;
    tapLabel: string;
    openLabel: string;
    skipLabel: string;
  };
  hero: {
    preface: string;
    request: string;
    scrollLabel: string;
  };
  invitation: {
    eyebrow: string;
    message: string;
    closing: string;
  };
  countdown: {
    eyebrow: string;
    title: string;
    units: { days: string; hours: string; minutes: string; seconds: string };
    doneLabel: string;
  };
  events: {
    eyebrow: string;
    title: string;
    subtitle: string;
    scrollHint: string;
    tapHint: string;
    backLabel: string;
    dressCodeLabel: string;
    googleCalendarLabel: string;
    icsLabel: string;
    directionsLabel: string;
    items: WeddingEvent[];
  };
  venue: {
    eyebrow: string;
    title: string;
    venue: Venue;
    notes: string[];
    directionsLabel: string;
    mapTitle: string;
  };
  closing: {
    message: string;
    signOff: string;
    creditsLabel: string;
  };
  credits: Credit[];
  navigation: NavItem[];
}
