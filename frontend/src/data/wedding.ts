import type { WeddingData } from "@/types/wedding";

/*
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change the content of the whole website.
 * ─────────────────────────────────────────────────────────────
 *  • Everything below is DUMMY data. Replace it with the couple's details.
 *  • Dates: "YYYY-MM-DDTHH:mm:ss+05:30" (24-hour time, India offset).
 *  • Images and music live in /public. Change the paths to swap them,
 *    and update `width` / `height` for new images.
 *  • To add or remove an event, add or delete one { ... } block.
 *  • If you replace a photo or the music, update `credits` too.
 */

export const wedding: WeddingData = {
  site: {
    url: "https://example.com",
    title: "Meera & Aarav — Wedding Invitation",
    description: "Meera and Aarav request the pleasure of your company at their wedding in Jaipur, 13 February 2027.",
    language: "en",
    locale: "en-IN",
    timeZone: "Asia/Kolkata",
  },

  couple: {
    partnerOne: { firstName: "Meera", fullName: "Meera Kapoor" },
    partnerTwo: { firstName: "Aarav", fullName: "Aarav Malhotra" },
    initials: "M & A",
    hashtag: "#MeeraWedsAarav",
  },

  weddingDate: "2027-02-13T16:30:00+05:30",
  location: "Jaipur, Rajasthan",

  images: {
    hero: {
      src: "/images/scenes/lake-sunset.webp",
      alt: "Golden sunset over a palace lake, framed by ornate lakeside pavilions",
      width: 2000,
      height: 1334,
    },
    venue: {
      src: "/images/scenes/palace-dusk.webp",
      alt: "A lakeside palace glowing at dusk",
      width: 2000,
      height: 1125,
    },
  },

  music: {
    src: "/audio/sitar-yaman.mp3",
    volume: 0.45,
    playLabel: "Play music",
    pauseLabel: "Pause music",
  },

  opening: {
    eyebrow: "You are cordially invited",
    tapLabel: "Tap to open",
    openLabel: "Open the invitation",
    skipLabel: "Skip",
  },

  hero: {
    preface: "Together with their families",
    request: "request the pleasure of your company",
    scrollLabel: "Scroll",
  },

  invitation: {
    eyebrow: "The Invitation",
    message:
      "Two families, many traditions and one beautiful beginning. We would be honoured to have you with us as we celebrate our wedding with music, colour, food and a lifetime of love.",
    closing: "Your presence will make our celebration complete.",
  },

  countdown: {
    eyebrow: "Save the date",
    title: "Counting down to forever",
    units: { days: "Days", hours: "Hours", minutes: "Minutes", seconds: "Seconds" },
    doneLabel: "Today is the day!",
  },

  events: {
    eyebrow: "The Celebrations",
    title: "Wedding Festivities",
    subtitle: "Two days of music, colour and joy in the Pink City.",
    scrollHint: "Keep scrolling",
    tapHint: "Tap for details",
    backLabel: "Back",
    dressCodeLabel: "Dress code",
    googleCalendarLabel: "Google Calendar",
    icsLabel: "Apple / Outlook",
    directionsLabel: "Directions",
    items: [
      {
        id: "haldi",
        name: "Haldi",
        tagline: "A sunny start",
        start: "2027-02-12T10:30:00+05:30",
        end: "2027-02-12T13:30:00+05:30",
        venue: {
          name: "The Courtyard, Rambagh Gardens",
          address: "Bhawani Singh Road, Jaipur, Rajasthan 302005",
          mapQuery: "Rambagh, Jaipur",
        },
        dressCode: "Shades of yellow",
        description: "Turmeric, flowers and a long brunch with family and friends.",
        accent: "#e3a13b",
      },
      {
        id: "sangeet",
        name: "Sangeet",
        tagline: "Music & dance",
        start: "2027-02-12T19:00:00+05:30",
        end: "2027-02-12T23:30:00+05:30",
        venue: {
          name: "Sheesh Mahal Lawns",
          address: "Amer Road, Jaipur, Rajasthan 302002",
          mapQuery: "Amer Road, Jaipur",
        },
        dressCode: "Indo-western glam",
        description: "An evening of performances, live music and dancing under the stars.",
        accent: "#4f7fc9",
      },
      {
        id: "wedding",
        name: "Wedding",
        tagline: "The big day",
        start: "2027-02-13T16:30:00+05:30",
        end: "2027-02-13T20:00:00+05:30",
        venue: {
          name: "Jharokha Palace",
          address: "Amer Fort Road, Jaipur, Rajasthan 302028",
          mapQuery: "Amer Fort Road, Jaipur",
        },
        dressCode: "Traditional festive wear",
        description: "The ceremony that brings our families together, followed by sunset high tea.",
        accent: "#d4b06a",
      },
      {
        id: "reception",
        name: "Reception",
        tagline: "Dinner & dancing",
        start: "2027-02-13T20:30:00+05:30",
        end: "2027-02-14T00:30:00+05:30",
        venue: {
          name: "The Grand Durbar Hall, Jharokha Palace",
          address: "Amer Fort Road, Jaipur, Rajasthan 302028",
          mapQuery: "Amer Fort Road, Jaipur",
        },
        dressCode: "Evening formal",
        description: "Dinner, toasts and dancing to close the celebrations in style.",
        accent: "#2fa58a",
      },
    ],
  },

  venue: {
    eyebrow: "The Venue",
    title: "Jharokha Palace",
    venue: {
      name: "Jharokha Palace",
      address: "Amer Fort Road, Jaipur, Rajasthan 302028",
      mapQuery: "Amer Fort Road, Jaipur",
    },
    notes: [
      "25 minutes from Jaipur International Airport",
      "Valet parking at the main gate",
      "Shuttles from partner hotels every 30 minutes",
    ],
    directionsLabel: "Get directions",
    mapTitle: "Map showing the wedding venue",
  },

  closing: {
    message: "We can't wait to celebrate with you",
    signOff: "With love, Meera & Aarav",
    creditsLabel: "Credits",
  },

  // Required by the free licences of the photos and music. Keep these while the files are used.
  credits: [
    {
      what: "Photo",
      title: "Udaipur, India, Sunset on Lake Pichola",
      author: "Vyacheslav Argenberg",
      license: "CC BY 4.0",
      url: "https://commons.wikimedia.org/wiki/File:Udaipur,_India,_Sunset_on_Lake_Pichola.jpg",
    },
    {
      what: "Photo",
      title: "City Palace at dusk",
      author: "Kandukuru Nagarjun",
      license: "CC BY 2.0",
      url: "https://commons.wikimedia.org/wiki/File:City_Palace_at_dusk_(51728934155).jpg",
    },
    {
      what: "Music",
      title: "Sitar sample, Raga Yaman",
      author: "Tito Dutta",
      license: "CC BY-SA 3.0",
      url: "https://commons.wikimedia.org/wiki/File:Sitar_sample_yaman.ogg",
    },
  ],

  navigation: [
    { id: "home", label: "Home" },
    { id: "events", label: "Events" },
    { id: "venue", label: "Venue" },
  ],
};
