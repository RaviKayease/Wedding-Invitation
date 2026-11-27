import type { WeddingData } from "@/types/wedding";

/*
 * ─────────────────────────────────────────────────────────────
 *  EDIT THIS FILE to change the content of the whole website.
 * ─────────────────────────────────────────────────────────────
 *  • Everything below is DUMMY data. Replace it with the couple's details.
 *  • Dates: "YYYY-MM-DDTHH:mm:ss+05:30" (24-hour time, India offset).
 *  • Images and music live in /public. Change the paths to swap them,
 *    and update `width` / `height` for new images.
 *  • To add or remove an event or story moment, add or delete one { ... } block.
 *  • If you replace a photo, painting or the music, update `credits` too.
 */

export const wedding: WeddingData = {
  site: {
    url: "https://example.com",
    title: "Meera & Aarav — Wedding Invitation",
    description: "Meera and Aarav invite you to celebrate their wedding in Jaipur, 13 February 2027.",
    language: "en",
    locale: "en-IN",
    timeZone: "Asia/Kolkata",
  },

  couple: {
    partnerOne: { firstName: "Meera", fullName: "Meera Kapoor" },
    partnerTwo: { firstName: "Aarav", fullName: "Aarav Malhotra" },
    hashtag: "#MeeraWedsAarav",
  },

  weddingDate: "2027-02-13T16:30:00+05:30",
  location: "Jaipur, Rajasthan",

  images: {
    hero: {
      src: "/images/scenes/lake-sunset.webp",
      alt: "Sunset over a palace lake, framed by ornate lakeside pavilions",
      width: 2000,
      height: 1334,
    },
    venue: {
      src: "/images/scenes/palace-dusk.webp",
      alt: "A lakeside palace glowing at dusk",
      width: 2000,
      height: 1125,
    },
    florals: {
      rose: { src: "/images/florals/white-rose.webp", alt: "", width: 1100, height: 1440 },
      jasmine: { src: "/images/florals/jasmine.webp", alt: "", width: 808, height: 1052 },
      olive: { src: "/images/florals/olive.webp", alt: "", width: 1100, height: 1544 },
    },
  },

  music: {
    src: "/audio/sitar-yaman.mp3",
    volume: 0.45,
    playLabel: "Play music",
    pauseLabel: "Pause music",
  },

  opening: {
    eyebrow: "Wedding Invitation",
    title: "Meera & Aarav",
    tapLabel: "Tap to open",
    openLabel: "Open the invitation",
    skipLabel: "Skip",
  },

  hero: {
    preface: "Together with our families",
    invite: "invite you to celebrate our wedding",
    scrollLabel: "Scroll",
  },

  story: {
    eyebrow: "Our Story",
    title: "Two hearts, one journey",
    subtitle: "A few moments that brought us here.",
    moments: [
      { year: "2019", title: "How we met", text: "A rainy evening, a shared umbrella and a conversation that never really ended." },
      { year: "2021", title: "First trip", text: "A road trip to the hills that taught us we make a very good team." },
      { year: "2025", title: "The proposal", text: "A quiet sunset by the lake, and the easiest yes." },
      { year: "2027", title: "Forever begins", text: "Surrounded by family and friends, we start our next chapter." },
    ],
  },

  events: {
    eyebrow: "Join us",
    title: "Wedding Celebrations",
    subtitle: "Two days of music, colour and joy in the Pink City.",
    openHint: "Details",
    closeLabel: "Close",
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
        wash: "#e9c983",
        flower: "jasmine",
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
        wash: "#aebbd0",
        flower: "olive",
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
        wash: "#dcc59a",
        flower: "rose",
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
        wash: "#b3c1a4",
        flower: "jasmine",
      },
    ],
  },

  venue: {
    eyebrow: "Our Venue",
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
    title: "Thank You",
    message: "We can't wait to celebrate with you!",
    signOff: "With love, Meera & Aarav",
    creditsLabel: "Credits",
  },

  // Photos and music need a credit under their free licences. The paintings are public domain.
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
      what: "Painting",
      title: "Rosa alba foliacea (Les Roses, 1824)",
      author: "Pierre-Joseph Redouté",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Rosa_alba_foliacea,_Les_Roses_III,_1824,_Redout%C3%A9.jpg",
    },
    {
      what: "Painting",
      title: "Jasmine",
      author: "Janet Dick",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Janet_Dick_-_Jasmine_-_8261.jpg",
    },
    {
      what: "Painting",
      title: "Olea europaea (Loddiges Botanical Cabinet 456)",
      author: "W. Miller",
      license: "Public domain",
      url: "https://commons.wikimedia.org/wiki/File:Loddiges_456_Olea_europaea_drawn_by_W_Miller.jpg",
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
    { id: "story", label: "Story" },
    { id: "events", label: "Celebrations" },
    { id: "venue", label: "Venue" },
  ],
};
