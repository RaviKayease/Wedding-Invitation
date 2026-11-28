/** An image stored in the /public folder. */
export interface ImageAsset {
  /** Path from /public, for example "/images/scenes/lake-sunset.webp". */
  src: string;
  /** Description for screen readers. Use "" for decorative images. */
  alt: string;
  /** Natural width of the file in pixels. */
  width: number;
  /** Natural height of the file in pixels. */
  height: number;
}

/** Names of the watercolour flowers in `images.florals`. */
export type FloralName = "rose" | "jasmine" | "olive";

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
  /** Soft watercolour wash inside the arch, any CSS colour, for example "#e7c27d". */
  wash: string;
  /** Which watercolour flower sits in the arch. */
  flower: FloralName;
}

export interface StoryMoment {
  year: string;
  title: string;
  text: string;
}

/** Credit line for a photo, painting or music track. */
export interface Credit {
  what: string;
  title: string;
  author: string;
  license: string;
  url: string;
}

export type SectionId = "home" | "story" | "events" | "venue" | "closing";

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
    hashtag: string;
  };
  /** Main wedding moment, shown in the hero. */
  weddingDate: string;
  /** City shown under the date. */
  location: string;
  images: {
    /** Photo in the hero arch. */
    hero: ImageAsset;
    /** Photo in the venue arch and the thank-you section. */
    venue: ImageAsset;
    florals: Record<FloralName, ImageAsset>;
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
    /** Text on the badge in the middle of the doors. */
    tapLabel: string;
    openLabel: string;
    skipLabel: string;
  };
  hero: {
    preface: string;
    invite: string;
    scrollLabel: string;
  };
  story: {
    eyebrow: string;
    title: string;
    subtitle: string;
    moments: StoryMoment[];
  };
  events: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openHint: string;
    closeLabel: string;
    dressCodeLabel: string;
    googleCalendarLabel: string;
    icsLabel: string;
    directionsLabel: string;
    items: WeddingEvent[];
  };
  venue: {
    eyebrow: string;
    venue: Venue;
    notes: string[];
    directionsLabel: string;
    mapTitle: string;
  };
  closing: {
    title: string;
    message: string;
    signOff: string;
    creditsLabel: string;
  };
  credits: Credit[];
  navigation: NavItem[];
}
