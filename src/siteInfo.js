// ─────────────────────────────────────────────────────────────
// Phone, email, the office address and the hours are all the
// practice's real details.
// The practice name, doctor, credentials and service settings
// below are real. Everything on the site reads from here, so one
// edit updates the whole page.
// (index.html keeps its own copy for <meta> tags and JSON-LD.)
// ─────────────────────────────────────────────────────────────
export const site = {
  practice: 'Healing Path Rehabilitation',
  practiceShort: 'Healing Path',
  doctor: 'Guy H. Catz',
  // How he writes his own name in running copy — the hero line and the
  // paragraph under it both say "Dr. Guy Catz", without the middle initial.
  // `doctor` stays the formal form for the credit lines and the schema.
  doctorShort: 'Guy Catz',
  credentials: 'PT, DPT',
  // From the practice's own logo lock-up — his words, not a written one.
  tagline: 'Restore movement. Restore life.',
  city: 'Los Angeles, California',
  neighborhood: 'West Los Angeles',

  phone: '(323) 380-2039',
  phoneHref: 'tel:+13233802039',
  email: 'GuyHCatz@gmail.com',
  emailHref: 'mailto:GuyHCatz@gmail.com',

  address: '11040 Santa Monica Blvd, #480',
  addressCity: 'Los Angeles, CA 90025',

  // Two different facts, and the site keeps them apart. `hours` is the
  // practice's general availability; `officeHours` is the narrower window the
  // West Los Angeles office itself keeps, which the practice gave as
  // "Monday (variable), Tue, Wed & Sun 8-11am". Don't collapse them into one
  // line — someone driving to Santa Monica Blvd needs the second, and someone
  // booking a home visit needs the first.
  // The `openingHoursSpecification` in index.html carries `officeHours`,
  // because that is the schema attached to the postal address. Change one and
  // change the other.
  hours: 'Mon – Thu · 8am – 6pm',
  hoursNote: 'Weekend availability varies',
  officeHours: 'Tue, Wed & Sun · 8 – 11am',
  officeHoursNote: 'Monday varies — please call',

  // The practice's own accounts. The personal Instagram is deliberately not
  // linked. LinkedIn is still to come — drop the URL in and the footer picks
  // it up. index.html carries these in the JSON-LD `sameAs`: update both.
  instagram: 'https://www.instagram.com/HealingPathRehab/',
  instagramHandle: '@HealingPathRehab',
  // Tracking parameter stripped from the link the practice sent.
  yelp: 'https://www.yelp.com/biz/healing-path-rehabilitation-los-angeles',
  linkedin: '',

  // Web3Forms access key — the contact form in BookingCTA sends through it,
  // and Web3Forms forwards each message to the inbox the key was registered
  // with. Public by design (it can only send to that inbox). The form is the
  // only way to write from the booking section, so this must stay set.
  web3formsKey: '5fa28fc8-dbd8-4be5-9338-34a35f0282f2',
}
