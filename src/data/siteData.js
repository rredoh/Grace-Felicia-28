/**
 * ============================================================================
 *  siteData.js — the only file you need to edit to personalise this website.
 * ============================================================================
 *
 *  Change the names, date, photos, letters, memories and wishes below.
 *  Layout, colours, stickers and animation timings are fixed in the components,
 *  so you do not need to touch them unless you want to redesign something.
 *
 *  Quick checklist when reusing this for someone else:
 *   1. Update `person` and `sender`.
 *   2. Replace the photo in `src/assets/orihime.jpg` (or change `person.photo`).
 *   3. Rewrite `littleLetter`, `bigLetter` and `loveNotes`.
 *   4. Edit `memories`, `timeline`, `reasons` and `wishes`.
 *   5. Optionally change `scrapbook.title` and `scrapbook.intro`.
 *
 *  Sticker / paper artwork lives in `public/stickers/`. If you replace those
 *  files, keep the same filenames and nothing else needs to change.
 * ============================================================================
 */

import portrait from '../assets/orihime.jpg';
import stamp from '../assets/love.png';
import heartLetter from '../assets/heart_letter.png';
import mewmew from '../assets/mewmew.gif';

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
    title: 'The first hello',
    date: 'Where it all began',
    caption: 'A simple hello that quietly turned into plenty of good stories.',
    image: person.photo,
    imageAlt: person.photoAlt,
    imageFit: 'cover',
  },
  {
    title: 'Late-night talks',
    date: 'The group chat',
    caption: 'Conversations that never felt long enough, even when the sun came up.',
    image: mewmew,
    imageAlt: 'A tiny cat holding a heart',
    imageFit: 'contain',
  },
  {
    title: 'You + us',
    date: 'Our favourite equation',
    caption: 'Two little cats, one very big friendship. It has always been us.',
    image: '/stickers/cat-hugging.webp',
    imageAlt: 'Two kittens hugging',
    imageFit: 'contain',
  },
  {
    title: 'Flowers for you',
    date: 'Just because',
    caption: 'A tiny bouquet for the person who makes everything a little brighter.',
    image: '/stickers/sticker-3.webp',
    imageAlt: 'Pressed flower bouquet sticker',
    imageFit: 'contain',
  },
  {
    title: 'The little things',
    date: 'Kept on purpose',
    caption: 'Songs, screenshots, inside jokes, and moments we kept because they were ours.',
    image: heartLetter,
    imageAlt: 'A fabric heart with a stitched arrow',
    imageFit: 'cover',
  },
  {
    title: 'Your main-character era',
    date: `Turning ${person.age}`,
    caption: 'Glasses on, peace sign up, absolutely unstoppable. The world is yours.',
    image: '/stickers/cat-glasses.webp',
    imageAlt: 'A cat wearing glasses and a bow',
    imageFit: 'contain',
  },
];

/* ---------------------------------------------------------------------------
 * 7. Scrapbook: timeline
 * ------------------------------------------------------------------------ */

export const timeline = [
  {
    date: 'Where it started',
    title: 'The four of us',
    text: 'Four friends, one street corner, and the first of many photos together.',
    image: '/photos/four-guys.jpg',
    imageAlt: 'The four of us grinning for a selfie on a city street',
  },
  {
    date: '17 Jan 2026',
    title: 'Protein bars at the gym',
    text: 'A workout, a selfie, and the ceremonial post-gym protein bar.',
    image: '/photos/gym-night.jpg',
    imageAlt: 'The three of us at the gym holding up protein bars',
  },
  {
    date: '17 Feb 2026',
    title: 'Co-op on the couch',
    text: 'Four people, one sofa, and a blanket that clearly belonged to Grace.',
    image: '/photos/couch-gaming.jpg',
    imageAlt: 'The four of us squeezed onto a couch playing games',
  },
  {
    date: '21 Feb 2026 · 1pm',
    title: 'Dressed for the occasion',
    text: 'Suits, a tiara and a microphone — one of those nights that deserved a photo.',
    image: '/photos/gala-night.jpg',
    imageAlt: 'Grace in a gown and tiara with two of us in suits holding a microphone',
  },
  {
    date: '21 Feb 2026 · 8pm',
    title: 'Ramen to finish the day',
    text: 'Straight from the fancy clothes to a ramen table and the kind of dinner that runs long.',
    image: '/photos/ramen-night.jpg',
    imageAlt: 'The four of us at a ramen restaurant table',
  },
  {
    date: '4 Mar 2026',
    title: 'Ice cream in the car park',
    text: 'Popsicles in the parking lot, eaten before they could melt.',
    image: '/photos/ice-cream.jpg',
    imageAlt: 'The three of us holding ice creams outside a shopping centre',
  },
  {
    date: '17 Sep 2026',
    title: 'Met this husky',
    text: 'A husky on the street decided we were worth stopping for.',
    image: '/photos/street-husky.jpg',
    imageAlt: 'Us on the pavement with a big husky on a lead',
  },
  {
    date: '25 Oct 2026',
    title: 'Husky on the train',
    text: 'Still not over the dog. He got a whole seat and everything.',
    image: '/photos/train-husky.jpg',
    imageAlt: 'Grace cuddling the husky on the train while one of us pouts for the camera',
  },
  {
    date: person.birthday,
    title: `Today — your ${person.age}th birthday`,
    text: 'Cake on the table and the people who love you around it.',
    image: '/photos/dinner-table.jpg',
    imageAlt: 'The five of us around a dinner table after a meal',
    highlight: true,
  },
];

/* ---------------------------------------------------------------------------
 * 8. Scrapbook: reasons + wish jar
 * ------------------------------------------------------------------------ */

export const reasons = [
  {
    front: 'Your warmth',
    back: 'You make people feel welcome without making a fuss about it.',
  },
  {
    front: 'Your laugh',
    back: 'Loud, ridiculous, contagious. The room is better when it happens.',
  },
  {
    front: 'Your kindness',
    back: 'You notice the little things people need before they even ask.',
  },
  {
    front: 'Your honesty',
    back: 'You say the real thing, kindly — and people always know where they stand with you.',
  },
  {
    front: 'Your company',
    back: 'Everything is easier and more fun when you are around.',
  },
  {
    front: 'Your dreams',
    back: 'The way you light up when you talk about them is proof that the future is lucky to have you.',
  },
];

export const wishes = [
  'A year full of good mornings, good coffee, and zero skipped desserts.',
  'The courage to chase the things that make your eyes light up.',
  'People who love you loudly, exactly as you are.',
  'A hundred tiny moments that make you feel ridiculously lucky.',
  'Every door you knock on opening into something better than you imagined.',
  'A life that feels as beautiful as the way you make other people feel.',
  'More laughter than your ribs can handle, and friends who are always up for the next plan.',
  'A front-row seat to every dream you have been quietly working toward.',
];

/* ---------------------------------------------------------------------------
 * 9. Scrapbook: page copy
 * ------------------------------------------------------------------------ */

export const scrapbook = {
  title: `Grace's Scrapbook`,
  intro:
    'Some people are made of moments. This is a handful of ours with you — the memories, the tiny milestones, the wishes, and the stickers we could not resist.',
  footer: 'Made with love, a little bit of code, and far too many stickers — from Caesar, Redo, Huub and Pascal.',
};
