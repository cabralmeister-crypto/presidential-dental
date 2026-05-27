// Real practice data for Presidential Dental Associates.
// Swap any of these before the pitch and the whole site updates.
export const practice = {
  name: "Presidential Dental Associates",
  dentist: "Dr. Peter A. Michalak, DDS",
  tagline: "Modern, gentle dentistry in the heart of Chicago's West Loop.",
  phone: "(312) 902-3131",
  phoneHref: "tel:+13129023131",
  email: "frontdesk@presidentialdental.com", // placeholder — confirm with practice
  address: {
    street: "564 W Washington Blvd",
    city: "Chicago",
    state: "IL",
    zip: "60661",
    neighborhood: "West Loop / Greektown",
  },
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Presidential+Dental+Associates+564+W+Washington+Blvd+Chicago+IL+60661",
  facebook: "https://www.facebook.com/PresidentialDentalAssociates/",
  reviewsUrl: "https://reviews.birdeye.com/presidential-dental-associates-165614748253812",
  yearsExperience: 42,
  hours: [
    { day: "Monday", time: "8:00 AM – 5:00 PM" },
    { day: "Tuesday", time: "8:00 AM – 5:00 PM" },
    { day: "Wednesday", time: "8:00 AM – 5:00 PM" },
    { day: "Thursday", time: "8:00 AM – 5:00 PM" },
    { day: "Friday", time: "8:00 AM – 2:00 PM" },
    { day: "Saturday", time: "Closed" },
    { day: "Sunday", time: "Closed" },
  ],
  rating: 4.6, // verified on Birdeye (47 reviews); Yelp separately shows 77 reviews
  reviewCount: 47,
};

export const services = [
  {
    title: "Cosmetic Dentistry",
    desc: "Veneers, whitening, and smile makeovers tailored to your features.",
    icon: "Sparkles",
  },
  {
    title: "Dental Implants",
    desc: "Permanent, natural-looking tooth replacement that lasts a lifetime.",
    icon: "Anchor",
  },
  {
    title: "Digital Dentures",
    desc: "Precision-fit dentures designed with modern digital scanning.",
    icon: "ScanLine",
  },
  {
    title: "Snap-On Smile",
    desc: "A removable, instant smile transformation — no drilling required.",
    icon: "Smile",
  },
  {
    title: "Perio Protect",
    desc: "Non-surgical gum disease treatment that's comfortable and effective.",
    icon: "ShieldCheck",
  },
  {
    title: "Restorations",
    desc: "Crowns, bridges, and tooth-colored fillings that blend right in.",
    icon: "Wrench",
  },
  {
    title: "Emergency Care",
    desc: "Same-day relief when you're in pain — we keep room for urgent visits.",
    icon: "Siren",
  },
  {
    title: "Cleanings & Prevention",
    desc: "Digital X-rays and thorough exams to keep problems away for good.",
    icon: "Stethoscope",
  },
];

// REAL patient reviews pulled from public listings (Birdeye/Google + DemandForce
// verified customers). Minor typos lightly cleaned for display; wording faithful.
export const reviews = [
  {
    name: "Kimberly H.",
    text: "Excellent clinic with excellent staff! Dr. Michalak is the best dentist in Chicago.",
    stars: 5,
    meta: "Patient since 2014",
  },
  {
    name: "Tammy Peng",
    text: "Everyone is extremely seasoned with decades of experience, so I was in amazing hands. They make going to the dentist enjoyable — highly recommend to anyone looking for a dentist in this area!",
    stars: 5,
    meta: "via Google",
  },
  {
    name: "Chevon W.",
    text: "Always provide excellent service. Been a client for 30 years.",
    stars: 5,
    meta: "30-year patient",
  },
  {
    name: "Nancy Fletcher",
    text: "Dr. Michalak is a great dentist. Very professional, personable, knowledgeable.",
    stars: 5,
    meta: "via Google",
  },
];

// More verified reviews available on DemandForce / Birdeye / Yelp to rotate in.

export const faqs = [
  {
    q: "Do you accept new patients?",
    a: "Yes! We're always welcoming new patients and offer flexible scheduling, including early-morning appointments.",
  },
  {
    q: "Do you take my insurance?",
    a: "We work with most major PPO dental insurance plans and offer transparent self-pay pricing. Call us and we'll verify your coverage before your visit.",
  },
  {
    q: "I'm nervous about the dentist. Can you help?",
    a: "Absolutely. Gentle, judgment-free care is what we're known for. Let us know your concerns and we'll go at your pace.",
  },
  {
    q: "Do you handle dental emergencies?",
    a: "Yes — we reserve time each day for urgent visits. If you're in pain, call us and we'll get you seen as soon as possible.",
  },
];
