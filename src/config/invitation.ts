/**
 * Single source of truth for Nischay & Tashu's wedding invitation.
 */

export type Ceremony = {
  readonly id: string;
  readonly title: string;
  readonly dateLabel: string;
  readonly dayLabel: string;
  readonly fullDate: string;
  readonly startsAt: string;
  readonly endsAt: string;
  readonly timings: readonly string[];
  readonly note?: string;
  readonly venueName: string;
  readonly venueAddress: string;
  readonly mapUrl: string;
};

export const invitation = {
  couple: {
    groom: "Nischay",
    groomShort: "Nischay",
    groomParents: "Smt. Anita & Shri Manoj Chaudhary",
    groomGrandparents: "Grand Son of Smt. Saraswati & Late Ch. Balbir Singh",
    bride: "Tashu",
    brideShort: "Tashu",
    brideParents: "Daughter of Smt. Manisha Bhati & Sh. Ajay Bhati",
    hashtag: "#NischayWedsTashu",
  },
  invite: {
    kicker: "Smt. Anita & Shri Manoj Chaudhary",
    line: "solicit your gracious presence & blessings on the auspicious occasion of the marriage of their beloved son",
  },
  event: {
    title: "The Wedding of Nischay & Tashu",
    /** ISO with timezone offset — India Standard Time */
    startsAt: "2026-12-11T14:00:00+05:30",
    endsAt: "2026-12-11T23:59:00+05:30",
    dateLabel: "11 . 12 . 2026",
    dayLabel: "Friday",
    timeLabel: "Ghurchari 2:00 PM · Baraat 4:00 PM",
    dressCode: "Traditional / Festive Indian Attire",
    note: "Mere Bhai Ki Shaadi Hai, Aap Zaroor Aana!",
  },
  venue: {
    name: "Awadh Greens",
    address: "R-1, Near Alpha-1, Sector-20, Block B, Greater Noida, U.P. - 201315",
    mapsQuery: "Awadh Greens, R-1, Near Alpha-1, Sector-20, Block B, Greater Noida, UP 201315",
    url: "https://maps.app.goo.gl/Ko3zLPMteAC1wYh58?g_st=iw",
  },
  ceremonies: [
    {
      id: "lagan",
      title: "Lagan & Bhaat",
      dateLabel: "07 . 12 . 2026",
      dayLabel: "Monday",
      fullDate: "7th December 2026",
      startsAt: "2026-12-07T17:00:00+05:30",
      endsAt: "2026-12-07T22:00:00+05:30",
      timings: ["5:00 PM onwards", "Followed by Dinner"],
      venueName: "David Model Senior Secondary School",
      venueAddress: "Tukmirpur, Delhi - 110090",
      mapUrl: "https://maps.app.goo.gl/Z1RCN8nj2J6ZWMgF6?g_st=iw",
    },
    {
      id: "wedding",
      title: "The Wedding Day",
      dateLabel: "11 . 12 . 2026",
      dayLabel: "Friday",
      fullDate: "11th December 2026",
      startsAt: "2026-12-11T14:00:00+05:30",
      endsAt: "2026-12-11T23:59:00+05:30",
      timings: ["Ghurchari · 2:00 PM", "Departure of Baraat · 4:00 PM"],
      note: "Baraat departs from our residence, Village Tukmirpur, Delhi - 110090",
      venueName: "Awadh Greens",
      venueAddress: "R-1, Near Alpha-1, Sector-20, Block B, Greater Noida, U.P. - 201315",
      mapUrl: "https://maps.app.goo.gl/Ko3zLPMteAC1wYh58?g_st=iw",
    },
    {
      id: "reception",
      title: "Reception",
      dateLabel: "16 . 12 . 2026",
      dayLabel: "Wednesday",
      fullDate: "16th December 2026",
      startsAt: "2026-12-16T18:00:00+05:30",
      endsAt: "2026-12-16T23:00:00+05:30",
      timings: ["Welcome · 6:00 PM", "Dinner · 7:00 PM"],
      venueName: "Vedanta Farm (Jashn)",
      venueAddress:
        "27 Km Stone, Delhi-Hapur Bypass Road, NH-24, Near AKG College, Adhyatmik Nagar, Ghaziabad, U.P. - 201009",
      mapUrl: "https://maps.app.goo.gl/tBDg8a6YcTnyn5Y7A?g_st=iw",
    },
  ] satisfies readonly Ceremony[],
  story: [
    {
      year: "7th Dec 2026",
      title: "Lagan & Bhaat",
      text: "The celebrations open with warmth, traditions, and family blessings at Tukmirpur, Delhi.",
      image: "story-2",
    },
    {
      year: "11th Dec 2026",
      title: "The Wedding Day",
      text: "From Ghurchari and the joyful Baraat to the sacred pheras under the stars at Awadh Greens.",
      image: "story-3",
    },
    {
      year: "16th Dec 2026",
      title: "The Reception",
      text: "An evening of celebration, laughter, and dinner with loved ones at Vedanta Farm (Jashn).",
      image: "story-1",
    },
  ],
  blessing: {
    line: "Mere Bhai Ki Shaadi Hai, Aap Zaroor Aana!",
    translation: "We are waiting to celebrate this special day with you!",
    sourceLead: "Love,",
    source: "Anushka, Rudra & Mansha",
  },
  song: {
    title: "O Rangrez",
    film: "Bhaag Milkha Bhaag",
    youtubeId: "jmpUP1MaQ9Q",
    youtubeUrl: "https://www.youtube.com/watch?v=jmpUP1MaQ9Q",
  },
  footer: {
    families: "With love & warm wishes from the Chaudhary & Bhati Families",
    contacts: [
      { name: "Chaudhary Charan", phone: "+919643828112", displayPhone: "96438 28112" },
      { name: "Chaudhary Babbu", phone: "+919717572150", displayPhone: "97175 72150" },
    ],
  },
  meta: {
    title: "Nischay & Tashu — Wedding Invitation",
    description:
      "Smt. Anita & Shri Manoj Chaudhary cordially invite you to the wedding celebrations of Nischay & Tashu — Lagan on 7th Dec, Wedding on 11th Dec, and Reception on 16th Dec 2026.",
    url: "https://nischay-tashu.inviteby.top/",
    image: "https://nischay-tashu.inviteby.top/og-image.jpg",
    siteName: "Nischay & Tashu Wedding",
  },
} as const;

export type Invitation = typeof invitation;
