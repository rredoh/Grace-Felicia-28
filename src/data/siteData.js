/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters and memories below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories` and `timeline`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/orihime.jpg';
import stamp from '../assets/love.png';

/* ---------------------------------------------------------------------------
 * 1. The people
 * ------------------------------------------------------------------------ */

export const person = {
  name: 'Grace',
  shortName: 'Grace',
  age: 28,
  birthday: '16 December',
  photo: portrait,
  photoAlt: 'A portrait of Grace',
};

export const sender = {
  name: 'Caesar, Redo, Huub & Pascal',
  shortName: 'all of us',
  signature: 'With love, Caesar, Redo, Huub & Pascal',
};

/* ---------------------------------------------------------------------------
 * 2. The little letter (the small animated envelope on the home page)
 * ------------------------------------------------------------------------ */

export const littleLetter = {
  from: 'Caesar, Redo, Huub & Pascal',
  date: '16 · 12 · 2026',
  greeting: `Dear ${person.name},`,
  paragraphs: [
    `Happy ${person.age}th birthday from all of us! We hope this little corner of the internet finds you smiling.`,
    'This is a small gift from Caesar, Redo, Huub and Pascal — a collection of notes, memories and wishes to celebrate you properly.',
    'May this year be gentle, generous, and full of the people and things you love most.',
  ],
  closing: 'With love from your friends,',
  signature: 'Caesar, Redo, Huub & Pascal',
  stamp,
};

/* ---------------------------------------------------------------------------
 * 3. The big fold-out letter (opened with “Click Here …”)
 * ------------------------------------------------------------------------ */

export const bigLetter = {
  coverTo: `Dear ${person.name}`,
  coverTitle: 'Happy Birthday!',
  coverSubtitle: 'A little something from all of us... 💌',
  heading: 'To Grace!',
  paragraphs: [
    `Happy Birthday, ${person.name} ❤️`,
    'This little book is from all of us — Caesar, Redo, Huub and Pascal — put together because we wanted to mark the day properly.',
    'We do have plenty of reasons to celebrate you: your warmth, your humour, and the way you make people feel at home.',
    'Consider this the first page of a scrapbook we will keep adding to. For now: good food, good company, and a birthday that treats you as well as you treat everyone else.',
    'Here is to a year full of the things that make you light up. Happy Birthday, Grace.',
  ],
  signature: sender.signature,
};

/* ---------------------------------------------------------------------------
 * 4. The floating notes page
 * ------------------------------------------------------------------------ */

export const loveNotes = [
  'Happy birthday, Grace — from all four of us.',
  'Thank you for the laughs, the good company, and the way you make a room feel easy.',
  'We hope this year brings you more of whatever makes you smile.',
  'A group gift felt right: one big wish from all of us instead of four small ones.',
  'Here is to another year of good food, better stories, and plans we actually keep.',
  'You have a way of making ordinary days feel worth remembering.',
  'May this year be kind to you — and may we get to celebrate plenty more of them with you.',
  'Happy birthday from Caesar, Redo, Huub and Pascal. We are glad you are in our lives.',
];

/* ---------------------------------------------------------------------------
 * 5. Home page labels
 * ------------------------------------------------------------------------ */

export const home = {
  greeting: `Dear ${person.name}`,
  date: person.birthday,
  letterButton: `Click Here ${person.name}`,
  notesButton: `From ${sender.name}`,
  scrapbookLabel: `Grace's Scrapbook`,
};

/* ---------------------------------------------------------------------------
 * 6. Scrapbook: memories
 * ------------------------------------------------------------------------ */

export const memories = [
  {
    title: "New Year's Eve",
    date: 'Hello, new year',
    image: "/photos/new-year's-eve.jpeg",
    imageAlt: 'Grace, Redo and Caesar grinning under fireworks at night',
    imageFit: 'cover',
    imagePosition: 'center 62%',
  },
  {
    title: 'Resident Evil 9 night',
    date: 'Game night',
    image: '/photos/re9-game-night.jpeg',
    imageAlt: 'Grace, Caesar and Redo on the couch with a PS5 controller and peace signs',
    imageFit: 'cover',
  },
  {
    title: 'Resident Evil 9 dinner',
    date: 'Dinner break',
    image: '/photos/re-9-game-dinner.jpeg',
    imageAlt: 'Grace, Caesar and Redo around a dinner table before game night',
    imageFit: 'cover',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: '17 Jan 2026',
    title: 'Gym with Huub',
    image: '/photos/gym-with-Huub.jpg',
    imageAlt: 'The three of us at the gym holding up protein bars',
  },
  {
    date: '17 Feb 2026',
    title: 'Chinese New Year on the couch',
    image: '/photos/chinese-new-year.webp',
    imageAlt: 'The four of us squeezed onto a couch playing games',
  },
  {
    date: '21 Feb 2026',
    title: 'Huub and the wedding',
    image: '/photos/Huub-and-the-wedding.jpg',
    imageAlt: 'Grace in a gown and tiara with two of us in suits holding a microphone',
  },
  {
    date: '21 Feb 2026',
    title: 'The wedding after-party',
    image: '/photos/Wedding-after-party.jpg',
    imageAlt: 'The four of us at a ramen restaurant table',
  },
  {
    date: '4 Mar 2026',
    title: 'Resident Evil day',
    image: '/photos/resident-evil-day.jpg',
    imageAlt: 'The three of us holding ice creams outside a shopping centre',
  },
  {
    date: '12 Jul 2026',
    title: "Caesar's birthday",
    image: '/photos/Caesar-birthday.jpg',
    imageAlt: 'The five of us around a dinner table with cake',
  },
  {
    date: '29 Aug 2026',
    title: "Bryan's birthday lunch",
    image: '/photos/Bryan-birthday-lunch.jpg',
    imageAlt: 'The five of us around the table after Bryan’s birthday lunch',
  },
  {
    date: '17 Sep 2026',
    title: 'Leon came to visit',
    image: '/photos/leon-coming.jpg',
    imageAlt: 'Us on the pavement with Leon the husky on a lead',
  },
  {
    date: '25 Oct 2026',
    title: 'A random Leon moment',
    image: '/photos/random-leon-moment.jpg',
    imageAlt: 'Grace cuddling Leon the husky on the train while one of us pouts for the camera',
  },
  {
    date: person.birthday,
    title: `Today — your ${person.age}th birthday`,
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: `Grace's Scrapbook`,
  intro:
    'Some people are made of moments. This is a handful of ours with you',
  footer: 'Made with love and a little bit of code — from Caesar, Redo, Huub and Pascal.',
};
