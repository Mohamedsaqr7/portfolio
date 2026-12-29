export type Project = {
  name: string;
  kind: "map" | "receipt" | "radar" | "road" | "air" | "inbox" | "pharmacy";
  /** file in /public/shots, e.g. "alfursan.png" */
  shot: string;
  /** file in /public/logos, shown on the phone until a screenshot is added */
  logo: string;
  problem: string;
  built: string;
  stack: string[];
  /** null = not published or link not supplied yet */
  links: { label: string; href: string | null }[];
};

export const projects: Project[] = [
  {
    "name": "Alfursan Tracking",
    "shot": "alfursan.png",
    "logo": "alfursan.webp",
    "problem": "Fleet owners need to know where their vehicles are.",
    "built": "GPS fleet tracking with live location, speed, fuel, battery and ACC status. Geofencing, route playback, remote commands, parking statistics and operation reports.",
    "stack": [
      "Flutter",
      "Dart",
      "GPS",
      "Geofencing"
    ],
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.technomasr.alfursanTracking"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/app/id6759520662"
      }
    ],
    "kind": "map"
  },
  {
    "name": "Digital Accountant",
    "shot": "digital-accountant.png",
    "logo": "digital-accountant.webp",
    "problem": "A shop has to keep selling when the internet is down.",
    "built": "An offline point of sale for shops, restaurants and cafes. Bluetooth and Wi-Fi invoice printing, low-stock alerts, profit and best-seller reports, multiple payment methods.",
    "stack": [
      "Flutter",
      "SQLite",
      "Bluetooth / Wi-Fi printing"
    ],
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.technomasr.cachrer"
      }
    ],
    "kind": "receipt"
  },
  {
    "name": "Venus Ride Client",
    "kind": "radar",
    "shot": "venus-client.png",
    "logo": "venus-client.webp",
    "problem": "A rider in Jordan needs a car and a way to say where.",
    "built": "Ride requests, nearby-driver search, a custom map location picker and access to customer service.",
    "stack": [
      "Flutter",
      "Firebase Realtime Database",
      "Google Maps"
    ],
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.techmasr.venusclient"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/app/id6737334385"
      }
    ]
  },
  {
    "name": "Venus Ride Captain",
    "kind": "road",
    "shot": "venus-captain.png",
    "logo": "venus-captain.webp",
    "problem": "A driver needs to take a ride and know what it pays.",
    "built": "Ride acceptance, live location and distance tracking, and a fare calculated from distance and time.",
    "stack": [
      "Flutter",
      "Firebase Realtime Database",
      "Geolocator"
    ],
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.techmasr.venuscaptin"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/app/id6737343451"
      }
    ]
  },
  {
    "name": "Oxyla",
    "shot": "oxyla.png",
    "logo": "oxyla.webp",
    "problem": "Booking an oxygen-room session should not take a phone call.",
    "built": "Date-based time slots that block duplicate bookings. Goal selection at sign-up, recommended services and a notifications screen.",
    "stack": [
      "Flutter",
      "Dart"
    ],
    "links": [
      {
        "label": "Google Play",
        "href": "https://play.google.com/store/apps/details?id=com.technomasr.oxyla"
      },
      {
        "label": "App Store",
        "href": "https://apps.apple.com/app/id6759283551"
      }
    ],
    "kind": "air"
  },
  {
    "name": "Fly Aram",
    "shot": "fly-aram.png",
    "logo": "fly-aram.png",
    "problem": "A travel sales team needs every lead and message in one place.",
    "built": "A mobile CRM for clients, leads, a sales pipeline and follow-ups. One inbox for WhatsApp, Messenger and Instagram, with push notifications and reports. Arabic and English.",
    "stack": [
      "Flutter",
      "Push notifications",
      "Arabic / English"
    ],
    "links": [],
    "kind": "inbox"
  },
  {
    "name": "Drug Flow",
    "shot": "drug-flow.png",
    "logo": "drug-flow.svg",
    "problem": "Pharmacies need to buy medicines directly from warehouses.",
    "built": "Product search and filtering, cart, coupons and order tracking.",
    "stack": [
      "Flutter",
      "Dart"
    ],
    "links": [],
    "kind": "pharmacy"
  }
];
