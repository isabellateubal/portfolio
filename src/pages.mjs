// Text and order for the Work / Personal grids, each project page and the Contact page.
//
// layout 'visual'  → full-width cover with the name on it, a statement, text and roles, then the work
// layout 'deck'    → uppercase heading, text and roles, then the slides in the centre
// layout 'writing' → uppercase heading, text and roles, then the articles in two columns
//
// media: where the photos/videos come from —
//   'endeavor' (src/site.mjs endeavor), 'gallery' (project page groups), 'essay' (src/photo-pages.mjs),
//   'curation' (personalCuration), 'shorts', 'deck'.   youtube: one embedded video instead.
// tile: the image on the Work/Personal grid (defaults to hero).
import { endeavor, projectPages } from './site.mjs';

const caption = (slug) => projectPages.find((p) => p.slug === slug).caption;

export const intro = [
  'Isabella Teubal is a creative and digital strategist working at the intersection of visual storytelling, culture and business. A graduate of NYU Tisch School of the Arts, she has created content for David Zwirner, Gabriela Hearst and Endeavor, where she led the launch and creative direction of its global TikTok channel.',
  'Based in New York.',
];

export const work = [
  { slug: 'endeavor', name: 'Endeavor', layout: 'visual', hero: 'endeavor-cover.jpg', heroPos: 'center 58%', media: 'endeavor',
    statement: 'Launched and led the creative direction of Endeavor’s global TikTok channel, @elsewherebyendeavor.',
    text: endeavor.caption, roles: ['Social Strategy', 'TikTok Launch', 'Content Creation', 'Copywriting'] },
  { slug: 'dz', grid: true, name: 'David Zwirner', layout: 'visual', hero: 'david-zwirner.jpg', media: 'gallery',
    statement: 'Social media and content for one of the world’s leading contemporary art galleries.',
    text: caption('dz'), roles: ['Social Media', 'Content Planning', 'Copywriting', 'Curation'] },
  { slug: 'sas', grid: true, name: 'Solomonoff Architecture Studio', layout: 'visual', hero: 'solomonoff.jpg', media: 'gallery',
    statement: 'Creative and digital strategy for an architecture and exhibition design studio.',
    text: caption('sas'), roles: ['Digital Strategy', 'Content Creation', 'Copywriting'] },
  { slug: 'islaa', grid: true, name: 'ISLAA', layout: 'visual', hero: 'islaa.jpg', media: 'gallery',
    statement: 'Spring Week at The Institute for Studies on Latin American Art.',
    text: 'Event photography and social content across a week of talks, a DJ set and the Carlos Cruz-Diez exhibition.',
    roles: ['Event Coverage', 'Photography', 'Social Media'] },
  { slug: 'gh', grid: true, name: 'Gabriela Hearst', layout: 'visual', hero: 'gabriela-hearst.jpg', media: 'essay',
    statement: 'Behind-the-scenes content for Gabriela Hearst’s Fall 2025 Ready-to-Wear show in Paris.',
    text: 'With filmmaker Clara Cullen as part of Bureau Future’s Paris production: on-site logistics and backstage content creation.',
    roles: ['Backstage Content', 'Production Support'] },
  { slug: 'enla', name: 'Intertwined · Disney+', layout: 'visual', hero: 'intertwined.jpg', youtube: '41KN6jGlXsM',
    statement: 'Assistant Director (2nd AD) on the Disney+ series, with Pampa Films.', roles: ['Assistant Director'] },
  { slug: 'whatsapp', name: 'WhatsApp Commercial', layout: 'visual', hero: 'whatsapp.jpg', youtube: 'ejyS5ybq0xI',
    statement: 'Assistant Director (2nd AD) for Rebolucion, the award-winning production company of Armando Bó.', roles: ['Assistant Director', 'Post Production'] },
  { slug: 'la-vie-est-un-film', name: 'La Vie est un Film', layout: 'visual', hero: 'la-vie-est-un-film.jpg', youtube: '5xSRxTunwhE',
    statement: 'A short film I wrote, directed, shot and edited.', roles: ['Writer', 'Director', 'Cinematographer', 'Editor'] },
  { slug: 'jane', name: 'Jane', layout: 'visual', hero: 'jane.jpg', youtube: 'Gvf6BEwaax0',
    statement: 'A short film I wrote, shot and edited.', roles: ['Writer', 'Cinematographer', 'Editor'] },
  { slug: 'drifting-apart', name: 'Drifting Apart', layout: 'deck', media: 'deck', tile: 'deck-drifting-apart-01.jpg',
    head: 'Drifting Apart', text: caption('drifting-apart'),
    roles: ['Producer', 'Financing Strategy', 'Distribution Plan', 'Deck Design'] },
  { slug: 'good-one', name: 'Good One', layout: 'deck', media: 'deck', tile: 'deck-good-one-01.jpg',
    head: 'Good One', text: caption('good-one'), roles: ['Research', 'Production Strategy', 'Deck Design'] },
  { slug: 'writing', name: 'Writing', layout: 'writing', tile: 'writing-vogue.jpg',
    head: 'Writing', text: 'Essays and cultural criticism on fashion, film and media, for Helios, a Zine by NYU Stern’s Luxury and Retail Association, Substack and The Tufts Daily.', roles: ['Writing', 'Editing'] },
];

const essay = (slug, name, hero, extra = {}) => ({ slug, name, layout: 'visual', hero, media: 'essay', statement: `${name}.`, roles: ['Photography'], ...extra });
export const personal = [
  { slug: 'personal-curation', grid: true, name: 'Personal Curation', layout: 'visual', hero: 'personal-curation.jpg', media: 'curation',
    statement: 'Content curation of my personal Instagram account.' },
  { slug: 'shorts', name: 'Shorts', layout: 'visual', hero: 'la.jpg', media: 'shorts', statement: 'Personal short videos.' },
  essay('film', 'Film Photography', 'film-photography.jpg', { grid: true }),
  essay('greece', 'Greek Islands', 'greek-islands.jpg', { grid: true }),
  essay('storm-king', 'Storm King', 'storm-king.jpg', { grid: true }),
  essay('istanbul', 'Istanbul', 'istanbul.jpg', { grid: true }),
  essay('people', 'People', 'people.jpg', { heroPos: 'center 20%' }),
];

export const contact = {
  areas: ['Digital Strategy', 'Marketing', 'Content Creation', 'Social Media', 'Creative Direction', 'Video Production', 'Video Editing', 'Photography', 'Copywriting', 'Brand Partnerships'],
};
