// Each industry has an animated line illustration described by SVG path data.
export const industries = [
  { title: 'Healthcare', text: 'Book and move appointments, answer insurance questions, remind patients before visits.',
    paths: [{ d: 'M8 50H34L44 24L60 76L72 40L80 50H112' }, { d: 'M52 8V20M46 14H58', accent: true }] },
  { title: 'Real estate', text: 'Qualify new leads in minutes and schedule site visits straight into your calendar.',
    paths: [{ d: 'M18 46L60 14L102 46V80H18Z' }, { d: 'M50 80V56H70V80', accent: true }] },
  { title: 'Banking & finance', text: 'Handle balance queries, payment reminders and loan follow-ups with a consistent script.',
    paths: [{ d: 'M23 20H97A9 9 0 0 1 106 29V67A9 9 0 0 1 97 76H23A9 9 0 0 1 14 67V29A9 9 0 0 1 23 20Z' }, { d: 'M14 38H106M26 60H52', accent: true }] },
  { title: 'Retail & e-commerce', text: 'Confirm orders, track deliveries and recover abandoned carts with a friendly call.',
    paths: [{ d: 'M30 30H90L96 80H24Z' }, { d: 'M46 30C46 8 74 8 74 30', accent: true }] },
  { title: 'Education', text: 'Reach applicants and parents, answer admission questions and book counselling slots.',
    paths: [{ d: 'M8 38L60 14L112 38L60 62Z' }, { d: 'M30 50V68C45 80 75 80 90 68V50', accent: true }] },
  { title: 'Logistics', text: 'Confirm delivery windows, collect address changes and update the driver’s manifest.',
    paths: [{ d: 'M8 28H68V66H8ZM68 40H94L110 54V66H68' }, { d: 'M21 68a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', accent: true }, { d: 'M81 68a7 7 0 1 0 14 0a7 7 0 1 0 -14 0', accent: true }] },
];
