// ─────────────────────────────────────────────────────────────
// All the site's content lives in this file.
// To add a project page: add an entry to `projectPages` below,
// and (optionally) a tile for it in `projectSections`.
// Then run `node build.mjs`.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Isabella Teubal',
  url: 'https://isabellateubal.com',
  previewText: 'Isabella Teubal. Visual Storyteller, Content Creator and Digital Strategist based in New York.',   // text shown when the link is shared
  intro: 'Isabella Teubal. Visual Storyteller, Content Creator and Digital Strategist based in New York.',
  email: 'isateubal@gmail.com',
  instagram: 'https://www.instagram.com/isateubal/',
  linkedin: 'https://www.linkedin.com/in/isabella-teubal-3121a6222/',
  cv: '/cv',
  cvPdf: '/isabella-teubal-cv.pdf',
};

// `crop` reproduces how each photo is framed in the Figma design:
// w/h = image size as % of its box, l/t = offset as % of its box.
// Leave `crop` out to simply fill the box (like Figma's "Fill").

// ── Home page: the four big photos ────────────────────────────
export const homeFeatures = [
  { img: 'david-zwirner.jpg', title: 'DAVID ZWIRNER', subtitle: 'Social Media & Content', href: '/dz', ratio: '16 / 9' },
  { img: 'endeavor.jpg', title: 'ENDEAVOR', subtitle: 'Marketing & Communications', href: '/endeavor', ratio: '16 / 9' },
  { img: 'gabriela-hearst.jpg', title: 'GABRIELA HEARST', subtitle: 'Backstage Content Creation', href: '/gh', ratio: '16 / 9' },
  { img: 'islaa.jpg', title: 'ISLAA', subtitle: 'Social Media Curation', href: '/islaa', ratio: '16 / 9' },
];

// ── Projects page ─────────────────────────────────────────────
// Each tile: label, date (optional), image, link (a page like '/dz',
// an outside URL, or null for no link).
export const projectSections = [
  { heading: 'Social Media', tiles: [
    { label: 'ENDEAVOR', img: 'endeavor.jpg', href: '/endeavor' },
    { label: 'DAVID ZWIRNER', date: 'Summer 2024', img: 'david-zwirner.jpg', href: '/dz',
      crop: { w: 113.34, h: 110.84, l: -7.14, t: -8.4 } },
    { label: 'SOLOMONOFF ARCHITECTURE STUDIO', img: 'solomonoff.jpg', href: '/sas' },
    { label: 'ISLAA', date: 'April 2026', img: 'islaa.jpg', href: '/islaa' },
    { label: 'GABRIELA HEARST', date: 'March 2025', img: 'gabriela-hearst.jpg', href: '/gh' },
  ]},
  { heading: 'Writing', tiles: [
    { label: 'Before the Feed: The Return of Carolyn Bessette-Kennedy', date: '2026',
      img: 'writing-carolyn-bessette-kennedy.jpg', href: '/zine-1' },
    { label: 'Has Vogue Redefined the Politics of Being Single?', date: '2025',
      img: 'writing-vogue.jpg', href: '/zine-2' },
    { label: 'The Fashion of Farming: Lessons from Sky High Farm Goods', date: '2025',
      img: 'writing-sky-high-farm.jpg', href: 'https://substack.com/@isateubal/p-188552408' },
    { label: 'Le Valérie: Jacquemus’s Most Personal Bag Yet', date: '2025',
      img: 'writing-jacquemus.jpg', href: 'https://substack.com/@heliosbylara/p-180889814' },
    { label: 'Remembering Diane Keaton: The Woman Who Redefined Suits', date: '2025',
      img: 'writing-diane-keaton.jpg', href: 'https://substack.com/@heliosbylara/p-176339604' },
    { label: 'Desert chic: The fashion looks of the ‘Dune: Part Two’ press tour', date: '2024',
      img: 'writing-dune.jpg', href: 'https://www.tuftsdaily.com/article/2024/03/desert-chic-the-iconic-fashion-looks-of-the-dune-part-two-press-tour' },
    { label: 'Emma Seligman’s ‘Bottoms’ charms its way to the very bottom', date: '2023',
      img: 'writing-bottoms.jpg', href: 'https://www.tuftsdaily.com/article/2023/09/emma-seligmans-bottoms-charms-its-way-to-the-very-bottom' },
    { label: '‘Barbenheimer’: Is pink the new black or black the new pink?', date: '2023',
      img: 'writing-barbenheimer.jpg', href: 'https://www.tuftsdaily.com/article/2023/09/is-pink-the-new-black-or-is-black-the-new-pinkdissecting-the-barbenheimer-phenomenon' },
  ]},
  { heading: 'Filmmaking', tiles: [
    { label: 'INTERTWINED DISNEY+', date: '2022', img: 'intertwined.jpg', href: '/enla',
      crop: { w: 109.9, h: 100, l: -7.6, t: 0 } },
    { label: 'WHATSAPP COMMERCIAL', date: '2022', img: 'whatsapp.jpg', href: '/whatsapp' },
    { label: 'LA VIE EST UN FILM', date: '2021', img: 'la-vie-est-un-film.jpg', href: '/la-vie-est-un-film',
      crop: { w: 103.44, h: 100.02, l: 0, t: -0.01 } },
    { label: 'JANE', date: '2019', img: 'jane.jpg', href: '/jane' },
  ]},
  { heading: 'Personal', tiles: [
    { label: 'PERSONAL CURATION', img: 'personal-curation.jpg', href: '/personal-curation' },
    { label: 'SHORTS', img: 'la.jpg', href: '/shorts',
      crop: { w: 104.53, h: 100, l: -3.59, t: 0 } },
    { label: 'GREEK ISLANDS', date: 'May 2025', img: 'greek-islands.jpg', href: '/greece',
      crop: { w: 99.95, h: 259.72, l: 0.02, t: -105.83 } },
    { label: 'STORM KING', date: 'October 2025', img: 'storm-king.jpg', href: '/storm-king',
      crop: { w: 100.11, h: 115.33, l: -0.06, t: -7.66 } },
    { label: 'ISTANBUL', date: 'May 2025', img: 'istanbul.jpg', href: '/istanbul' },
    { label: 'PEOPLE', img: 'people.jpg', href: '/people',
      crop: { w: 100, h: 259.09, l: 0, t: -22.73 } },
    { label: 'FILM PHOTOGRAPHY', img: 'film-photography.jpg', href: '/film' },
  ]},
];

export const decks = {
  // public decks shown as tiles; each opens its own page (see projectPages)
  tiles: [
    { label: 'DRIFTING APART', img: 'deck-drifting-apart-01.jpg', href: '/drifting-apart' },
    { label: 'GOOD ONE', img: 'deck-good-one-01.jpg', href: '/good-one' },
  ],
  text: 'Please request access to view all decks.',
  href: 'https://drive.google.com/drive/folders/1xdoI0bmzMcAwxTDl6XqbPLp8wbFtYS6Q?usp=sharing',
};

// ── Individual project pages ──────────────────────────────────
// type 'film'    → title, role, one big image or YouTube video, a button
// type 'zine'    → a stack of large spreads, a button
// type 'gallery' → titled grids of images. To make a photo clickable, add its link to
//                  `links` (same order as the images, use null for no link).
export const projectPages = [
  { slug: 'la-vie-est-un-film', type: 'film', title: 'La Vie est un Film',
    role: 'Writer, Director, Cinematographer, Editor',
    youtube: '5xSRxTunwhE',
    button: { text: 'Watch', href: 'https://youtu.be/5xSRxTunwhE' } },
  { slug: 'jane', type: 'film', title: 'Jane?', role: 'Writer, Cinematographer, Editor',
    youtube: 'Gvf6BEwaax0',
    button: { text: 'Watch', href: 'https://www.youtube.com/watch?v=Gvf6BEwaax0' } },
  // type 'shorts' → looping silent videos in an even grid. Each: [file in public/videos, width, height]
  { slug: 'shorts', type: 'shorts', title: 'Shorts', subtitle: 'Personal projects',
    videos: [
      ['short-10.mp4', 1280, 720],
      ['short-11.mp4', 576, 1024],
      ['short-12.mp4', 1024, 576],
      ['short-05.mp4', 1280, 720],
      ['short-06.mp4', 768, 576],
      ['short-07.mp4', 768, 576],
      ['short-08.mp4', 768, 576],
      ['short-09.mp4', 1024, 576],
      ['short-04.mp4', 1024, 576],
      ['short-01.mp4', 576, 1024],
      ['short-03.mp4', 1024, 576],
      ['short-02.mp4', 1024, 576],
    ] },
  { slug: 'whatsapp', type: 'film', title: 'Introducing WhatsApp Communities',
    role: 'Assistant Director (2nd AD), Rebolucion (Award-winning film and advertising production company)',
    youtube: 'ejyS5ybq0xI',
    button: { text: 'Watch', href: 'https://www.youtube.com/watch?v=ejyS5ybq0xI' } },
  { slug: 'enla', type: 'film', title: 'Intertwined: Season 2 | Disney+',
    role: 'Assistant Director (2nd AD), Pampa Films',
    youtube: '41KN6jGlXsM',
    button: { text: 'Watch', href: 'https://www.youtube.com/watch?v=41KN6jGlXsM' } },
  { slug: 'zine-1', type: 'zine', title: 'Helios SS26',
    images: ['zine-1-spread-1.jpg', 'zine-1-spread-2.jpg'],
    button: { text: 'Read entire Zine', href: 'https://portal.printingcenterusa.com/flipbook_share.php?code=984486&title=Helios%20SS26&desc=Zine' } },
  { slug: 'zine-2', type: 'zine', title: 'Helios FW25',
    images: ['zine-2-spread-1.jpg', 'zine-2-spread-2.jpg'],
    button: { text: 'Read entire Zine', href: 'https://portal.printingcenterusa.com/flipbook_share.php?code=973063&title=HELIOS%20FW25&desc=Everything%20Under%20the%20Eye' } },
  { slug: 'dz', type: 'gallery', title: 'David Zwirner',
    caption: 'Social Media & Content. Wrote copy and planned content around exhibitions and artist programming for the gallery’s digital platforms, including the summer’s highest-performing post, with engagement 28% above average.', columns: 4, ratio: '284 / 378',
    groups: [
      { heading: 'Curation', images: Array.from({ length: 15 }, (_, i) => `dz-${String(i + 1).padStart(2, '0')}.jpg`),
        links: [
        'https://www.instagram.com/p/C-24JKMuJ3s/',
        'https://www.instagram.com/p/C9ffYEpx0cl/',
        'https://www.instagram.com/p/C9U7BicsUcn/',
        'https://www.instagram.com/p/C9VTOZhpcQE/',
        'https://www.instagram.com/p/C8uVxXNvS2j/',
        'https://www.instagram.com/p/C9PxZ7iMTVM/',
        'https://www.instagram.com/p/C82GivOspM_/',
        'https://www.instagram.com/p/C9xwn5KJZ-z/',
        'https://www.instagram.com/p/C-k3TdpPk9V/',
        'https://www.instagram.com/p/C-X_mZjv-Sl/',
        'https://www.instagram.com/p/C9sCqD9ueXD/',
        'https://www.instagram.com/p/C9cqPLVuuOy/',
        'https://www.instagram.com/p/C97fcdKAgRw/',
        'https://www.instagram.com/p/C-dDhDCtJbh/',
        'https://www.instagram.com/p/C8hZT0zu53T/'] },
      { heading: 'Content creation', images: Array.from({ length: 10 }, (_, i) => `dz-${String(i + 16).padStart(2, '0')}.jpg`),
        links: [
        'https://www.instagram.com/p/C--mVRNpb9x/',
        'https://www.instagram.com/p/C-Ivam6x4t7/',
        'https://www.instagram.com/p/C-N5B6WMNUT/',
        'https://www.instagram.com/p/C-DW3STun7k/',
        'https://www.instagram.com/p/C8zgBOMs3y9/',
        'https://www.instagram.com/p/C8uUCPTsLIS/',
        'https://www.instagram.com/p/C9Pt5n-Mn7I/',
        'https://www.instagram.com/p/C84poOFJFUB/',
        'https://www.instagram.com/p/C9NaWuhiZOx/',
        'https://www.instagram.com/p/C_TOe2Fo52L/'] },
    ] },
  { slug: 'drifting-apart', type: 'gallery', title: 'Drifting Apart', columns: 1, ratio: '16 / 9', zoom: true, deck: true,
    caption: 'Producer. Pitch deck for a hypothetical feature film: a $2.2M Argentina–Uruguay co-production, with financing and grant strategy, festival schedule, distribution path and marketing.',
    button: { text: 'Download PDF', href: '/decks/drifting-apart.pdf', down: true },
    groups: [ { heading: '', images: Array.from({ length: 28 }, (_, i) => `deck-drifting-apart-${String(i + 1).padStart(2, '0')}.jpg`) } ] },
  { slug: 'good-one', type: 'gallery', title: 'Good One', columns: 1, ratio: '16 / 9', zoom: true, deck: true,
    caption: 'Case study for class, written after speaking with producer Diana Irvine: how India Donaldson’s debut feature was developed, financed, premiered at Sundance 2024 and sold.',
    button: { text: 'Download PDF', href: '/decks/good-one.pdf', down: true },
    groups: [ { heading: '', images: Array.from({ length: 20 }, (_, i) => `deck-good-one-${String(i + 1).padStart(2, '0')}.jpg`) } ] },
  // zoom: true → click a photo to see it full size
  { slug: 'islaa', type: 'gallery', title: 'ISLAA', columns: 4, ratio: '4 / 5', zoom: true,
    subtitle: 'Spring Week at The Institute for Studies on Latin American Art',
    groups: [ { heading: 'ISLAA', images: Array.from({ length: 16 }, (_, i) => `islaa-${String(i + 1).padStart(2, '0')}.jpg`) } ] },
  { slug: 'sas', type: 'gallery', title: 'Solomonoff Architecture Studio',
    caption: 'Creative Associate & Digital Strategist. Concept and write social content for the studio’s exhibition design of Telenovela at Americas Society, and work with the founder on creative and digital strategy, including the Buenos Aires Biennial.', columns: 4, ratio: '310 / 413',
    groups: [ { heading: 'Curation', images: ['sas-new-1.jpg', 'sas-new-2.jpg', 'sas-new-3.jpg', 'sas-new-4.jpg', 'sas-1.jpg', 'sas-2.jpg', 'sas-3.jpg', 'sas-4.jpg'],
        links: [
        'https://www.instagram.com/p/Dg7nopVkaeX/',
        'https://www.instagram.com/p/DgsfAsxlVbI/',
        'https://www.instagram.com/p/DgXyRb8lXvh/',
        'https://www.instagram.com/p/DgNh0ftFf_1/',
        'https://www.instagram.com/p/DfFH1tolWbD/',
        'https://www.instagram.com/p/DdJpCfwFSqS/',
        'https://www.instagram.com/p/DdC5mPSlT6J/',
        'https://www.instagram.com/p/DeNHrJyj2rf/'] } ] },
];

export const bio = {
  photo: 'bio-camera.jpg', photoPlacement: 'bottom',   // 'top' (above the text) or 'bottom' (under Contact)
  paragraphs: [
    'Isabella Teubal is a creative and digital strategist working at the intersection of visual storytelling, culture and business. She graduated with honors from New York University’s Tisch School of the Arts, where she studied Cinema Studies.',
    'Her professional journey began when she met Academy Award-winning filmmaker Armando Bó at the José Ignacio International Film Festival (JIIFF) in Uruguay. She subsequently joined his production company, Rebolucion, contributing to the production of an international commercial for WhatsApp. She later worked on a Disney+ production with Pampa Films.',
    'Bridging the worlds of film and fashion, Isabella collaborated with Los Angeles-based filmmaker Clara Cullen, creating behind-the-scenes content for Gabriela Hearst’s Fall 2025 RTW runway show in Paris.',
    'In New York, Isabella brought her cinematic and editorial sensibility to David Zwirner, one of the world’s leading contemporary art galleries, contributing to digital content. She later joined Leitzes & Co., a strategic brand partnerships agency, working on projects spanning fashion, technology and contemporary culture involving brands such as David Yurman, Spotify, Tinder, and LoveShackFancy.',
    'She currently works in digital strategy and content creation at Endeavor in New York, where she led the launch and creative direction of its global TikTok channel.',
  ],
  img: 'bio-portrait.jpg',
  press: [
    { outlet: 'El Observador',
      title: '‘From cinema to branding: Isabella Teubal and the new role of narrative in brands,’',
      href: 'https://www.elobservador.com/argentina/tendencias/del-cine-al-branding-isabella-teubal-y-el-nuevo-rol-la-narrativa-las-marcas-n6056705',
      date: 'September 2026.' },
  ],
};

// ── Text pages ────────────────────────────────────────────────
// Simple HTML: <h2> for bold headings, <p> for paragraphs, <a href> for links.
export const textPages = [];

// ── Endeavor (visual page) ────────────────────────────────────
// Anything set to null shows as a grey placeholder box until real content is added.
// Images go in public/images, videos (mp4) in public/videos.
export const endeavor = {
  slug: 'endeavor', title: 'Endeavor',
  heading: 'Endeavor is the leading network of entrepreneurs scaling exceptional businesses around the world.',   // shown at the top of the page
  caption: 'Built Endeavor’s TikTok, @elsewherebyendeavor, from strategy and launch plan to first post, and now run the channel. Produce social distribution packages for flagship events such as Endeavor Week, Endeavor Gala, and Female Founders in London.',
  role: 'Social strategy, content, and copy across TikTok, Instagram, LinkedIn, and WhatsApp',
  // half: true → two neighbouring sections share one row
  sections: [
    { title: 'Launching @elsewherebyendeavor', label: 'TikTok', handleUrl: 'https://www.tiktok.com/@elsewherebyendeavor',
      text: 'TikTok strategy and launch plan, from first idea to first post.',
      shape: 'portrait', columns: 4,
      // { video: 'file.mp4' or img: 'file.jpg', href: 'https://www.tiktok.com/...' }
      items: [
        { video: 'endeavor-tiktok-1.mp4', img: 'endeavor-tiktok-1.jpg', href: 'https://vm.tiktok.com/ZN8mVcxEb/' },
        { video: 'endeavor-tiktok-2.mp4', img: 'endeavor-tiktok-2.jpg', href: 'https://vm.tiktok.com/ZN8mqdurV/' },
        { video: 'endeavor-tiktok-3.mp4', img: 'endeavor-tiktok-3.jpg', href: 'https://vm.tiktok.com/ZN8mqd6ou/' },
        { video: 'endeavor-tiktok-4.mp4', img: 'endeavor-tiktok-4.jpg', href: 'https://vm.tiktok.com/ZN8mqeLv2/' },
      ] },
    { title: 'Endeavor Week', label: 'Endeavor Week',   // label: shown as a small heading above the row
      shape: 'portrait', columns: 4,
      items: [
        { video: 'endeavor-week-1.mp4', img: 'endeavor-week-1.jpg', href: 'https://www.instagram.com/p/DgfuYQ4pNxt/' },
        { video: 'endeavor-week-2.mp4', img: 'endeavor-week-2.jpg' },
        { video: 'endeavor-week-3.mp4', img: 'endeavor-week-3.jpg' },
        { video: 'endeavor-week-4.mp4', img: 'endeavor-week-4.jpg', href: 'https://www.instagram.com/p/Dgdiriwhwd0/' },
      ] },
    { title: 'Community and Milestones', label: 'Instagram', handleUrl: 'https://www.instagram.com/endeavor_global/',
      text: 'Content for @endeavor_global, from founder gatherings to Cashea ringing the bell at Nasdaq.',
      shape: 'portrait', columns: 4,
      items: [
        { img: 'endeavor-ig-new-1.jpg', pos: 'left center', href: 'https://www.instagram.com/p/Dez6I1knGFs/' },
        { img: 'endeavor-ig-new-2.jpg', href: 'https://www.instagram.com/p/Det4_EtnHco/' },
        { video: 'endeavor-ig-new-3.mp4', img: 'endeavor-ig-new-3.jpg', href: 'https://www.instagram.com/p/Df2oKcDBW0P/' },
        { video: 'endeavor-ig-new-4.mp4', img: 'endeavor-ig-new-4.jpg', href: 'https://www.instagram.com/p/DZ-oRcSBunm/' },
      ] },
    { title: 'Female Founders in London', half: true,
      text: 'Distribution packages for the London event, adapted for each channel and speaker.',
      shape: 'portrait', columns: 4,
      items: [
      ] },
    { title: 'Founder Storytelling and Copywriting', half: true,
      text: 'Social copy for all platforms, and short summaries for the Elsewhere WhatsApp channel.',
      shape: 'portrait', columns: 4,
      items: [
      ] },
  ],
};

export const personalCuration = {
  slug: 'personal-curation', title: 'Personal Curation',
  // one photo per post, shown in a side-scrolling row
  // chosen photos, in order
  images: [
    'pc-hq-01.jpg',
    'pc-hq-02.jpg',
    'pc-hq-03.jpg',
    'pc-hq-04.jpg',
    'pc-hq-06.jpg',
    'pc-hq-07.jpg',
    'pc-hq-08.jpg',
    'pc-hq-12.jpg',
    'pc-hq-13.jpg',
    'pc-hq-14.jpg',
    'pc-hq-16.jpg',
    'pc-hq-17.jpg',
    'pc-hq-18.jpg',
    'pc-hq-19.jpg',
    'pc-hq-20.jpg',
    'pc-hq-21.jpg',
    'pc-hq-23.jpg',
    'pc-hq-24.jpg',
    'pc-hq-25.jpg',
    'pc-hq-26.jpg',
    'pc-hq-28.jpg',
    'pc-hq-29.jpg',
    'pc-hq-30.jpg',
    'pc-hq-31.jpg',
    'pc-hq-33.jpg',
    'pc-hq-36.jpg',
    'pc-hq-37.jpg',
    'pc-hq-38.jpg',
    'pc-hq-39.jpg',
    'pc-hq-40.jpg',
    'pc-hq-41.jpg',
    'pc-hq-42.jpg',
    'pc-hq-43.jpg',
    'pc-hq-44.jpg',
    'pc-hq-45.jpg',
    'pc-hq-46.jpg',
  ],
  link: 'https://www.instagram.com/isateubal/',   // every photo opens this in a new tab
  html: `<p>Content curation of personal Instagram account.</p>`,
};

// ── CV page (from the latest CV PDF) ──────────────────────────
// href on an experience entry links the company name to its project page
export const cv = {
  summary: 'Marketing, content, and communications professional working at the intersection of the art world, luxury, and film. Background in brand partnerships, social strategy, and film production across New York, Paris, Buenos Aires, and Montevideo. Trilingual in English, Spanish, and French.',
  experience: [
    { role: 'Marketing & Communications Analyst', org: 'Endeavor', href: '/endeavor', place: 'New York, NY', dates: 'Jun 2026 – Present', points: [
      'Built Endeavor’s TikTok strategy and launch plan (@elsewherebyendeavor) and presented it to CEO Linda Rottenberg and leadership, leading to an ongoing role running the channel.',
      'Produce social distribution packages for flagship events, including Endeavor Week, Endeavor Gala, and Female Founders in London, and maintain the content calendar across Endeavor’s global network.'] },
    { role: 'Creative Associate & Digital Strategist', org: 'Solomonoff Architecture Studio', href: '/sas', place: 'New York, NY', dates: 'Sep 2026 – Present', points: [
      'Concept and write social content for the studio’s exhibition design of the Telenovela show at Americas Society, ensuring accurate credits for curatorial and institutional partners.',
      'Work directly with the founder on creative and digital strategy, including the Buenos Aires Biennial.'] },
    { role: 'Brand Partnerships Analyst (2026) and Intern (2025)', org: 'Leitzes & Co', place: 'New York, NY', dates: 'Jun 2025 – May 2026', points: [
      'Created pitch decks and researched talent and influencers, contributing to partnerships with Spotify, Tinder, and the Whitney.',
      'Tracked press coverage and campaign performance and prepared post-campaign reports that informed client strategy.',
      'Coordinated events, scheduling, and client communications across concurrent accounts.'] },
    { role: 'Creative Direction', org: 'HAULANI', place: 'Argentina', dates: 'Project Based, 2023 – 2026', points: [
      'Contributed to the creative direction of the brand’s frozen bar launch campaign.'] },
    { role: 'Creative Director & Stylist', org: 'Pola Atelier', place: 'Buenos Aires, Argentina', dates: 'Project Based, 2022 – 2026', points: [
      'Directed and styled social campaigns that helped secure projects with Teatro Colón, Casa Lucía, and bridal clients.'] },
    { role: 'Client Development Intern', org: 'David Zwirner', href: '/dz', place: 'New York, NY', dates: 'Sep – Dec 2025', points: [
      'Restructured 2,000+ CRM records and tracked press coverage, handling confidential client information with discretion.'] },
    { role: 'Fashion Content Creator', org: 'Film Director Clara Cullen (Bureau Future)', href: '/gh', place: 'Paris, France', dates: 'Mar 2025', points: [
      'Coordinated on-site logistics and produced behind-the-scenes content for the Gabriela Hearst Fall 2025 Ready-to-Wear show.'] },
    { role: 'Social Media & Content Intern', org: 'David Zwirner', href: '/dz', place: 'New York, NY', dates: 'Jun – Aug 2024', points: [
      'Wrote copy and planned content around artist programming and exhibitions for the gallery’s digital platforms.',
      'Created the highest performing post of the summer, with engagement 28% above average.'] },
    { role: 'Creative Director & Donor Outreach Co-Lead', org: 'Fundación Pérez Scremini', place: 'Montevideo, Uruguay', dates: '2023 – 2024', points: [
      'Built relationships with donors and artists for the Foundation’s annual Gala, its most successful on record, raising USD 175,800.'] },
    { role: 'Data Analyst', org: 'Eyecue Insights', place: 'Montevideo, Uruguay', dates: 'Dec 2023 – Jan 2024', points: [
      'Analyzed consumer behavior in luxury beauty for clients including Guerlain, turning social metrics into brand insights.'] },
    { role: 'Assistant to Second Assistant Director', org: 'Pampa Films / Disney+', href: '/enla', place: 'Buenos Aires, Argentina', dates: 'Apr – Jun 2022', points: [
      'Supported the directing department on set for Season 2 of Entrelazados, an Argentine TV series for Disney+.'] },
    { role: 'Post Production / Assistant Director', org: 'Rebolucion', href: '/whatsapp', place: 'Buenos Aires, Argentina', dates: 'Feb – Mar 2022', points: [
      'Worked as on-set AD for a WhatsApp International commercial and cataloged project assets in post production.'] },
  ],
  // lines shown on the CV page, one per line
  educationLines: [
    ['New York University', 'Tisch School of the Arts', 'BA Cinema Studies', 'Minors in Business of Entertainment, Media & Technology and French', 'Honors Scholar, GPA 3.9'],
  ],
  // shown only in the downloadable PDF, not on the website
  pdfOnlyEducation: [
    ['Tufts University', 'Film & Media Studies and Economics', 'Staff Writer, The Tufts Daily', '2022 – 2024'],
  ],
  education: [
    { school: 'BA, Cinema Studies, NYU Tisch School of the Arts', dates: 'Class of 2026',
      note: 'GPA 3.9 · Honors Scholar · Minors: Business of Entertainment, Media & Technology; French · Writer, NYU Luxury & Retail Association' },
    { school: 'Film & Media Studies and Economics, Tufts University', dates: '2022 – 2024', note: 'Staff Writer, The Tufts Daily' },
  ],
  skills: [
    ['Marketing & Content', 'social strategy · community management · content calendars · short-form video · copywriting · pitch decks · press and campaign tracking'],
    ['Tools', 'Microsoft Office · Google Workspace · Notion · Sprout Social · CRM · Adobe Creative Cloud · Figma · Canva · Final Cut Pro · Python'],
    ['AI Tools', 'Claude · ChatGPT · Gemini'],
    ['Languages', 'Fluent English & Spanish · Advanced French'],
  ],
};
