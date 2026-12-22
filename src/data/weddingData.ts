export interface BaptismData {
  couple: {
    bride: string;
    groom: string;
    brideShort: string;
    groomShort: string;
    initials: string;
  };
  heading: string;
  wedding: {
    date: string;
    day: string;
    rawDate: string; // ISO format for countdown
    time: string;
    venue: string;
    location: string;
    city: string;
    state?: string;
    mapsUrl: string;
  };
  reception?: {
    date: string;
    time: string;
    venue: string;
    location: string;
    city: string;
    state?: string;
    mapsUrl: string;
  };
  family: {
    father: string;
    mother: string;
  };
  verse: {
    text: string;
    reference: string;
  };
  whatsappNumber: string;
  message: string[];
  suggestedWishes: string[];
  timeline: Array<{
    time: string;
    title: string;
    venue: string;
    description: string;
  }>;
  story: Array<{
    title: string;
    subtitle: string;
    content: string;
  }>;
  gallery: Array<{
    id: number;
    url: string;
    title: string;
    caption: string;
    aspectRatio: string;
  }>;
}

export const weddingData: BaptismData = {
  couple: {
    groom: "Aira Twinkle",
    bride: "Izakh Titto",
    groomShort: "Aira Twinkle",
    brideShort: "Izakh Titto",
    initials: "A & I",
  },

  heading: "THE HOLY BAPTISM",

  wedding: {
    date: "Saturday, 26 December 2026",
    day: "Saturday",
    rawDate: "2026-12-26T16:00:00+05:30",
    time: "4:00 PM",
    venue: "St. James Knanaya Catholic Church",
    location: "Poothaly",
    city: "Poothaly",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=St.+James+Knanaya+Catholic+Church+Poothaly",
  },

  reception: {
    date: "Saturday, 26 December 2026",
    time: "6:30 PM",
    venue: "St. John Maria Vianney Church",
    location: "Panickankudy",
    city: "Panickankudy",
    mapsUrl: "https://maps.app.goo.gl/N9g5iNSHDsNdm15eA?g_st=iw",
  },

  family: {
    father: "",
    mother: "",
  },

  verse: {
    text: "“Let the little children come to me, and do not hinder them, for the kingdom of heaven belongs to such as these.”",
    reference: "Matthew 19:14",
  },

  whatsappNumber: "919400901147",

  suggestedWishes: [
    "Wishing Aira Twinkle & Izakh Titto a lifetime of faith, joy, and God's abundant blessings on their Holy Baptism!",
    "God bless Aira Twinkle & Izakh Titto! May Christ's light always guide their steps and fill their lives with grace.",
    "So happy to celebrate this sacred milestone! Wishing the little ones endless love, health, and heavenly blessings.",
    "May God's love surround Aira Twinkle & Izakh Titto today and always. Heartfelt prayers and blessings!",
  ],

  message: [
    "With hearts filled with joy and gratitude, we joyfully invite you to witness and celebrate the Holy Baptism of our beloved little ones, Aira Twinkle and Izakh Titto.",
    "Join us as they receive God’s blessings and begin their beautiful journey of faith.",
    "Your gracious presence and blessings will make this special day even more memorable.",
  ],

  timeline: [
    {
      time: "4:00 PM",
      title: "The Holy Baptism Ceremony",
      venue: "St. James Knanaya Catholic Church, Poothaly",
      description:
        "Sacred Baptism ceremony on Saturday, 26 December 2026 as Aira Twinkle & Izakh Titto receive God’s blessings.",
    },
    {
      time: "6:30 PM",
      title: "Reception & Celebration",
      venue: "St. John Maria Vianney Church, Panickankudy",
      description:
        "Joyful gathering and celebration with family and friends following the Holy Baptism.",
    },
  ],

  story: [
    {
      title: "GOD'S GIFT",
      subtitle: "Two precious blessings",
      content:
        "Aira Twinkle and Izakh Titto have filled our lives with immeasurable joy, laughter, and gratitude.",
    },
    {
      title: "JOURNEY OF FAITH",
      subtitle: "Guided by His grace",
      content:
        "On Saturday, 26 December 2026, we gather at St. James Knanaya Catholic Church, Poothaly as they begin their beautiful walk in faith.",
    },
    {
      title: "CELEBRATION",
      subtitle: "Surrounded by love",
      content:
        "Your gracious presence, prayers, and blessings will make this milestone even more memorable for our family.",
    },
  ],

  gallery: [
    {
      id: 1,
      url: "/images/720FD455-141B-46E1-9FC5-D300B9456559.jpeg",
      title: "Aira Twinkle & Izakh Titto",
      caption: "Precious Moments",
      aspectRatio: "portrait",
    },
    {
      id: 2,
      url: "/images/C2B18147-6480-493D-AC08-0A486FB1F196.jpeg",
      title: "Aira Twinkle & Izakh Titto",
      caption: "God's Little Blessings",
      aspectRatio: "portrait",
    },
    {
      id: 3,
      url: "/images/2F35C8E6-E12A-414D-9198-4CE9EBD752AC.jpeg",
      title: "Aira Twinkle & Izakh Titto",
      caption: "Joy & Grace",
      aspectRatio: "portrait",
    },
    {
      id: 4,
      url: "/images/9CEB6FA7-3CA0-4145-8E09-28A387830E8D_1_201_a.jpeg",
      title: "Aira Twinkle & Izakh Titto",
      caption: "Little Angels",
      aspectRatio: "portrait",
    },
    {
      id: 5,
      url: "/images/69A22DCB-6B27-4F4A-8CBD-EB0D388AA925.jpeg",
      title: "Aira Twinkle & Izakh Titto",
      caption: "Journey of Faith",
      aspectRatio: "portrait",
    },
    {
      id: 6,
      url: "/images/C5D92B1D-7403-44AC-8D5C-CCC0575037A5_1_201_a.jpeg",
      title: "Aira Twinkle & Izakh Titto",
      caption: "Filled with Love",
      aspectRatio: "portrait",
    },
  ],
};
