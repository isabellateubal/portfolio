// Photo-essay pages, laid out exactly as in Figma.
// Each photo: [image id, x, y, width, height, crop?] in Figma's 1280px-wide desktop units.
// Later photos sit on top of earlier ones (same order as Figma's layers).
// crop = [w%, h%, left%, top%] of the image inside its box; leave it out to just fill the box.
// The whole layout scales down proportionally on smaller screens.
// Add `link` to a page to make every photo open that address in a new tab.

export const photoPages = [
  { slug: 'istanbul', title: 'Istanbul', photos: [
    ['c2509', 638, 2079, 666, 999], ['f6c3a', 0, 5000, 641, 962],
    ['d965d', 0, 5961, 641, 973, [101.21, 100.08, -1.21, -0.04]], ['03b5a', 640, 194, 640, 960],
    ['c222b', 640, 5000, 642, 962], ['29713', 638, 3074, 643, 965],
    ['37cab', -8, 6934, 1296, 1028, [100.02, 189.14, -0.01, -56.42]], ['1d123', 0, 1154, 641, 962],
    ['e78b8', 641, 5962, 648, 972], ['1bdaf', 640, 4038, 641, 962], ['17709', 0, 3078, 641, 961],
    ['dae38', 641, 1154, 641, 962], ['9a3ca', 0, 2116, 641, 962], ['748a4', 0, 194, 641, 962],
    ['1cf1b', 0, 4039, 640, 961, [100, 100.08, 0, -0.04]],
  ]},
  { slug: 'greece', title: 'Greek Islands', photos: [
    ['b6b3e', 640, 6123, 688, 1032], ['42f4d', -47, 6123, 688, 1032], ['b47dd', 641, 4148, 688, 1032],
    ['9dddd', 640, 5163, 642, 960, [100, 100.31, 0, -0.31]], ['70d8b', -47, 4148, 688, 1032],
    ['77613', 1, 5163, 640, 960], ['512e9', 625, 3146, 668, 1002], ['1f85b', 0, 3190, 638, 958],
    ['6cdc0', 640, 187, 674, 1011], ['84e42', 640, 1198, 640, 961], ['55890', -34, 187, 674, 1011],
    ['12a08', -47, 2159, 687, 1031], ['34719', 0, 1198, 640, 961], ['f0027', 638, 2159, 676, 1031],
  ]},
  { slug: 'people', title: 'People', photos: [
    ['e6ac9', 638, 4095, 642, 963], ['d607b', -1, 5052, 642, 964], ['faf3d', 0, 4095, 638, 957],
    ['8797a', 638, 5052, 643, 964], ['7bc84', 638, 3121, 643, 974], ['6c757', -3, 3133, 641, 962],
    ['c89b6', 638, 2170, 642, 963], ['ff949', -3, 2170, 642, 963], ['4edd2', -3, 1207, 642, 963],
    ['03563', 638, 1207, 642, 963], ['1b284', 600, 187, 680, 1020], ['fb5c9', -40, 187, 680, 1020],
  ]},
  { slug: 'storm-king', title: 'Storm King Art Center', photos: [
    ['fe362', 0, 6405, 1280, 853], ['09da4', -3, 4573, 647, 970], ['11e20', -3, 7258, 1283, 855],
    ['4acf9', 0, 3718, 1283, 855], ['51640', 0, 2863, 1283, 855], ['9ad0b', -3, 2006, 1286, 857],
    ['8480c', -3, 187, 1283, 855], ['ce307', -1, 8113, 1284, 856],
    ['96ee5', 644, 4573, 1078, 970, [134.97, 100, -34.97, 0]], ['ec893', -7, 5543, 1293, 862],
    ['1a7fa', 640, 1042, 643, 964], ['a01e8', -3, 1042, 643, 964],
  ]},
  { slug: 'film', title: 'Film Photography', link: 'https://www.instagram.com/itsolympuscam/', photos: [
    ['3fd23', 0, 14170, 1733, 1149], ['3c853', 0, 14359, 641, 960], ['5c91a', 0, 13398, 1281, 961],
    ['cf599', 0, 11698, 1281, 856], ['2719b', -13, 5506, 653, 978], ['02d2b', 0, 9998, 1280, 849],
    ['0ed82', 631, 9026, 649, 972], ['06ba8', 0, 9052, 631, 946], ['4d3e5', -18, 12554, 1298, 868],
    ['f7db6', 0, 10842, 1280, 856], ['e40fe', -18, 8184, 1298, 868], ['d4002', 0, 7331, 1287, 853],
    ['0dedd', -18, 6465, 1306, 866], ['333a6', 640, 5505, 641, 960], ['70369', 0, 4657, 1280, 849],
    ['5d4e8', 0, 3808, 1280, 849], ['727cf', 0, 1995, 1288, 854], ['94ea0', 0, 2849, 640, 959],
    ['9b6fc', 0, 1146, 1280, 849], ['23521', 640, 187, 640, 959], ['98db7', 640, 2849, 640, 959],
    ['91982', 0, 187, 640, 959],
  ]},
  { slug: 'gh', title: 'Gabriela Hearst',
    // rows: shown instead of the free layout below; each row = photo ids side by side (1 = full width)
    rows: [
      ['72a4b', '492bc'],   // yellow dress · fur coats
      ['f28db-tight', 'd948e'],   // place card · seating
      ['45720', '49bcc'],   // makeup, orange dress · cream knit
      ['d4a5f', '03a26'],   // lace dress · phone filming the screen
      ['b9fad'],            // finale in front of the screens
      ['wall', 'v-1228', 'v-1205'],   // casting wall · backstage videos (v- = looping video)
    ],
    intro: ['Gabriela Hearst Fall 2025 Ready-to-Wear, Paris.',
      'Direction of Clara Cullen as part of Bureau Future’s Paris production.',
      'Backstage Content Creator.'],
    button: { text: 'Access All Content', href: 'https://drive.google.com/drive/folders/15hlfvsy2DtFnya3hEr8w_0qWfe0BQAyd?usp=sharing' },
    photos: [
    ['492bc', -156, 4191, 1601, 1451, [100.02, 147.14, -0.01, 0]], ['03a26', 590, 3159, 690, 920],
    ['f28db', -238, 1639, 1122, 821, [102.16, 186.22, -0.55, -42.14]],
    ['72a4b', 0, 299, 1289, 1638, [100.02, 104.95, -0.01, 0]],
    ['a17f6', 645, 1937, 844, 439, [100.06, 256.49, -0.03, -123.75]],
    ['d948e', 0, 2460, 667, 822, [124.34, 134.5, -8.01, -34.5]], ['d4a5f', 645, 2376, 635, 846],
    ['4f759', -28, 3222, 673, 857, [107.25, 112.31, 2.24, -12.24]],
    ['49bcc', -28, 4053, 673, 922, [114.62, 111.6, -9.93, -9.14]], ['45720', 645, 4079, 672, 896],
    ['b9fad', -276, 5642, 1842, 863, [100, 160.08, 0, -52.4]],
  ]},
];
