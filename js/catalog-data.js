/**
 * DS INDUSTRIES - Industrial Valves & Flow Control Solutions
 * Centralized Technical Catalog Data Store & Shared Component Logic
 * Synchronized 100% with the 22-Page DS Industries Official Engineering Catalog
 */

const SITE_CONFIG = {
  companyName: 'DS INDUSTRIES',
  tagline: 'Committed With Precision & Performance',
  website: 'www.dsindustries.com',
  phoneDisplay: '+91 95126 90771',
  phoneRaw: '+919512690771',
  email: 'dsindustries89@gmail.com',
  address: 'H - 52, Darshanvilla Park, Nr. Gopal Chowk, Nikol - Naroda, Ahmedabad - 382345 (Gujarat, India)',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=H-52+Darshanvilla+Park+Nr+Gopal+Chowk+Nikol+Naroda+Ahmedabad+382345',
  googleMapsEmbedUrl: 'https://maps.google.com/maps?q=Nikol%20Naroda%20Ahmedabad%20382345&t=&z=14&ie=UTF8&iwloc=&output=embed',
  socials: {
    linkedin: 'https://www.linkedin.com/company/ds-industries-india',
    directInquiryLabel: 'Instant Admin WhatsApp & Email Alert'
  },
  heroSlides: [
    {
      id: 'slide-1',
      badge: 'API 6D • API 600 • ASME B16.34',
      title: "India's Leading Industrial Valves Solution Provider",
      subtitle: 'Precision-engineered Cast Carbon, Stainless & Alloy Steel Ball, Gate, Globe, and High-Performance Butterfly Valves built for zero-leakage reliability.',
      ctaPrimaryText: 'Explore Full Catalog (18)',
      ctaPrimaryLink: 'products.html',
      ctaSecondaryText: 'Contact Us Directly',
      ctaSecondaryLink: 'contact.html',
      schematicType: 'ball',
      heroImage: 'assets/images/products/ball-valve-gear.png',
      heroImageAlt: 'DS Industries Gear Operated Cast Steel Ball Valve',
      divisionTheme: 'cast',
      stats: [
        { label: 'Size Range', value: '1/2" – 28"' },
        { label: 'Pressure Class', value: '150# – 2500#' },
        { label: 'Testing Std', value: 'API 598 / BS 6755' }
      ]
    },
    {
      id: 'slide-2',
      badge: 'API 602 • CLASS 800# TO 2500#',
      title: 'High-Pressure Forged Steel Valve Series',
      subtitle: 'Bolted & Welded Bonnet Forged Gate, Globe, Check, and 3-PC Ball Valves manufactured in A105, F316L, Duplex F51/F53, Monel K400, and Inconel 625.',
      ctaPrimaryText: 'View Forged Series',
      ctaPrimaryLink: 'products.html?category=forged',
      ctaSecondaryText: 'Open ASME CAD Matrix',
      ctaSecondaryLink: 'engineering-lab.html',
      schematicType: 'forged',
      heroImage: 'assets/images/products/forged-gate-sw.png',
      heroImageAlt: 'DS Industries API 602 Forged Steel Gate Valve Class 800',
      divisionTheme: 'forged',
      stats: [
        { label: 'Max Rating', value: 'ASME 2500#' },
        { label: 'End Types', value: 'SW • NPT • BW • RF' },
        { label: 'Alloys', value: 'Inconel • Duplex' }
      ]
    },
    {
      id: 'slide-3',
      badge: 'MESCO SERIES • ABRASIVE & VISCOUS MEDIA',
      title: 'Severe Slurry & Pulp Isolation Solutions',
      subtitle: 'Unidirectional and Bidirectional Knife Edge Gate Valves & Straight-Passage Pulp Plate Valves engineered for Mining, Power, Paper, Sugar, and Cement plants.',
      ctaPrimaryText: 'Explore Slurry & Pulp',
      ctaPrimaryLink: 'products.html?category=slurry',
      ctaSecondaryText: 'Consult Application Team',
      ctaSecondaryLink: 'contact.html',
      schematicType: 'knife',
      heroImage: 'assets/images/products/knife-gate-group.png',
      heroImageAlt: 'MESCO Knife Edge Gate Valves for Severe Slurry Service',
      divisionTheme: 'slurry',
      stats: [
        { label: 'Port Range', value: 'DN 50 – DN 600' },
        { label: 'Actuation', value: 'Manual • Pneumatic • Elec' },
        { label: 'Shutoff', value: '100% Tight Seal' }
      ]
    },
    {
      id: 'slide-4',
      badge: 'PROCESS FILTRATION • CLASS 125 – 1500',
      title: 'Industrial Pipeline Strainers & Bag Filters',
      subtitle: 'Streamlined low-pressure-drop Y-Type, T-Type, Simplex/Duplex Basket Strainers, Temporary Cone Strainers, and Multi-Bag Filter Housings.',
      ctaPrimaryText: 'View Filtration Range (5)',
      ctaPrimaryLink: 'products.html?category=filtration',
      ctaSecondaryText: 'Size Your Flow (Cv)',
      ctaSecondaryLink: 'engineering-lab.html#sizing-lab',
      schematicType: 'strainer',
      heroImage: 'assets/images/products/strainer-duplex.png',
      heroImageAlt: 'DS Industries Duplex Basket Strainer Assembly',
      divisionTheme: 'filtration',
      stats: [
        { label: 'Open Area', value: '100% – 300%' },
        { label: 'Construction', value: 'CS • SS 304 • SS 316' },
        { label: 'Accessories', value: 'DP Gauges & Spares' }
      ]
    }
  ]
};

const CATEGORY_THEMES = {
  cast: {
    name: 'Cast Industrial Valves',
    stageBg: 'bg-gradient-to-br from-teal-50/90 via-cyan-50/50 to-slate-50',
    stageBorder: 'border-teal-200/80 hover:border-teal-400',
    badgeClass: 'bg-teal-50 text-teal-800 border-teal-200',
    accentText: 'text-teal-700',
    pillBg: 'bg-teal-600/10 text-teal-800 border-teal-200',
    dotColor: 'bg-teal-600'
  },
  check: {
    name: 'Check (Non-Return)',
    stageBg: 'bg-gradient-to-br from-sky-50/90 via-indigo-50/40 to-slate-50',
    stageBorder: 'border-sky-200/80 hover:border-sky-400',
    badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
    accentText: 'text-sky-700',
    pillBg: 'bg-sky-600/10 text-sky-800 border-sky-200',
    dotColor: 'bg-sky-600'
  },
  slurry: {
    name: 'Slurry & Pulp Valves',
    stageBg: 'bg-gradient-to-br from-blue-50/90 via-indigo-50/55 to-slate-50',
    stageBorder: 'border-blue-200/80 hover:border-blue-400',
    badgeClass: 'bg-blue-50 text-blue-800 border-blue-200',
    accentText: 'text-blue-700',
    pillBg: 'bg-blue-600/10 text-blue-800 border-blue-200',
    dotColor: 'bg-blue-600'
  },
  forged: {
    name: 'Forged High-Pressure',
    stageBg: 'bg-gradient-to-br from-amber-50/85 via-orange-50/40 to-slate-50',
    stageBorder: 'border-amber-200/80 hover:border-amber-400',
    badgeClass: 'bg-amber-50 text-amber-900 border-amber-200',
    accentText: 'text-amber-700',
    pillBg: 'bg-amber-600/10 text-amber-900 border-amber-200',
    dotColor: 'bg-amber-600'
  },
  filtration: {
    name: 'Strainers & Filtration',
    stageBg: 'bg-gradient-to-br from-emerald-50/90 via-teal-50/50 to-slate-50',
    stageBorder: 'border-emerald-200/80 hover:border-emerald-400',
    badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    accentText: 'text-emerald-700',
    pillBg: 'bg-emerald-600/10 text-emerald-800 border-emerald-200',
    dotColor: 'bg-emerald-600'
  }
};

function getCategoryTheme(category) {
  return CATEGORY_THEMES[category] || CATEGORY_THEMES.cast;
}

const CATALOG_DATA = {
  categories: [
    { id: 'all', name: 'All Products (18)' },
    { id: 'cast', name: 'Cast Industrial Valves (4)' },
    { id: 'check', name: 'Check (Non-Return) Valves (3)' },
    { id: 'slurry', name: 'Slurry & Pulp Valves (2)' },
    { id: 'forged', name: 'Forged High-Pressure (4)' },
    { id: 'filtration', name: 'Strainers & Bag Filters (5)' }
  ],
  products: [
    {
      id: 1,
      slug: 'ball-valves',
      name: 'Ball Valves',
      subtitle: 'Bolted Side Piece Cast Carbon, Stainless or Alloy Steel',
      category: 'cast',
      schematic: 'ball',
      image: 'assets/images/products/ball-valve-gear.png',
      images: [
        { src: 'assets/images/products/ball-valve-gear.png', label: 'Gear Operated (Class 300#)' },
        { src: 'assets/images/products/ball-valve-lever.png', label: 'Lever Operated Split Body' },
        { src: 'assets/images/products/ball-valve-pneumatic.png', label: 'Pneumatic Actuator Package' }
      ],
      cadImages: [],
      sizeRange: '2" – 12" (DN 15 – DN 300)',
      pressureClasses: ['150#', '300#', '600#'],
      materials: ['WCB', 'CF8', 'CF8M'],
      endConnections: ['Flanged (RF/FF)', 'RTJ', 'Butt Weld'],
      standardsBadge: 'API 6D • API 607 Fire Safe',
      summary: '2 & 3-Piece Side Entry / Split Body Ball Valves featuring anti-static, blow-out proof stems, floating & trunnion ball designs, and fire-safe API 607 certification.',
      features: [
        '2 & 3-Piece, Side Entry / Split Body, Fire Safe, Anti-static & Blow-out Proof Stem, Floating & Trunnion type Ball design',
        'Ball configuration: Full bore or Reduced bore',
        'End Connections: Flat Flanged, RF Flanged, RTJ & Butt Welding ends as per piping flexibility',
        'Operation: Lever operated up to 6" size & Worm Gear box for above sizes (Pneumatic / Electric actuator ready)',
        'Packing: Standard multiple V-teflon packing combined with live loading to maintain tight stem seal'
      ],
      standards: [
        { item: 'Design Standard', std: 'API 6D / BS 5351' },
        { item: 'Fire Safe Standard', std: 'API 607 / API 6FA' },
        { item: 'Pressure-Temperature Rating', std: 'ASME B16.34' },
        { item: 'Face-to-Face Dimensions', std: 'ASME B16.10' },
        { item: 'Testing Standard', std: 'API 598 / BS 6755' },
        { item: 'Flange Design', std: 'ASME B16.5' },
        { item: 'Butt Welding Design', std: 'ASME B16.25' },
        { item: 'Materials', std: 'ASTM' }
      ],
      bom: [
        { part: 'Body & Side Piece', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Ball', wcb: 'WCB + ENP / CF8 / CF8M', cf8: 'CF8 / CF8M', cf8m: 'CF8M' },
        { part: 'Stem', wcb: 'SS 410 / 17-4 PH / SS 304 / SS 316', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Seat Seal', wcb: 'PTFE / CFT / GFT / VITON', cf8: 'PTFE / CFT / GFT / VITON', cf8m: 'PTFE / CFT / GFT / VITON' },
        { part: 'Gasket', wcb: 'PTFE / CFT / GFT / VITON / SPIRAL WOUND', cf8: 'PTFE / CFT / GFT / VITON / SPIRAL WOUND', cf8m: 'PTFE / CFT / GFT / VITON / SPIRAL WOUND' },
        { part: 'Packing Flanged', wcb: 'PTFE / CFT / GFT / VITON / SPIRAL WOUND', cf8: 'PTFE / CFT / GFT / VITON / SPIRAL WOUND', cf8m: 'PTFE / CFT / GFT / VITON / SPIRAL WOUND' },
        { part: 'Trunnion MOC', wcb: 'AISI 410 / SS 304 / SS 316', cf8: 'SS 304 / SS 316', cf8m: 'SS 316' },
        { part: 'Body/Side Piece Nut', wcb: 'GR. 2H', cf8: 'GR. 8', cf8m: 'GR. 8M' },
        { part: 'Body/Side Piece Stud', wcb: 'GR. B7', cf8: 'GR. B8', cf8m: 'B8M' },
        { part: 'Lever', wcb: 'SS', cf8: 'SS', cf8m: 'SS' },
        { part: 'Name Plate', wcb: 'STAINLESS STEEL / ALUMINIUM', cf8: 'STAINLESS STEEL / ALUMINIUM', cf8m: 'STAINLESS STEEL / ALUMINIUM' }
      ],
      dimensions: {
        'ASME Class 150#': {
          headers: ['DN (mm)', 'F to F', 'Flange Dia', 'RFD', 'THK', 'PCD', 'Hole Dia', 'No. of Holes'],
          rows: [
            ['15', '108', '90', '35', '9.6', '60.30', '15.9', '4'],
            ['20', '117', '100', '43', '11.2', '69.9', '15.9', '4'],
            ['25', '127', '110', '51', '12.7', '79.4', '15.9', '4'],
            ['32', '140', '115', '64', '14.3', '88.9', '15.9', '4'],
            ['40', '165', '125', '73', '15.9', '98.4', '15.9', '4'],
            ['50', '178', '150', '92', '17.5', '120.7', '19.05', '4'],
            ['65', '190', '180', '105', '20.7', '139.7', '19.05', '4'],
            ['80', '203', '190', '127', '22.3', '152.4', '19.05', '4'],
            ['100', '229', '230', '157', '22.3', '190.5', '19.05', '8'],
            ['150', '267', '280', '216', '23.9', '241.3', '22.22', '8'],
            ['200', '292', '345', '270', '27.0', '298.5', '22.22', '8'],
            ['250', '330', '405', '324', '28.6', '362.0', '25.4', '12'],
            ['300', '356', '485', '381', '30.2', '431.8', '25.4', '12']
          ]
        },
        'ASME Class 300#': {
          headers: ['DN (mm)', 'F to F', 'Flange Dia', 'RFD', 'THK', 'PCD', 'Hole Dia', 'No. of Holes'],
          rows: [
            ['15', '140', '95', '35', '12.7', '66.7', '15.9', '4'],
            ['20', '152', '115', '43', '14.3', '82.6', '19.05', '4'],
            ['25', '165', '125', '51', '15.9', '88.9', '19.05', '4'],
            ['32', '178', '135', '64', '17.5', '98.4', '19.05', '4'],
            ['40', '190', '155', '73', '19.1', '114.3', '22.22', '4'],
            ['50', '216', '165', '92', '20.7', '127.0', '19.05', '8'],
            ['65', '241', '190', '105', '23.9', '149.2', '22.22', '8'],
            ['80', '282', '210', '127', '27', '168.3', '22.22', '8'],
            ['100', '305', '255', '157', '30.2', '200', '22.22', '8'],
            ['150', '403', '320', '216', '35.0', '269.9', '22.22', '12'],
            ['200', '502', '380', '270', '39.7', '330.2', '25.4', '12'],
            ['250', '568', '445', '324', '46.1', '387.4', '28.57', '12'],
            ['300', '648', '520', '381', '49.3', '450.8', '31.75', '12']
          ]
        },
        'ASME Class 600#': {
          headers: ['DN (mm)', 'F to F', 'Flange Dia', 'RFD', 'THK', 'PCD', 'Hole Dia', 'No. of Holes'],
          rows: [
            ['15', '165', '95', '35', '14.3', '66.7', '15.9', '4'],
            ['20', '190', '115', '43', '15.9', '82.6', '19.05', '4'],
            ['25', '216', '125', '51', '17.5', '88.9', '19.05', '4'],
            ['32', '229', '135', '64', '20.7', '98.4', '19.05', '4'],
            ['40', '241', '155', '73', '22.3', '114.3', '22.22', '4'],
            ['50', '292', '165', '92', '25.4', '127.0', '19.05', '8'],
            ['65', '330', '190', '105', '28.6', '149.2', '22.22', '8'],
            ['80', '356', '210', '127', '31.8', '168.3', '22.22', '8'],
            ['100', '432', '275', '157', '38.1', '215.9', '25.4', '8'],
            ['150', '559', '355', '216', '47.7', '292.1', '28.57', '12'],
            ['200', '660', '420', '270', '55.6', '349.2', '31.75', '12'],
            ['250', '787', '510', '324', '63.5', '431.8', '34.92', '16'],
            ['300', '838', '560', '381', '66.7', '489.0', '34.92', '20']
          ]
        }
      }
    },
    {
      id: 2,
      slug: 'gate-valves',
      name: 'Gate Valves',
      subtitle: 'Bolted Bonnet Cast Carbon, Stainless or Alloy Steel',
      category: 'cast',
      schematic: 'gate',
      image: 'assets/images/products/gate-valve-600.png',
      images: [
        { src: 'assets/images/products/gate-valve-600.png', label: '12" Class 600# WCB Gate Valve' },
        { src: 'assets/images/products/gate-valve-150.png', label: '6" Class 150# WCB Gate Valve' }
      ],
      cadImages: [
        { src: 'assets/images/products/gate-valve-cad.png', label: 'Bolted Bonnet Gate Valve CAD Drawing' }
      ],
      sizeRange: '2" – 24" (DN 50 – DN 600)',
      pressureClasses: ['150#', '300#', '600#'],
      materials: ['WCB', 'CF8', 'CF8M'],
      endConnections: ['Flanged (RF)', 'RTJ', 'Butt Weld'],
      standardsBadge: 'API 600 • ISO 10434',
      summary: 'Heavy-duty Bolted Bonnet OS&Y Gate Valves with flexible mirror-lapped wedge, non-rotating precision acme stem, and CoCr alloy hard-faced seats up to 850°F (454°C).',
      features: [
        'Trims: 13% Cr stem-wedge in CA15 or 13Cr faced, and CoCr alloy faced seat (API Trim 8) suitable up to 850°F (454°C)',
        'Flexible wedge with centre stem-wedge contact in solid CA15 or hard-faced with 13Cr, SS 316, Monel or CoCr alloy; ground and lapped to mirror finish',
        'Non-rotating stem with precision acme threads and burnished finish; double acme for faster operation',
        'Body and bonnet joint accurately machined; spiral wound gasket with different material grades',
        'One-piece bonnet up to NPS 12 (DN 300) for better alignment and fewer parts',
        'Flanges finish 125–250 AARH (Classes 150–300: 2mm raised face; Classes 600-up: 7mm raised face)',
        'RTJ available on client requirement; rotating stem nut is austenitic ductile iron Gr. D-2C renewable inline'
      ],
      standards: [
        { item: 'Wall thickness and general design <= NPS 24', std: 'API 600, ISO 10434' },
        { item: 'Wall thickness and general design > NPS 24', std: 'ASME B16.34' },
        { item: 'Pressure-temperature rating', std: 'ASME B16.34' },
        { item: 'Face-to-face dimensions (BW & Flanged)', std: 'ASME B16.10' },
        { item: 'Testing Standard', std: 'API 598' },
        { item: 'Flange design', std: 'ASME B16.5' },
        { item: 'Butt welding design', std: 'ASME B16.25' },
        { item: 'Materials', std: 'ASTM' }
      ],
      bom: [
        { part: 'Body', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Bonnet', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Stem', wcb: 'SS 410', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Wedge', wcb: 'CA15 or 13Cr faced', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Seat', wcb: '13% Cr. Or Steel', cf8: 'CoCr Alloy Faced', cf8m: 'CoCr Alloy Faced' },
        { part: 'Packing Flanged', wcb: 'Carbon Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' },
        { part: 'Gland Bushing', wcb: 'Carbon Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' },
        { part: 'Packing Ring', wcb: 'Graphite', cf8: 'Graphite', cf8m: 'Graphite' },
        { part: 'Gland Stud', wcb: 'Gr. B7', cf8: 'Gr. B8', cf8m: 'B8M' },
        { part: 'Gland Nut', wcb: 'Gr. 2H', cf8: 'Gr. 8', cf8m: 'Gr. 8M' },
        { part: 'Body/Bonnet Nut', wcb: 'Gr. 2H', cf8: 'Gr. 8', cf8m: 'Gr. 8M' },
        { part: 'Body/Bonnet Stud', wcb: 'Gr. B7', cf8: 'Gr. B8', cf8m: 'B8M' },
        { part: 'Back Seat', wcb: 'SS 410', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Gasket', wcb: '150#: Corrugated Steel/Graphite | 300–1500#: Spiral Wound SS/Graphite', cf8: 'Spiral Wound SS/Graphite', cf8m: 'Spiral Wound SS/Graphite' },
        { part: 'Key', wcb: 'Carbon Steel', cf8: 'Carbon Steel', cf8m: 'Carbon Steel' },
        { part: 'Yoke Bushing', wcb: 'Carbon Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' },
        { part: 'Handwheel Nut', wcb: 'Malleable Iron Or Steel', cf8: 'Malleable Iron Or Steel', cf8m: 'Malleable Iron Or Steel' },
        { part: 'Handwheel', wcb: 'Malleable Iron Or Ductile Iron', cf8: 'Malleable Iron Or Ductile Iron', cf8m: 'Malleable Iron Or Ductile Iron' },
        { part: 'Name Plate', wcb: 'Stainless Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' },
        { part: 'Stem Nut', wcb: 'A 439 Austenitic Ductile Iron Gr. D-2c', cf8: 'A 439 Austenitic Ductile Iron Gr. D-2c', cf8m: 'A 439 Austenitic Ductile Iron Gr. D-2c' }
      ],
      dimensions: {
        'ANSI 150# Class': {
          headers: ['Size', 'F to F', 'OD', 'THK', 'RFD', 'PCD', 'ød', 'NOH'],
          rows: [
            ['2"', '178', '150', '17.5', '92', '121', '19.1', '4'],
            ['2 1/2"', '191', '180', '20.7', '105', '139.7', '19.05', '4'],
            ['3"', '203', '190', '22.3', '127', '152', '19.1', '4'],
            ['4"', '229', '230', '22.3', '157', '191', '19.1', '8'],
            ['6"', '267', '280', '25.4', '216', '241', '22.2', '8'],
            ['8"', '292', '345', '28.6', '270', '299', '22.2', '8'],
            ['10"', '330', '405', '30.2', '324', '362', '25.4', '12'],
            ['12"', '356', '485', '31.8', '381', '432', '25.4', '12'],
            ['14"', '381', '535', '33.4', '413', '476', '28.6', '12'],
            ['16"', '406', '595', '35', '470', '540', '28.6', '16'],
            ['18"', '432', '635', '38.1', '533', '578', '31.8', '16'],
            ['20"', '457', '700', '41.3', '584', '635', '31.8', '20'],
            ['24"', '508', '815', '46.1', '692', '749', '34.9', '20']
          ]
        },
        'ANSI 300# Class': {
          headers: ['Size', 'F to F', 'OD', 'THK', 'RFD', 'PCD', 'ød', 'NOH'],
          rows: [
            ['2"', '216', '165', '20.7', '92', '127', '19.1', '8'],
            ['2 1/2"', '241', '190', '23.9', '105', '149.2', '22.22', '8'],
            ['3"', '282', '210', '27', '127', '168', '22.2', '8'],
            ['4"', '305', '255', '30.2', '157', '200', '22.2', '8'],
            ['6"', '403', '320', '35', '216', '270', '22.2', '12'],
            ['8"', '419', '380', '39.7', '270', '330', '25.4', '12'],
            ['10"', '457', '445', '46.1', '324', '387', '28.6', '16'],
            ['12"', '501', '520', '49.3', '381', '451', '31.8', '16'],
            ['14"', '762', '585', '52.4', '413', '514', '31.8', '20'],
            ['16"', '838', '650', '55.6', '470', '572', '34.9', '20'],
            ['18"', '914', '710', '58.8', '533', '629', '34.9', '24'],
            ['20"', '990', '775', '62', '584', '686', '34.9', '24'],
            ['24"', '1143', '915', '68.3', '692', '813', '41.3', '24']
          ]
        }
      }
    },
    {
      id: 3,
      slug: 'globe-valves',
      name: 'Globe Valves',
      subtitle: 'Bolted Bonnet Cast Carbon, Stainless or Alloy Steel',
      category: 'cast',
      schematic: 'globe',
      image: 'assets/images/products/globe-valve-150.png',
      images: [
        { src: 'assets/images/products/globe-valve-150.png', label: '4" Class 150# WCB Globe Valve' }
      ],
      cadImages: [
        { src: 'assets/images/products/globe-valve-cad.png', label: 'Bolted Bonnet Globe Valve CAD Drawing' }
      ],
      sizeRange: '2" – 24" (DN 50 – DN 600)',
      pressureClasses: ['150#', '300#', '600#'],
      materials: ['WCB', 'CF8', 'CF8M'],
      endConnections: ['Flanged (RF)', 'RTJ', 'Butt Weld'],
      standardsBadge: 'BS 1873 • ASME B16.34',
      summary: 'Precision throttling and isolation Globe Valves with tapered hard-faced plug/disc, one-piece bolted bonnet, and burnished non-rotating acme stem up to 850°F (454°C).',
      features: [
        'Trims: 13% Cr Stem, 13Cr faced Plug and CoCr alloy faced Seat (API Trim 8) suitable up to 850°F (454°C)',
        'Body and Bonnet casting are precision machined; one-piece bonnet for better alignment and fewer parts',
        'Tapered Disc accurately mates hard-faced seat (13% Cr, CoCr alloy, SS 316 or Monel), ground and lapped with seat',
        'Flanges finish 125–250 AARH (Classes 150–300: 2mm raised face; Classes 600-up: 7mm raised face)',
        'Non-rotating stem with precision acme threads and burnished finish; double acme for faster operation',
        'RTJ available on client requirement; spiral wound body-bonnet joint; renewable Gr. D-2C stem nut'
      ],
      standards: [
        { item: 'Wall thickness and general design <= NPS 24', std: 'API 600, BS 1873' },
        { item: 'Wall thickness and general design > NPS 24', std: 'ASME B16.34' },
        { item: 'Pressure-temperature rating', std: 'ASME B16.34' },
        { item: 'Face-to-face dimensions (BW & Flanged)', std: 'ASME B16.10' },
        { item: 'Testing Standard', std: 'API 598' },
        { item: 'Flange design', std: 'ASME B16.5' },
        { item: 'Butt welding design', std: 'ASME B16.25' },
        { item: 'Materials', std: 'ASTM' }
      ],
      bom: [
        { part: 'Body', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Bonnet', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Stem', wcb: 'SS 410', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Plug', wcb: 'CA15 OR 13Cr Faced', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Seat', wcb: '13% Cr. OR STL.', cf8: 'CoCr Alloy Faced', cf8m: 'CoCr Alloy Faced' },
        { part: 'Packing Flanged', wcb: 'Carbon Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' },
        { part: 'Gland Bushing', wcb: 'Carbon Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' },
        { part: 'Packing Ring', wcb: 'Graphite', cf8: 'Graphite', cf8m: 'Graphite' },
        { part: 'Gland Stud', wcb: 'GR. B7', cf8: 'GR. B8', cf8m: 'B8M' },
        { part: 'Gland Nut', wcb: 'GR. 2H', cf8: 'GR. 8', cf8m: 'GR. 8M' },
        { part: 'Body/Bonnet Nut', wcb: 'GR. 2H', cf8: 'GR. 8', cf8m: 'GR. 8M' },
        { part: 'Body/Bonnet Stud', wcb: 'GR. B7', cf8: 'GR. B8', cf8m: 'B8M' },
        { part: 'Back Seat', wcb: 'SS 410', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Gasket', wcb: '150#: Corrugated Steel/Graphite | 300–1500#: Spiral Wound SS/Graphite', cf8: 'Spiral Wound SS/Graphite', cf8m: 'Spiral Wound SS/Graphite' },
        { part: 'Hinge Pin', wcb: 'AISI 410', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Yoke Bushing', wcb: 'Carbon Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' },
        { part: 'Stem Nut', wcb: 'A 439 Austenitic Ductile Iron Gr. D-2c', cf8: 'A 439 Austenitic Ductile Iron Gr. D-2c', cf8m: 'A 439 Austenitic Ductile Iron Gr. D-2c' },
        { part: 'Handwheel Nut', wcb: 'Malleable Iron Or Steel', cf8: 'Malleable Iron Or Steel', cf8m: 'Malleable Iron Or Steel' },
        { part: 'Handwheel', wcb: 'Malleable Iron Or Ductile Iron', cf8: 'Malleable Iron Or Ductile Iron', cf8m: 'Malleable Iron Or Ductile Iron' },
        { part: 'Name Plate', wcb: 'Stainless Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' }
      ],
      dimensions: {
        'ANSI 150# Class': {
          headers: ['Size', 'F to F', 'OD', 'THK', 'RFD', 'PCD', 'ød', 'NOH'],
          rows: [
            ['2"', '203', '150', '17.5', '92', '120.7', '19.05', '4'],
            ['2 1/2"', '216', '180', '20.7', '105', '139.7', '19.05', '4'],
            ['3"', '241', '190', '22.3', '127', '152.4', '19.05', '4'],
            ['4"', '292', '230', '22.3', '157', '190.5', '19.05', '8'],
            ['6"', '356', '280', '25.4', '216', '241.3', '22.23', '8'],
            ['8"', '495', '345', '28.6', '270', '298.5', '22.23', '8'],
            ['10"', '622', '405', '30.2', '324', '362', '25.4', '12'],
            ['12"', '699', '485', '31.8', '381', '431.8', '25.4', '12'],
            ['14"', '787', '535', '33.4', '413', '476.3', '28.58', '12'],
            ['16"', '914', '595', '35', '470', '539.8', '28.58', '16'],
            ['18"', '978', '635', '38.1', '533', '577.9', '31.75', '16'],
            ['20"', '978', '700', '41.3', '584', '635', '31.75', '20'],
            ['24"', '1295', '815', '46.1', '692', '749.3', '34.93', '20']
          ]
        },
        'ANSI 300# Class': {
          headers: ['Size', 'F to F', 'OD', 'THK', 'RFD', 'PCD', 'ød', 'NOH'],
          rows: [
            ['2"', '266.7', '165', '20.7', '92', '127', '19.05', '8'],
            ['2 1/2"', '292.1', '190', '23.9', '105', '149.2', '22.22', '8'],
            ['3"', '317.5', '210', '27', '127', '168.3', '22.22', '8'],
            ['4"', '355.6', '255', '30.2', '157', '200', '22.22', '8'],
            ['6"', '444.5', '320', '35', '216', '269.9', '22.22', '12'],
            ['8"', '558.8', '380', '39.7', '270', '330.2', '25.4', '12'],
            ['10"', '622.3', '445', '46.1', '324', '387.4', '28.57', '16'],
            ['12"', '711.2', '520', '49.3', '381', '450.8', '31.75', '16'],
            ['14"', '-', '585', '52.4', '413', '514.4', '31.75', '20'],
            ['16"', '-', '650', '55.6', '470', '571.5', '34.93', '20'],
            ['18"', '-', '710', '58.8', '533', '628.6', '34.93', '24'],
            ['20"', '-', '775', '62', '584', '685.8', '34.93', '24'],
            ['24"', '-', '915', '68.3', '692', '812.8', '41.28', '24']
          ]
        }
      }
    },
    {
      id: 4,
      slug: 'swing-check-valves',
      name: 'Swing Check Valves',
      subtitle: 'Bolted Cover Non-Return Valves (Cast Carbon, SS or Alloy Steel)',
      category: 'check',
      schematic: 'swing-check',
      image: 'assets/images/products/swing-check-300.png',
      images: [
        { src: 'assets/images/products/swing-check-300.png', label: '4" Class 300# WCB Swing Check' }
      ],
      cadImages: [
        { src: 'assets/images/products/swing-check-cad.png', label: 'Swing Check Valve CAD Drawing' }
      ],
      sizeRange: '2" – 24" (DN 50 – DN 600)',
      pressureClasses: ['150#', '300#', '600#'],
      materials: ['WCB', 'CF8', 'CF8M'],
      endConnections: ['Flanged (RF)', 'RTJ', 'Butt Weld'],
      standardsBadge: 'API 600 • BS 1868 • API 598',
      summary: 'Full-flow Swing Check Non-Return Valves with top-entry bolted cover, one-piece shock-resistant disc assembly, and ground/lapped CoCr alloy seats.',
      features: [
        'Trims: 13% Cr Hinge Pin, 13Cr faced Disc and CoCr alloy faced Seat (API Trim 8) suitable up to 850°F (454°C)',
        'Body and Cover casting are precision machined',
        'Disc Assembly: Non-rotating disc fastened securely to disc hanger with lock nut & cotter pin; all parts accessible from top for easy servicing',
        'Flanges finish 125–250 AARH (Classes 150–300: 2mm raised face; Classes 600-up: 7mm raised face)',
        'One-piece disc construction to withstand severe shock of check valve service; hard-faced with 13% Cr, CoCr alloy, SS 316 or Monel',
        'RTJ available on client requirement; spiral wound body-bonnet joint'
      ],
      standards: [
        { item: 'Wall thickness and general design <= NPS 24', std: 'API 600, BS 1873' },
        { item: 'Wall thickness and general design > NPS 24', std: 'ASME B16.34' },
        { item: 'Pressure-temperature rating', std: 'ASME B16.34' },
        { item: 'Face-to-face dimensions (BW & Flanged)', std: 'ASME B16.10' },
        { item: 'Testing Standard', std: 'API 598' },
        { item: 'Flange design', std: 'ASME B16.5' },
        { item: 'Butt welding design', std: 'ASME B16.25' },
        { item: 'Materials', std: 'ASTM' }
      ],
      bom: [
        { part: 'Body', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Cover', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Hinge Pin', wcb: 'SS 410', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Disc', wcb: 'CA15 OR 13Cr Faced WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Seat', wcb: '13% Cr. OR STL. Faced', cf8: 'CoCr Alloy Faced CF8', cf8m: 'CoCr Alloy Faced CF8M' },
        { part: 'Gasket', wcb: '150#: Corrugated Steel/Graphite | 300–1500#: Spiral Wound SS/Graphite', cf8: 'Spiral Wound SS/Graphite', cf8m: 'Spiral Wound SS/Graphite' },
        { part: 'Body/Cover Nut', wcb: 'GR. 2H', cf8: 'GR. 8', cf8m: 'GR. 8M' },
        { part: 'Body/Cover Stud', wcb: 'GR. B7', cf8: 'GR. B8', cf8m: 'B8M' },
        { part: 'Name Plate', wcb: 'Stainless Steel', cf8: 'Stainless Steel', cf8m: 'Stainless Steel' }
      ],
      dimensions: {
        'ANSI 150# Class': {
          headers: ['Size', 'F to F', 'OD', 'THK', 'RFD', 'PCD', 'ød', 'NOH'],
          rows: [
            ['2"', '203', '150', '17.5', '92', '120.7', '19.05', '4'],
            ['2 1/2"', '216', '180', '20.7', '105', '139.7', '19.05', '4'],
            ['3"', '241', '190', '22.3', '127', '152.4', '19.05', '4'],
            ['4"', '292', '230', '22.3', '157', '190.5', '19.05', '8'],
            ['6"', '356', '280', '25.4', '216', '241.3', '22.23', '8'],
            ['8"', '495', '345', '28.6', '270', '298.5', '22.23', '8'],
            ['10"', '622', '405', '30.2', '324', '362', '25.4', '12'],
            ['12"', '699', '485', '31.8', '381', '431.8', '25.4', '12'],
            ['14"', '787', '535', '33.4', '413', '476.3', '28.58', '12'],
            ['16"', '914', '595', '35', '470', '539.8', '28.58', '16'],
            ['18"', '978', '635', '38.1', '533', '577.9', '31.75', '16'],
            ['20"', '978', '700', '41.3', '584', '635', '31.75', '20'],
            ['24"', '1295', '815', '46.1', '692', '749.3', '34.93', '20']
          ]
        },
        'ANSI 300# Class': {
          headers: ['Size', 'F to F', 'OD', 'THK', 'RFD', 'PCD', 'ød', 'NOH'],
          rows: [
            ['2"', '266.7', '165', '20.7', '92', '127', '19.05', '8'],
            ['2 1/2"', '292.1', '190', '23.9', '105', '149.2', '22.22', '8'],
            ['3"', '317.5', '210', '27', '127', '168.3', '22.22', '8'],
            ['4"', '355.6', '255', '30.2', '157', '200', '22.22', '8'],
            ['6"', '444.5', '320', '35', '216', '269.9', '22.22', '12'],
            ['8"', '533.4', '380', '39.7', '270', '330.2', '25.4', '12'],
            ['10"', '622.3', '445', '46.1', '324', '387.4', '28.57', '16'],
            ['12"', '711.2', '520', '49.3', '381', '450.8', '31.75', '16'],
            ['14"', '838.2', '585', '52.4', '413', '514.4', '31.75', '20'],
            ['16"', '863.6', '650', '55.6', '470', '571.5', '34.93', '20'],
            ['18"', '977.9', '710', '58.8', '533', '628.6', '34.93', '24'],
            ['20"', '1016', '775', '62', '584', '685.8', '34.93', '24'],
            ['24"', '1346.2', '915', '68.3', '692', '812.8', '41.28', '24']
          ]
        }
      }
    },
    {
      id: 5,
      slug: 'dual-plate-check-valves',
      name: 'Dual Plate Check Valves',
      subtitle: 'Retainerless Wafer Non-Return Valves (Cast Carbon, SS or Alloy)',
      category: 'check',
      schematic: 'dual-plate',
      image: 'assets/images/products/dual-plate-check.png',
      images: [
        { src: 'assets/images/products/dual-plate-check.png', label: 'DN150 CF8 Retainerless Dual Plate' }
      ],
      cadImages: [
        { src: 'assets/images/products/dual-plate-check-cad.png', label: 'Dual Plate Check Wafer CAD Drawing' }
      ],
      sizeRange: '2" – 24" (DN 50 – DN 600)',
      pressureClasses: ['150#', '300#', '600#'],
      materials: ['WCB', 'CF8', 'CF8M'],
      endConnections: ['Wafer (ASME B16.5)'],
      standardsBadge: 'API 594 • API 609 Fire Safe',
      summary: 'Compact, spring-assisted Retainerless Dual Plate Check Valves offering fast non-slam closure, minimal pressure drop, and compliance with API 594 face-to-face dimensions.',
      features: [
        'Retainerless body design is supplied as standard (zero external body penetrations)',
        'API 594 Face-to-Face dimensions for compact wafer installation',
        'To suit ANSI B16.5 flanges, NPS 2–24 (DN 50–600)',
        'Spring-assisted dual closure plates prevent water hammer and reverse flow slam',
        'Available with PTFE or Metal-to-Metal seating and Fire Safe API 609 compliance'
      ],
      standards: [
        { item: 'Design Standard', std: 'API 594' },
        { item: 'Wall thickness & general design', std: 'ASME B16.34' },
        { item: 'Pressure-temperature rating', std: 'ASME B16.34' },
        { item: 'Testing Standard', std: 'API 598' },
        { item: 'Fire Safe Design', std: 'API 609' },
        { item: 'Flange design', std: 'ASME B16.5' },
        { item: 'Materials', std: 'ASTM' }
      ],
      bom: [
        { part: 'Body', wcb: 'WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Closure Plate', wcb: 'WCB / SS 304 / SS 316', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Seat Ring', wcb: 'PTFE / Metal To Metal', cf8: 'PTFE / Metal To Metal', cf8m: 'PTFE / Metal To Metal' },
        { part: 'Spring', wcb: 'SS 202 / SS 304 / SS 316', cf8: 'SS 304 / SS 316', cf8m: 'SS 316' },
        { part: 'Hinge Pin', wcb: 'AISI 410 / SS 304 / SS 316', cf8: 'SS 304 / SS 316', cf8m: 'SS 316' }
      ],
      dimensions: {
        'ASME Class 150#': {
          headers: ['DN (mm)', 'L', 'ø C', 'ø D'],
          rows: [
            ['50', '60', '60', '101'],
            ['65', '67', '73', '120'],
            ['80', '73', '89', '133'],
            ['100', '73', '114', '171'],
            ['125', '86', '141', '193'],
            ['150', '98', '168', '218'],
            ['200', '127', '219', '276'],
            ['250', '146', '273', '336'],
            ['300', '181', '324', '406'],
            ['350', '184', '356', '447'],
            ['400', '191', '406', '511'],
            ['450', '203', '457', '546'],
            ['500', '219', '508', '603'],
            ['600', '222', '610', '714']
          ]
        },
        'ASME Class 300#': {
          headers: ['DN (mm)', 'L', 'ø C', 'ø D'],
          rows: [
            ['50', '60', '60', '107'],
            ['65', '67', '73', '127'],
            ['80', '73', '89', '145'],
            ['100', '73', '114', '177'],
            ['125', '86', '141', '212'],
            ['150', '98', '168', '247'],
            ['200', '127', '219', '304'],
            ['250', '146', '273', '358'],
            ['300', '181', '324', '419'],
            ['350', '222', '356', '482'],
            ['400', '232', '406', '536'],
            ['450', '264', '457', '593'],
            ['500', '292', '508', '650'],
            ['600', '318', '610', '771']
          ]
        },
        'ASME Class 600#': {
          headers: ['DN (mm)', 'L', 'ø C', 'ø D'],
          rows: [
            ['50', '60', '60', '107'],
            ['65', '67', '73', '127'],
            ['80', '73', '89', '145'],
            ['100', '79', '114', '190'],
            ['125', '105', '141', '238'],
            ['150', '137', '168', '263'],
            ['200', '165', '219', '317'],
            ['250', '213', '273', '396'],
            ['300', '229', '324', '453'],
            ['350', '273', '356', '488'],
            ['400', '305', '406', '562'],
            ['450', '362', '457', '609'],
            ['500', '368', '508', '679'],
            ['600', '-', '-', '-']
          ]
        }
      }
    },
    {
      id: 6,
      slug: 'single-plate-check-valves',
      name: 'Single Plate Check Valves',
      subtitle: 'Ultra-Slim Wafer Swing Non-Return Valves (DN 32 – DN 600)',
      category: 'check',
      schematic: 'single-plate',
      image: 'assets/images/products/single-plate-check.png',
      images: [
        { src: 'assets/images/products/single-plate-check.png', label: 'DN200 CF8 Single Plate Wafer Check' }
      ],
      cadImages: [
        { src: 'assets/images/products/single-plate-check-cad.png', label: 'Single Plate Check CAD & Parts Drawing' }
      ],
      sizeRange: 'DN 32 – DN 600',
      pressureClasses: ['PN 10', 'PN 16'],
      materials: ['SS 304', 'SS 316'],
      endConnections: ['Wafer (EN 1092-1)'],
      standardsBadge: 'EN 1074-3 • EN 558-1 • EN 12266-1',
      summary: 'Lightweight, space-saving Stainless Steel Single Plate Wafer Check Valves with lifting eye-bolt, large opening angle, and EPDM O-ring face seals.',
      features: [
        'Single plate check valve DN32–600 with working pressure PN10/16',
        'Operating temperature: -10°C to +80°C; suitable for water, sewage and neutral liquids',
        'Available with or without spring-assisted closing design',
        'Large angle of opening ensures low head loss and easy maintenance / long service life'
      ],
      standards: [
        { item: 'Design', std: 'EN1074-3' },
        { item: 'Flange', std: 'EN1092-1' },
        { item: 'Face to face', std: 'EN558-1' },
        { item: 'Test', std: 'EN12266-1' }
      ],
      bom: [
        { part: '1. Body', wcb: 'SS304 (ASTM A276)', cf8: 'SS304 (ASTM A276)', cf8m: 'SS316 (ASTM A276)' },
        { part: '2. O Ring', wcb: 'EPDM (EN681)', cf8: 'EPDM (EN681)', cf8m: 'EPDM (EN681)' },
        { part: '3. Disc', wcb: 'SS316 (ASTM A276)', cf8: 'SS316 (ASTM A276)', cf8m: 'SS316 (ASTM A276)' },
        { part: '4. O Ring', wcb: 'EPDM (EN681)', cf8: 'EPDM (EN681)', cf8m: 'EPDM (EN681)' },
        { part: '5. Eye Bolt', wcb: 'SS304 (ASTM A276)', cf8: 'SS304 (ASTM A276)', cf8m: 'SS304 (ASTM A276)' },
        { part: '6. Gasket', wcb: 'SS304 (ASTM A276)', cf8: 'SS304 (ASTM A276)', cf8m: 'SS304 (ASTM A276)' },
        { part: '7. Screw', wcb: 'SS304 (ASTM A276)', cf8: 'SS304 (ASTM A276)', cf8m: 'SS304 (ASTM A276)' }
      ],
      dimensions: {
        'PN 10 / PN 16 Wafer': {
          headers: ['DN (mm)', 'A', 'B', 'C', 'D', 'E', 'F', 'G'],
          rows: [
            ['32', '85', '15', '18', '57', '20.5', '26', '2'],
            ['40', '95', '16', '22', '69.4', '26', '28.5', '1.5'],
            ['50', '109', '14', '32', '82.8', '38', '28.8', '3.2'],
            ['65', '129', '14', '40', '106', '46', '31', '3.5'],
            ['80', '144', '14', '54', '116', '56', '32.5', '3.5'],
            ['100', '164', '18', '70', '143', '75', '31', '6'],
            ['125', '195', '18', '92', '170', '96', '35.3', '7.5'],
            ['150', '220', '20', '112', '194', '113', '35.5', '8'],
            ['200', '275', '22', '154', '252', '151', '38.5', '11'],
            ['250', '330', '26', '192', '308', '195', '41', '13'],
            ['300', '380', '32', '227', '359', '229', '41', '20'],
            ['350', '440', '38', '266', '411', '254', '55', '16'],
            ['400', '491', '44', '310', '462', '291', '55.5', '19'],
            ['450', '541', '52', '350', '515', '325', '61', '19'],
            ['500', '596', '58', '400', '545', '545', '58', '545'],
            ['600', '698', '62', '486', '655', '446', '60', '28']
          ]
        }
      }
    },
    {
      id: 7,
      slug: 'butterfly-valves',
      name: 'Butterfly Valves',
      subtitle: 'High Performance Cast Carbon, Stainless or Alloy Steel',
      category: 'cast',
      schematic: 'butterfly',
      image: 'assets/images/products/butterfly-pneumatic.png',
      images: [
        { src: 'assets/images/products/butterfly-pneumatic.png', label: 'Pneumatic Actuated Wafer Butterfly' },
        { src: 'assets/images/products/butterfly-gear.png', label: 'Gear Operated Butterfly Valve' },
        { src: 'assets/images/products/butterfly-lever.png', label: 'MESCO Notch Lever Butterfly' },
        { src: 'assets/images/products/butterfly-wafer-lever.png', label: 'Flanged / Wafer Lever Series' },
        { src: 'assets/images/products/butterfly-wafer-gear.png', label: 'Gear Box PN10 / PN16 Series' }
      ],
      cadImages: [
        { src: 'assets/images/products/butterfly-cad-lever.png', label: 'Lever Operated Butterfly CAD Drawing' },
        { src: 'assets/images/products/butterfly-cad-gear.png', label: 'Gear Operated Butterfly CAD Drawing' }
      ],
      sizeRange: '1 1/2" – 28" (DN 40 – DN 700)',
      pressureClasses: ['PN 10', 'PN 16', 'PN 25', '150#'],
      materials: ['CI', 'WCB', 'CF8', 'CF8M'],
      endConnections: ['Wafer', 'Lugged', 'Double Flanged'],
      standardsBadge: 'API 609 • BS 5155 • ISO 5211',
      summary: 'Bi-directional 100% tight shutoff Butterfly Valves featuring universal multi-standard flange mounting, replaceable molded rubber/PTFE seats, and ISO 5211 actuator top pads.',
      features: [
        'Slim Seal, Wafer Type, Double Flanged Type, Double Eccentric & Triple Eccentric configurations',
        '100% tight shut off in both flow directions with replaceable / molded rubber seat in various materials',
        'Fully universal body design suitable for mounting between ANSI, BS, DIN, IS, JIS flanges',
        'Notch disc & band lever ensures locking in 8 intermediate positions in addition to close and open',
        'Face-to-face wafer short dimensions conform to BS 5155 / API 609 / IS 13095 / AWWA C 504',
        'Available in Lever Operated, Gear Operated, Pneumatic and Electrical Actuator operated'
      ],
      standards: [
        { item: 'Design Standard', std: 'API 6D / BS 5351 / API 609 / BS 5155' },
        { item: 'Fire Safe Standard', std: 'API 607 / API 6FA' },
        { item: 'Pressure-temperature', std: 'ASME B16.34' },
        { item: 'Face-to-face dimensions', std: 'ASME B16.10 / BS 5155 / AWWA C504' },
        { item: 'Testing Standard', std: 'API 598 / BS 6755' },
        { item: 'Flange design', std: 'ASME B16.5 / ISO 5211' },
        { item: 'Materials', std: 'ASTM' }
      ],
      bom: [
        { part: 'Body', wcb: 'CI / WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: 'Disc', wcb: 'CI / WCB / CF8 / CF8M', cf8: 'CF8 / CF8M', cf8m: 'CF8M' },
        { part: 'Stem', wcb: 'SS 410 / 17-4 PH / SS 304 / SS 316', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Lining', wcb: 'EPDM / NITRILE / VITON / PTFE / PFA', cf8: 'EPDM / NITRILE / VITON / PTFE / PFA', cf8m: 'EPDM / NITRILE / VITON / PTFE / PFA' },
        { part: 'Stem Packing', wcb: 'NBR / VITON / PTFE', cf8: 'NBR / VITON / PTFE', cf8m: 'NBR / VITON / PTFE' },
        { part: 'Lever', wcb: 'IC CASTED, IN ALL MOC', cf8: 'IC CASTED, IN ALL MOC', cf8m: 'IC CASTED, IN ALL MOC' },
        { part: 'Stud - Nut', wcb: 'GR. B7 / 2H', cf8: 'GR. 8', cf8m: 'GR. 8M' },
        { part: 'Name Plate', wcb: 'Stainless Steel / Aluminium', cf8: 'Stainless Steel / Aluminium', cf8m: 'Stainless Steel / Aluminium' }
      ],
      dimensions: {
        'Lever / Standard PN 10 / PN 16': {
          headers: ['DN', 'A', 'B', 'C', 'D', 'E', 'F', 'G'],
          rows: [
            ['50', '43', '104', '61', '28', '65', '185', '15'],
            ['65', '46', '111', '68', '48', '65', '185', '15'],
            ['80', '46', '124', '75', '67', '65', '230', '15'],
            ['100', '52', '140', '89', '88', '65', '230', '15'],
            ['125', '56', '158', '105', '114', '65', '230', '15'],
            ['150', '56', '180', '120', '142', '65', '265', '15'],
            ['200', '60', '230', '156', '194', '75', '325', '15'],
            ['250', '68', '566', '196', '243', '75', '385', '18'],
            ['300', '78', '300', '230', '292', '75', '385', '18']
          ]
        },
        'Gear Operated PN 10 / PN 16': {
          headers: ['DN', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'FLANGE STD. ISO 5211'],
          rows: [
            ['100', '52', '157', '100', '88', '180', '200', '15', 'F07'],
            ['125', '56', '164', '115', '114', '180', '200', '15', 'F07'],
            ['150', '56', '181', '133', '142', '240', '250', '15', 'F07'],
            ['200', '60', '230', '165', '194', '285', '350', '15', 'F10'],
            ['250', '68', '266', '196', '243', '285', '350', '18', 'F10'],
            ['300', '78', '300', '230', '292', '285', '350', '18', 'F10'],
            ['350', '92', '320', '272', '330', '300', '350', '22', 'F12'],
            ['400', '102', '385', '302', '375', '305', '350', '22', 'F14'],
            ['450', '114', '405', '325', '425', '305', '450', '24', 'F14'],
            ['500', '127', '465', '405', '470', '350', '500', '26', 'F16'],
            ['600', '154', '540', '460', '570', '370', '600', '26', 'F16']
          ]
        }
      }
    },
    {
      id: 8,
      slug: 'knife-edge-gate-valves',
      name: 'Knife Edge Gate Valves ("MESCO")',
      subtitle: 'Unidirectional & Bidirectional Slurry Isolation Valves',
      category: 'slurry',
      schematic: 'knife',
      image: 'assets/images/products/knife-gate-group.png',
      images: [
        { src: 'assets/images/products/knife-gate-group.png', label: 'Handwheel & Lugged Knife Gate Series' },
        { src: 'assets/images/products/knife-gate-pneumatic.png', label: 'Pneumatic Cylinder Knife Gate' }
      ],
      cadImages: [],
      sizeRange: '50mm – 600mm (2" – 24")',
      pressureClasses: ['PN 10'],
      materials: ['WCB', 'CF8', 'CF8M', 'CI'],
      endConnections: ['Wafer Flangeless', 'Uni-Lugged', 'Flanged', 'Two Lug'],
      standardsBadge: 'MESCO • Abrasive Slurry Duty',
      summary: 'Precision-buffed stainless steel MESCO Knife Edge Gate Valves engineered to shear through thick slurries, powders, and fibrous media in Mining, Power, Steel, Chemical, and Paper plants.',
      features: [
        'MESCO non-sliding internal motion avoids sliding contact between Body & Gate, reducing wear and allowing media flushing',
        'Beveled knife-edge gate cuts cleanly through flowing media and settled solids for tight shutoff',
        'Precision-buffed SS 304/316 knife gate plate on both sides enhances packing life even on heavy/high-viscous fluid',
        'Excellent hopper isolation valve capable of dislodging solid material in the seating area',
        'Drilling options include ANSI, DIN, BS, JIS and AS standards; others on request',
        'Operation: Manual Handwheel, Cylinder Operated, Electrical Actuator, Pneumatic Actuator with Manual Override'
      ],
      standards: [
        { item: 'Edge Gate Valve Types', std: 'Uni-directional / Bi-directional Knife Edge Gate' },
        { item: 'Port Type', std: 'Round Port, Lugged Type' },
        { item: 'Valve End Connection', std: 'Flanged End / Uni Lugged, Wafer, Two Lug, Wafer Flangeless' },
        { item: 'Sizes & Rating', std: '50mm to 600mm • Pressure Rating Up to PN 10 Class' },
        { item: 'Drilling Standards', std: 'ANSI, DIN, BS, JIS and AS standard' }
      ],
      bom: [
        { part: '1. Body', wcb: 'WCB / CF8 / CF8M / Cast Iron / S.G. Iron', cf8: 'CF8', cf8m: 'CF8M' },
        { part: '2. Yoke', wcb: 'WCB / CF8 / CF8M', cf8: 'CF8', cf8m: 'CF8M' },
        { part: '3. Yoke Bush / Sleeve', wcb: 'C.S.', cf8: 'C.S.', cf8m: 'C.S.' },
        { part: '4. Disc / Gate', wcb: 'S.S. 304 / 316', cf8: 'S.S. 304', cf8m: 'S.S. 316 / 316L' },
        { part: '5. Gland', wcb: 'WCB / CF8 / CF8M', cf8: 'CF8', cf8m: 'CF8M' },
        { part: '6. Gland Stud & Nut', wcb: 'ASTM A193 B7 / A194 2H', cf8: 'ASTM A193 B7 / A194 2H', cf8m: 'ASTM A193 B7 / A194 2H' },
        { part: '7. Gland Packing', wcb: 'Graphite / PTFE', cf8: 'Graphite / PTFE', cf8m: 'Graphite / PTFE' },
        { part: '8. Seat', wcb: 'Soft / Metal', cf8: 'Soft / Metal', cf8m: 'Soft / Metal' },
        { part: '9. Seat Ring', wcb: 'CF8 / CF8M', cf8: 'CF8', cf8m: 'CF8M' },
        { part: '10. Stem / Spindle', wcb: 'S.S. 304 / 316', cf8: 'S.S. 304', cf8m: 'S.S. 316' },
        { part: '11. Spindle Pin / Stud & Nut', wcb: 'S.S. 304 / 316', cf8: 'S.S. 304', cf8m: 'S.S. 316' },
        { part: '12. Wheel / Nut (C.S.)', wcb: 'C.S.', cf8: 'C.S.', cf8m: 'C.S.' },
        { part: '13. Wheel / Nut (C.I.)', wcb: 'C.I.', cf8: 'C.I.', cf8m: 'C.I.' }
      ],
      dimensions: {
        'Technical Spec Matrix (50mm – 600mm)': {
          headers: ['Size (DN)', 'Port Type', 'Rating', 'End Connection', 'Drilling Options', 'Operation'],
          rows: [
            ['50 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Manual / Pneumatic / Electric'],
            ['80 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Manual / Pneumatic / Electric'],
            ['100 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Manual / Pneumatic / Electric'],
            ['150 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Manual / Pneumatic / Electric'],
            ['200 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Manual / Pneumatic / Electric'],
            ['250 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Manual / Cylinder / Electric'],
            ['300 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Manual / Cylinder / Electric'],
            ['400 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Cylinder / Electric w/ Override'],
            ['500 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Cylinder / Electric w/ Override'],
            ['600 mm', 'Round Port / Lugged', 'Up to PN 10', 'Flanged / Uni-Lugged / Wafer / Two Lug', 'ANSI, DIN, BS, JIS, AS', 'Cylinder / Electric w/ Override']
          ]
        }
      }
    },
    {
      id: 9,
      slug: 'pulp-valves',
      name: 'Pulp Valves (Plate Valves)',
      subtitle: 'MESCO Straight-Passage Valves for Viscous & Fibrous Media',
      category: 'slurry',
      schematic: 'pulp',
      image: 'assets/images/products/pulp-valve.png',
      images: [
        { src: 'assets/images/products/pulp-valve.png', label: 'Handwheel Pulp Plate Valve' }
      ],
      cadImages: [],
      sizeRange: 'DN 50 – DN 400',
      pressureClasses: ['PN 10', 'Table D', 'Table E'],
      materials: ['CI', 'WCB', 'CF8', 'CF8M'],
      endConnections: ['Flanged (Table D / Table E)'],
      standardsBadge: 'MESCO • Pulp, Sugar & Cement Service',
      summary: 'Recess-free straight-passage Pulp Plate Valves designed to eliminate fluid accumulation and maintain unaltered flow velocity for molasses, paper pulp stock, cement hoppers, and coal ash.',
      features: [
        'Recess-free straight passage orifice offers minimum body contact of line fluid, avoiding viscous fluid accumulation and ensuring unaltered velocity',
        'Widely used in Sugar industries (molasses), Paper industries (pulp & fibrous stock), and Cement hopper isolation',
        'Ideal for corrosive chemical slurries, dry solid powder handling, minerals, metals, and coal ash',
        'Standard Flange Connection: Table "E" & Table "D"',
        'Operation: Handwheel, Pneumatic, Hydraulic, Chainwheel, Electric Motor, Bevel Gear, or Lever'
      ],
      standards: [
        { item: 'Size Range', std: 'DN 50 to DN 400' },
        { item: 'Standard Flange Connection', std: 'Table "E", Table "D"' },
        { item: 'Media Service', std: 'Slurry, Sludge, Molasses, Pulp Stock, Dry Powder' },
        { item: 'Seat Design', std: 'Metal To Metal Precision Seat' }
      ],
      bom: [
        { part: '1. Body', wcb: 'C.I., WCB', cf8: 'CF8', cf8m: 'CF8M' },
        { part: '2. Gate', wcb: 'AISI 304 / AISI 316', cf8: 'AISI 304', cf8m: 'AISI 316' },
        { part: '3. Seat', wcb: 'Metal To Metal', cf8: 'Metal To Metal', cf8m: 'Metal To Metal' },
        { part: '4. Packing', wcb: 'PTFE Impreg. Synth. Fibre', cf8: 'PTFE Impreg. Synth. Fibre', cf8m: 'PTFE Impreg. Synth. Fibre' },
        { part: '5. Gland Follower', wcb: 'Ductile Iron', cf8: 'Ductile Iron', cf8m: 'Ductile Iron' },
        { part: '6. Stem', wcb: 'AISI 304', cf8: 'AISI 304', cf8m: 'AISI 304' },
        { part: '7. Stem Nut', wcb: 'Gun Metal', cf8: 'Gun Metal', cf8m: 'Gun Metal' },
        { part: '8. Yoke', wcb: 'Carbon Steel', cf8: 'Carbon Steel', cf8m: 'Carbon Steel' },
        { part: '9. Seat Ring', wcb: 'AISI 304 / AISI 316', cf8: 'AISI 304', cf8m: 'AISI 316' },
        { part: '10. Handwheel', wcb: '<=310: Ductile Iron / >410: Gjl 250 (Gg25)', cf8: '<=310: Ductile Iron / >410: Gjl 250 (Gg25)', cf8m: '<=310: Ductile Iron / >410: Gjl 250 (Gg25)' },
        { part: '11. Fasteners', wcb: 'Zinc Plated Carbon Steel', cf8: 'Zinc Plated Carbon Steel', cf8m: 'Zinc Plated Carbon Steel' }
      ],
      dimensions: {
        'Table D / Table E Flanged': {
          headers: ['Size (DN)', 'Flange Connection', 'Seat Design', 'Operation Available'],
          rows: [
            ['DN 50', 'Table "D" / "E"', 'Metal To Metal', 'Handwheel / Lever / Pneumatic'],
            ['DN 80', 'Table "D" / "E"', 'Metal To Metal', 'Handwheel / Lever / Pneumatic'],
            ['DN 100', 'Table "D" / "E"', 'Metal To Metal', 'Handwheel / Pneumatic / Electric'],
            ['DN 150', 'Table "D" / "E"', 'Metal To Metal', 'Handwheel / Pneumatic / Electric'],
            ['DN 200', 'Table "D" / "E"', 'Metal To Metal', 'Handwheel / Bevel Gear / Pneumatic'],
            ['DN 250', 'Table "D" / "E"', 'Metal To Metal', 'Bevel Gear / Pneumatic / Hydraulic'],
            ['DN 300', 'Table "D" / "E"', 'Metal To Metal', 'Bevel Gear / Chainwheel / Electric'],
            ['DN 400', 'Table "D" / "E"', 'Metal To Metal', 'Bevel Gear / Electric Motor']
          ]
        }
      }
    },
    {
      id: 10,
      slug: 'forged-gate-valves',
      name: 'Forged Gate Valves',
      subtitle: 'High-Pressure Class 800#–2500# & Flanged End Class 150#–600#',
      category: 'forged',
      schematic: 'forged',
      image: 'assets/images/products/forged-gate-sw.png',
      images: [
        { src: 'assets/images/products/forged-gate-sw.png', label: 'Class 800# SW / Screwed Gate Valve' },
        { src: 'assets/images/products/forged-gate-flanged.png', label: 'Flanged End Forged Gate Valve' }
      ],
      cadImages: [
        { src: 'assets/images/products/forged-gate-cad-sw.png', label: 'Class 800–2500 SW/NPT CAD Drawing' },
        { src: 'assets/images/products/forged-gate-cad-flanged.png', label: 'Flanged End Forged Gate CAD Drawing' }
      ],
      sizeRange: '15mm – 50mm (1/2" – 2")',
      pressureClasses: ['150#', '300#', '600#', '800#', '1500#', '2500#'],
      materials: ['Forged Steel', 'Exotic Alloys'],
      endConnections: ['Socket Weld', 'Screwed (NPT)', 'Butt Weld', 'Flanged'],
      standardsBadge: 'API 602 • ASME B16.34',
      summary: 'Compact high-integrity Forged Steel Gate Valves in Bolted Bonnet or Welded Bonnet construction for extreme pressure and temperature utility lines up to Class 2500#.',
      features: [
        'Design & Manufacture confirm strictly to API 602',
        'Structure Features: Bolted Bonnet / Welded Bonnet',
        'End Connections: Socket Weld (ASME B16.11), Screwed End (ASME B1.20.1), Butt-Weld (ASME B16.25), Flange End (ASME B16.5)',
        'Material Grades: Carbon Steel (A105, LF2), Alloy Steel (F5, F9, F11, F22, F91), SS (F304L, F316L), Duplex (F51, F53, F55), Special Grades (Inconel 625, Monel K400, Alloy 20)'
      ],
      standards: [
        { item: 'Design & Manufacture', std: 'API 602' },
        { item: 'Socket Weld / Screwed End', std: 'ASME B16.11 / ASME B1.20.1' },
        { item: 'Butt-Weld / Flange End', std: 'ASME B16.25 / ASME B16.5' },
        { item: 'Face to Face Standard', std: 'ASME B16.10 / Mfg.' },
        { item: 'Testing Standard', std: 'API 598' },
        { item: 'Pressure & Temp Rating', std: 'ASME B16.34' }
      ],
      bom: [
        { part: 'Body & Bonnet (Bolted / Welded)', wcb: 'ASTM A105 / LF2', cf8: 'ASTM A182 F304L', cf8m: 'ASTM A182 F316L / F51 / F53 / F55 / Inconel 625' },
        { part: 'Alloy Steel Option', wcb: 'ASTM A182 F5 / F9 / F11 / F22 / F91', cf8: 'F304L', cf8m: 'Monel K400 / Alloy 20' },
        { part: 'Wedge & Stem', wcb: '13% Cr (AISI 410)', cf8: 'SS 304 / 304L', cf8m: 'SS 316 / 316L / Stellite Faced' },
        { part: 'Seat Ring', wcb: 'AISI 410 Hard Faced', cf8: 'SS 304 + Stellite', cf8m: 'SS 316 + Stellite' },
        { part: 'Gasket', wcb: 'Spiral Wound SS + Graphite', cf8: 'Spiral Wound SS 304 + Graphite', cf8m: 'Spiral Wound SS 316 + Graphite' }
      ],
      dimensions: {
        'Class 800# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'H(C)', 'ØWH', 'WT (Kg)'],
          rows: [
            ['15 mm', '87', '9.5', '152', '130', '86', '1.6'],
            ['20 mm', '92', '13', '158', '133', '86', '1.9'],
            ['25 mm', '106', '18', '189', '155', '116', '3.1'],
            ['32 mm', '127', '24', '239', '200', '150', '6.3'],
            ['40 mm', '127', '29', '239', '200', '150', '6.4'],
            ['50 mm', '142', '37', '288', '235', '150', '9.8']
          ]
        },
        'Class 1500# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'H(C)', 'ØWH', 'WT (Kg)'],
          rows: [
            ['15 mm', '92', '13', '158', '133', '86', '2.2'],
            ['20 mm', '106', '18', '189', '155', '116', '3.6'],
            ['25 mm', '127', '24', '239', '200', '150', '7.3'],
            ['32 mm', '127', '29', '239', '200', '150', '7'],
            ['40 mm', '142', '37', '288', '235', '150', '11.3']
          ]
        },
        'Class 2500# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'H(C)', 'ØWH', 'WT (Kg)'],
          rows: [
            ['15 mm', '106', '18', '189', '155', '116', '4.1'],
            ['20 mm', '127', '24', '239', '200', '150', '8.4'],
            ['25 mm', '142', '37', '288', '235', '150', '13']
          ]
        },
        'Flanged Class 150#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '108', '90', '9.6', '2.6'],
            ['20 mm', '117', '100', '11', '3.5'],
            ['25 mm', '127', '110', '13', '5.1'],
            ['32 mm', '140', '115', '14', '8.7'],
            ['40 mm', '165', '125', '16', '9.3'],
            ['50 mm', '178', '150', '18', '15']
          ]
        },
        'Flanged Class 300#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '140', '95', '13', '3.2'],
            ['20 mm', '152', '115', '14', '4.7'],
            ['25 mm', '165', '125', '16', '6.5'],
            ['32 mm', '178', '135', '18', '10.5'],
            ['40 mm', '190', '155', '19', '12.1'],
            ['50 mm', '216', '165', '21', '17.2']
          ]
        },
        'Flanged Class 600#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '165', '95', '14', '3.6'],
            ['20 mm', '190', '115', '16', '5.1'],
            ['25 mm', '216', '125', '18', '7.3'],
            ['32 mm', '229', '135', '21', '11.5'],
            ['40 mm', '241', '155', '22', '13.7'],
            ['50 mm', '292', '165', '25', '20']
          ]
        }
      }
    },
    {
      id: 11,
      slug: 'forged-globe-valves',
      name: 'Forged Globe Valves',
      subtitle: 'High-Pressure Throttling Valves (Class 150# – 2500#)',
      category: 'forged',
      schematic: 'forged',
      image: 'assets/images/products/forged-globe-sw.png',
      images: [
        { src: 'assets/images/products/forged-globe-sw.png', label: 'Class 800# SW / Screwed Globe Valve' },
        { src: 'assets/images/products/forged-globe-flanged.png', label: 'Flanged End Forged Globe Valve' }
      ],
      cadImages: [
        { src: 'assets/images/products/forged-globe-cad-sw.png', label: 'Class 800–2500 SW/NPT CAD Drawing' },
        { src: 'assets/images/products/forged-globe-cad-flanged.png', label: 'Flanged End Forged Globe CAD Drawing' }
      ],
      sizeRange: '15mm – 50mm (1/2" – 2")',
      pressureClasses: ['150#', '300#', '600#', '800#', '1500#', '2500#'],
      materials: ['Forged Steel', 'Exotic Alloys'],
      endConnections: ['Socket Weld', 'Screwed (NPT)', 'Butt Weld', 'Flanged'],
      standardsBadge: 'API 602 • ISO 15761',
      summary: 'Forged Steel Globe Valves engineered to API 602 / ISO 15761 for high-pressure steam blowdown, chemical dosing, and precision flow regulation.',
      features: [
        'Design & Manufacture confirm strictly to API 602 / ISO 15761',
        'Structure Features: Bolted Bonnet / Welded Bonnet',
        'End Connections: Socket Weld (ASME B16.11), Screwed End (ASME B1.20.1), Butt-Weld (ASME B16.25), Flange End (ASME B16.5)',
        'Material Grades: A105, LF2, F5, F9, F11, F22, F91, F304L, F316L, Duplex F51/F53/F55, Inconel 625, Monel K400 & Alloy 20'
      ],
      standards: [
        { item: 'Design & Manufacture', std: 'API 602 / ISO 15761' },
        { item: 'Socket Weld / Screwed End', std: 'ASME B16.11 / ASME B1.20.1' },
        { item: 'Butt-Weld / Flange End', std: 'ASME B16.25 / ASME B16.5' },
        { item: 'Face to Face Standard', std: 'ASME B16.10 / Mfg.' },
        { item: 'Testing Standard', std: 'API 598' },
        { item: 'Pressure & Temp Rating', std: 'ASME B16.34' }
      ],
      bom: [
        { part: 'Body & Bonnet (Bolted / Welded)', wcb: 'ASTM A105 / LF2', cf8: 'ASTM A182 F304L', cf8m: 'ASTM A182 F316L / Alloy 20 / Inconel 625' },
        { part: 'Disc / Plug & Stem', wcb: 'AISI 410 + Stellite', cf8: 'SS 304 + Stellite', cf8m: 'SS 316 + Stellite' },
        { part: 'Bonnet Gasket', wcb: 'Spiral Wound SS + Graphite', cf8: 'Spiral Wound SS 304 + Graphite', cf8m: 'Spiral Wound SS 316 + Graphite' }
      ],
      dimensions: {
        'Class 800# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'H(C)', 'ØWH', 'WT (Kg)'],
          rows: [
            ['15 mm', '87', '9.0', '153', '147', '86', '1.6'],
            ['20 mm', '92', '12', '158', '149', '86', '1.9'],
            ['25 mm', '106', '17', '194', '182', '116', '3.0'],
            ['32 mm', '127', '23', '222', '208', '150', '6.5'],
            ['40 mm', '127', '25', '222', '208', '150', '6.3'],
            ['50 mm', '142', '29', '263', '245', '150', '10.1']
          ]
        },
        'Class 1500# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'H(C)', 'ØWH', 'WT (Kg)'],
          rows: [
            ['15 mm', '92', '8', '158', '149', '86', '2.2'],
            ['20 mm', '106', '9', '194', '182', '116', '3.5'],
            ['25 mm', '127', '14', '222', '208', '150', '7.5'],
            ['32 mm', '127', '20', '222', '208', '150', '7.3'],
            ['40 mm', '142', '25', '263', '245', '150', '11.6']
          ]
        },
        'Class 2500# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'H(C)', 'ØWH', 'WT (Kg)'],
          rows: [
            ['15 mm', '106', '7', '194', '182', '116', '4.0'],
            ['20 mm', '127', '8', '222', '208', '150', '8.6'],
            ['25 mm', '142', '12', '263', '245', '150', '13.3']
          ]
        },
        'Flanged Class 150#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '108', '90', '9.6', '2.6'],
            ['20 mm', '117', '100', '11.2', '3.5'],
            ['25 mm', '127', '110', '12.7', '5'],
            ['32 mm', '140', '115', '14.3', '8.9'],
            ['40 mm', '165', '125', '15.9', '9.5'],
            ['50 mm', '178', '150', '17.5', '15.3']
          ]
        },
        'Flanged Class 300#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '140', '95', '12.7', '3.4'],
            ['20 mm', '152', '115', '14.3', '4.7'],
            ['25 mm', '165', '125', '15.9', '6.8'],
            ['32 mm', '178', '135', '17.5', '10.9'],
            ['40 mm', '190', '155', '19.1', '12.5'],
            ['50 mm', '216', '165', '20.7', '17.9']
          ]
        },
        'Flanged Class 600#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '165', '95', '14.3', '3.6'],
            ['20 mm', '190', '115', '15.9', '5.1'],
            ['25 mm', '216', '125', '17.5', '7.2'],
            ['32 mm', '229', '135', '20.7', '11.5'],
            ['40 mm', '241', '155', '22.3', '13.5'],
            ['50 mm', '292', '165', '25.4', '19.9']
          ]
        }
      }
    },
    {
      id: 12,
      slug: 'forged-check-valves',
      name: 'Forged Check Valves',
      subtitle: 'Spring-Loaded Piston & Lift Check Valves (Class 150# – 2500#)',
      category: 'forged',
      schematic: 'forged-check',
      image: 'assets/images/products/forged-check-sw.png',
      images: [
        { src: 'assets/images/products/forged-check-sw.png', label: 'Class 800# A105N Forged Check Valve' },
        { src: 'assets/images/products/forged-check-flanged.png', label: 'Flanged End Forged Check Valve' }
      ],
      cadImages: [
        { src: 'assets/images/products/forged-check-cad-sw.png', label: 'Class 800–2500 SW/NPT CAD Drawing' },
        { src: 'assets/images/products/forged-check-cad-flanged.png', label: 'Flanged End Forged Check CAD Drawing' }
      ],
      sizeRange: '15mm – 50mm (1/2" – 2")',
      pressureClasses: ['150#', '300#', '600#', '800#', '1500#', '2500#'],
      materials: ['Forged Steel', 'Exotic Alloys'],
      endConnections: ['Socket Weld', 'Screwed (NPT)', 'Butt Weld', 'Flanged'],
      standardsBadge: 'API 602 • ISO 15761',
      summary: 'High-pressure Forged Piston Lift Check Valves with spring-assisted non-return disc for rapid backflow prevention in high-pressure steam and hydrocarbon lines.',
      features: [
        'Bolted Cover or Welded Cover construction conforming to API 602 / ISO 15761',
        'Precision-guided spring-loaded piston disc ensures positive seating',
        'End Connections: Socket Weld (ASME B16.11), Screwed End (ASME B1.20.1), Butt-Weld (ASME B16.25), Flange End (ASME B16.5)',
        'Available in A105, LF2, F5, F9, F11, F22, F91, F304L, F316L, Duplex F51/F53/F55, Inconel 625, Monel K400 & Alloy 20'
      ],
      standards: [
        { item: 'Design & Manufacture', std: 'API 602 / ISO 15761' },
        { item: 'Socket Weld / Screwed End', std: 'ASME B16.11 / ASME B1.20.1' },
        { item: 'Butt-Weld / Flange End', std: 'ASME B16.25 / ASME B16.5' },
        { item: 'Face to Face Standard', std: 'ASME B16.10 / Mfg.' },
        { item: 'Testing Standard', std: 'API 598' },
        { item: 'Pressure & Temp Rating', std: 'ASME B16.34' }
      ],
      bom: [
        { part: 'Body & Cover (Bolted / Welded)', wcb: 'ASTM A105 / LF2', cf8: 'ASTM A182 F304L', cf8m: 'ASTM A182 F316L / Duplex F51 / F53 / F55' },
        { part: 'Piston Disc & Spring', wcb: 'AISI 410 / SS 304', cf8: 'SS 304 / Inconel X750', cf8m: 'SS 316 / Inconel X750' },
        { part: 'Seat Ring', wcb: 'AISI 410 + Stellite', cf8: 'SS 304 + Stellite', cf8m: 'SS 316 + Stellite' }
      ],
      dimensions: {
        'Class 800# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H', 'WT (Kg)'],
          rows: [
            ['15 mm', '87', '9.5', '53', '1'],
            ['20 mm', '92', '12.7', '56', '1.3'],
            ['25 mm', '106', '17.5', '66', '2.2'],
            ['32 mm', '127', '23.8', '86', '4.9'],
            ['40 mm', '127', '28.6', '86', '4.7'],
            ['50 mm', '142', '36.5', '104', '8.2']
          ]
        },
        'Class 1500# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'WT (Kg)'],
          rows: [
            ['15 mm', '92', '8', '56', '1.5'],
            ['20 mm', '106', '9', '66', '2.5'],
            ['25 mm', '127', '14', '86', '5.6'],
            ['32 mm', '127', '20', '104', '5.4'],
            ['40 mm', '142', '25', '104', '9.4']
          ]
        },
        'Class 2500# (SW / Screwed)': {
          headers: ['SIZE', 'F/F', 'øP', 'H(O)', 'WT (Kg)'],
          rows: [
            ['15 mm', '106', '7', '66', '2.9'],
            ['20 mm', '127', '12.5', '86', '6.4'],
            ['25 mm', '142', '15.5', '104', '10.8']
          ]
        },
        'Flanged Class 150#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '108', '90', '9.6', '2'],
            ['20 mm', '117', '100', '11.2', '2.9'],
            ['25 mm', '127', '110', '12.7', '4.2'],
            ['32 mm', '140', '115', '14.3', '7.3'],
            ['40 mm', '165', '125', '15.9', '7.9'],
            ['50 mm', '178', '150', '17.5', '13.4']
          ]
        },
        'Flanged Class 300#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '140', '95', '12.7', '2.8'],
            ['20 mm', '152', '115', '14.3', '4.1'],
            ['25 mm', '165', '125', '15.9', '6'],
            ['32 mm', '178', '135', '17.5', '9.3'],
            ['40 mm', '190', '155', '19.1', '10.9'],
            ['50 mm', '216', '165', '20.7', '16']
          ]
        },
        'Flanged Class 600#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '165', '95', '14.3', '3'],
            ['20 mm', '190', '115', '15.9', '4.2'],
            ['25 mm', '216', '125', '17.5', '6.4'],
            ['32 mm', '229', '135', '20.7', '10.1'],
            ['40 mm', '241', '155', '22.3', '11.9'],
            ['50 mm', '292', '165', '25.4', '18']
          ]
        }
      }
    },
    {
      id: 13,
      slug: '3-pc-ball-valves',
      name: '3-PC Ball Valves',
      subtitle: 'Forged & Flanged End 3-Piece Design (Class 150# – 800#)',
      category: 'forged',
      schematic: 'ball-3pc',
      image: 'assets/images/products/ball-3pc-sw.png',
      images: [
        { src: 'assets/images/products/ball-3pc-sw.png', label: 'Class 800# SW / Screwed 3-PC Ball Valve' },
        { src: 'assets/images/products/ball-3pc-flanged.png', label: 'Flanged End 3-PC Ball Valve' }
      ],
      cadImages: [
        { src: 'assets/images/products/ball-3pc-cad-sw.png', label: 'Class 800# 3-PC Ball CAD Drawing' },
        { src: 'assets/images/products/ball-3pc-cad-flanged.png', label: 'Flanged End 3-PC Ball CAD Drawing' }
      ],
      sizeRange: '15mm – 50mm (1/2" – 2")',
      pressureClasses: ['150#', '300#', '600#', '800#'],
      materials: ['Forged Steel', 'CF8', 'CF8M', 'Exotic Alloys'],
      endConnections: ['Socket Weld', 'Screwed (NPT)', 'Butt Weld', 'Flanged'],
      standardsBadge: 'ISO 17292 • API 598 • EN 12266-1',
      summary: 'Swing-out 3-Piece Forged Ball Valves allowing rapid inline seat maintenance without disturbing pipework, rated up to Class 800#.',
      features: [
        'Design & Manufacture strictly confirm to ISO 17292',
        '3-Piece swing-out center body simplifies inline seal replacement',
        'Available in A105, LF2, F5, F9, F11, F22, F91, F304L, F316L, Duplex F51/F53/F55, Inconel 625, Monel K400 & Alloy 20',
        'Tested to API 598 / EN 12266-1 bubble-tight shutoff standards'
      ],
      standards: [
        { item: 'Design & Manufacture', std: 'ISO 17292' },
        { item: 'Socket Weld / Screwed End', std: 'ASME B16.11 / ASME B1.20.1' },
        { item: 'Butt-Weld / Flange End', std: 'ASME B16.25 / ASME B16.5' },
        { item: 'Face to Face Standard', std: 'ASME B16.10 / Mfg.' },
        { item: 'Testing Standard', std: 'API 598 / EN 12266-1' },
        { item: 'Pressure & Temp Rating', std: 'ASME B16.34' }
      ],
      bom: [
        { part: 'Body & End Connectors', wcb: 'ASTM A105 / LF2', cf8: 'ASTM A182 F304L', cf8m: 'ASTM A182 F316L / Duplex / Inconel 625' },
        { part: 'Ball & Stem', wcb: 'SS 304 / SS 316', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Seats & Body Seals', wcb: 'PTFE / RPTFE / PEEK', cf8: 'PTFE / RPTFE', cf8m: 'RPTFE / PEEK' }
      ],
      dimensions: {
        'Class 800# (3-PC)': {
          headers: ['SIZE', 'F/F', 'øP', 'H', 'L', 'WT (Kg)'],
          rows: [
            ['15 mm', '68', '10', '38', '128', '0.7'],
            ['20 mm', '73', '14', '40', '128', '1'],
            ['25 mm', '96', '20', '53', '155', '1.9'],
            ['32 mm', '103', '25', '56', '165', '2.5'],
            ['40 mm', '116', '30.5', '75', '200', '3.3'],
            ['50 mm', '128', '37.3', '80', '200', '4.7']
          ]
        },
        'Flanged Class 150#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '108', '90', '9.6', '1.7'],
            ['20 mm', '117', '100', '11.2', '2.6'],
            ['25 mm', '127', '110', '12.7', '3.9'],
            ['32 mm', '140', '115', '14.3', '4.9'],
            ['40 mm', '165', '125', '15.9', '6.5'],
            ['50 mm', '178', '150', '17.5', '9.9']
          ]
        },
        'Flanged Class 300#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '140', '95', '12.7', '2.5'],
            ['20 mm', '152', '115', '14.3', '3.8'],
            ['25 mm', '165', '125', '15.9', '5.7'],
            ['32 mm', '178', '135', '17.5', '6.9'],
            ['40 mm', '190', '155', '19.1', '9.5'],
            ['50 mm', '216', '165', '20.7', '12.5']
          ]
        },
        'Flanged Class 600#': {
          headers: ['SIZE', 'F/F', 'ØF', 'FT', 'WT (Kg)'],
          rows: [
            ['15 mm', '165', '95', '14.3', '2.7'],
            ['20 mm', '190', '115', '15.9', '4.2'],
            ['25 mm', '216', '125', '17.5', '6.1'],
            ['32 mm', '229', '135', '20.7', '7.7'],
            ['40 mm', '241', '155', '22.3', '10.5'],
            ['50 mm', '292', '165', '25.4', '14.5']
          ]
        }
      }
    },
    {
      id: 14,
      slug: 'y-type-strainers',
      name: 'Y Type Strainers',
      subtitle: 'Streamlined Low-Pressure-Drop Pipeline Strainers (Class 150# – 1500#)',
      category: 'filtration',
      schematic: 'strainer',
      image: 'assets/images/products/strainer-y-type.png',
      images: [
        { src: 'assets/images/products/strainer-y-type.png', label: 'Bolted Cover Flanged Y-Type Strainer' }
      ],
      cadImages: [],
      sizeRange: '1/2" – 24" (DN 15 – DN 600)',
      pressureClasses: ['150#', '300#', '600#', '900#', '1500#'],
      materials: ['WCB', 'CF8', 'CF8M', 'Forged Steel'],
      endConnections: ['Flanged (RF/FF)', 'RTJ', 'Butt Weld', 'Socket Weld', 'Screwed (NPT)'],
      standardsBadge: 'ASME Class 150 – 1500 • Low ΔP',
      summary: 'Heavy-duty streamlined Y-Type Pipeline Strainers with large-area perforated/mesh screens and compact end-to-end dimensions for steam, gas, and liquid protection.',
      features: [
        'Low pressure drop streamlined design with large strainer screens and compact end-to-end dimension',
        'End Connections: Flat Faced, Raised Face, RTJ Flanged, Butt Weld, Threaded (NPT) & Socket Weld Ends',
        'Ratings: ASME Class 150, 300, 600, 900 & 1500',
        'Optional Accessories & Spares: Differential pressure indicator/gauges to detect clogged screen, special cover arrangement, spare screens/gaskets/fasteners, and custom micron mesh'
      ],
      standards: [
        { item: 'Pressure Ratings', std: 'ASME Class 150 / 300 / 600 / 900 / 1500' },
        { item: 'End Connections', std: 'FF, RF, RTJ Flanged, Butt Weld, NPT, Socket Weld' },
        { item: 'Body Materials', std: 'Cast Steel / Stainless Steel (Other Materials on Request)' },
        { item: 'Testing Standard', std: 'API 598 Hydrostatic Shell Test' }
      ],
      bom: [
        { part: 'Body & Bolted Cover', wcb: 'Cast Steel (WCB)', cf8: 'Stainless Steel (CF8 / 304)', cf8m: 'Stainless Steel (CF8M / 316)' },
        { part: 'Strainer Screen', wcb: 'SS 304 / SS 316 Perforated or Mesh', cf8: 'SS 304 Custom Mesh', cf8m: 'SS 316 Custom Mesh' },
        { part: 'Gasket & Fasteners', wcb: 'Graphite / Spiral Wound • ASTM A193 B7/2H', cf8: 'PTFE / Spiral Wound • Gr. B8/8', cf8m: 'PTFE / Spiral Wound • Gr. B8M/8M' },
        { part: 'Optional Spares', wcb: 'DP Indicator / Drain Plug / Spare Screen', cf8: 'DP Indicator / Drain Valve', cf8m: 'DP Gauge / Spare Mesh' }
      ],
      dimensions: {
        'Y-Type Strainer Specification Matrix': {
          headers: ['Parameter', 'Standard Configuration', 'Custom / Optional'],
          rows: [
            ['ASME Ratings', 'Class 150, 300, 600, 900, 1500', 'Higher ratings upon request'],
            ['Materials', 'Cast Steel, Stainless Steel (304 / 316)', 'Alloy / Other materials upon request'],
            ['End Connections', 'FF, RF, RTJ Flanged, BW, NPT, SW', 'Custom drilling & face finish'],
            ['Screen Options', 'Large perforated SS screen', 'Wire mesh / custom micron rating'],
            ['Accessories & Spares', 'Bolted blowdown cover', 'DP gauge, spare screens, gaskets & fasteners']
          ]
        }
      }
    },
    {
      id: 15,
      slug: 'simplex-duplex-strainers',
      name: 'Simplex & Duplex Strainers',
      subtitle: 'Offset & Inline Basket Housings with Quick-Open Swing Bolts',
      category: 'filtration',
      schematic: 'strainer',
      image: 'assets/images/products/strainer-duplex.png',
      images: [
        { src: 'assets/images/products/strainer-duplex.png', label: 'Duplex Continuous-Flow Basket Strainer' },
        { src: 'assets/images/products/strainer-simplex.png', label: 'Simplex Offset Basket Strainer' }
      ],
      cadImages: [],
      sizeRange: '1" – 24" (DN 25 – DN 600)',
      pressureClasses: ['125#', '150#', '300#', '600#'],
      materials: ['WCB', 'CF8', 'CF8M'],
      endConnections: ['Flanged (RF/FF)', 'RTJ', 'Butt Weld'],
      standardsBadge: 'ASME Class 125 – 600 • Davit & Swing Bolt',
      summary: 'High-capacity Offset & Inline Simplex and Duplex Basket Strainers featuring bolted/welded housings, swing-bolt closures for rapid element changeout, and continuous 24/7 dual-chamber changeover.',
      features: [
        'Offset strainer & Inline strainer basket housing in Bolted or Welded construction',
        'Available with wire mesh or wedge-wire lined heavy-duty baskets',
        'Swing bolt closure allows quick element changeout without special tools',
        'Compact & economical units available; Davit lifting arm fitted on larger vessels',
        'Optional Accessories: Differential pressure indicator/inlet-outlet pressure gauges, spare screens, gaskets & fasteners'
      ],
      standards: [
        { item: 'Pressure Ratings', std: 'ASME Class 125 / 150 / 300 / 600 (Higher on request)' },
        { item: 'End Connections', std: 'Flat Faced, Raised Faced, Ring Joint (RTJ), Butt Weld' },
        { item: 'Basket Media', std: 'Mesh or Wedge Wire Lined (Custom Micron)' },
        { item: 'Closure & Lifting', std: 'Swing Bolt Closure • Davit on Large Vessels' }
      ],
      bom: [
        { part: 'Vessel Housing', wcb: 'Cast / Fabricated Carbon Steel', cf8: 'Stainless Steel 304', cf8m: 'Stainless Steel 316' },
        { part: 'Filter Basket', wcb: 'SS 304 / 316 Mesh or Wedge Wire', cf8: 'SS 304 Mesh / Wedge Wire', cf8m: 'SS 316L Mesh / Wedge Wire' },
        { part: 'Cover & Swing Bolts', wcb: 'Quick-Open Swing Bolt + Davit', cf8: 'SS Swing Bolt + Davit', cf8m: 'SS Swing Bolt + Davit' },
        { part: 'Changeover Valves (Duplex)', wcb: 'Synchronized Dual Isolation Valves', cf8: 'SS Isolation Valves', cf8m: 'SS 316 Isolation Valves' }
      ],
      dimensions: {
        'Simplex & Duplex Matrix': {
          headers: ['Type', 'Housing Style', 'ASME Ratings', 'End Connections', 'Key Maintenance Feature'],
          rows: [
            ['Simplex Strainer', 'Offset / Inline Basket', 'Class 125, 150, 300, 600', 'FF, RF, RTJ, Butt Weld', 'Swing bolt cover + optional davit'],
            ['Duplex Strainer', 'Dual Basket + Changeover', 'Class 125, 150, 300, 600', 'FF, RF, RTJ, Butt Weld', '24/7 uninterrupted flow during cleaning'],
            ['Optional Spares', 'DP Indicator / Gauges', 'Matched to Vessel', 'Threaded / Flanged Ports', 'Inlet/outlet DP gauges & spare screens']
          ]
        }
      }
    },
    {
      id: 16,
      slug: 'bag-filters',
      name: 'Bag Filters',
      subtitle: 'Single & Multi-Purpose Bag Filter Housings (Class 125# – 150#)',
      category: 'filtration',
      schematic: 'strainer',
      image: 'assets/images/products/bag-filter.png',
      images: [
        { src: 'assets/images/products/bag-filter.png', label: 'Multi-Bag Swing-Bolt Filter Vessel' }
      ],
      cadImages: [],
      sizeRange: 'Single & Multi-Bag Vessels',
      pressureClasses: ['125#', '150#'],
      materials: ['WCB', 'CF8', 'CF8M'],
      endConnections: ['Flanged (RF/FF)'],
      standardsBadge: 'ASME Class 125 – 150 • Quick Bag Change',
      summary: 'High-throughput Single and Multi-Bag Filter Housings accepting double or single length baskets in Carbon Steel or Stainless Steel 304/316 with swing-bolt quick-open closures.',
      features: [
        'Single & multi-purpose bag filter housings for fine particle chemical, paint, water, and oil filtration',
        'Accepts double or single length filter baskets',
        'Vessels available in Carbon Steel or Stainless Steel 304 / 316 (other materials upon request)',
        'Swing bolt closure allows quick bag changeout and reduced process downtime',
        'Optional differential pressure gauges, special cover arrangements, and custom micron bags/spares'
      ],
      standards: [
        { item: 'Pressure Ratings', std: 'ASME Class 125 / 150 (Higher on request)' },
        { item: 'Materials', std: 'Stainless Steel 304 / 316 • Carbon Steel' },
        { item: 'End Connections', std: 'Flat Faced Flange / Raised Faced Flange' },
        { item: 'Basket Support', std: 'Single or Double Length Perforated SS Basket' }
      ],
      bom: [
        { part: 'Filter Vessel', wcb: 'Carbon Steel', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Support Basket', wcb: 'SS 304 Perforated', cf8: 'SS 304 Perforated', cf8m: 'SS 316 Perforated' },
        { part: 'Closure & Hardware', wcb: 'Swing Bolt Quick Closure', cf8: 'SS Swing Bolt Closure', cf8m: 'SS Swing Bolt Closure' },
        { part: 'Accessories', wcb: 'DP Indicator / Pressure Gauges', cf8: 'DP Indicator / Spare Gaskets', cf8m: 'DP Indicator / Custom Mesh' }
      ],
      dimensions: {
        'Bag Filter Configuration Matrix': {
          headers: ['Model Series', 'Basket Capacity', 'ASME Rating', 'Vessel Material', 'End Connections'],
          rows: [
            ['Single Bag Housing', '1 × Single or Double Length', 'Class 125 / 150', 'CS / SS 304 / SS 316', 'Flat Faced / Raised Faced Flange'],
            ['Multi-Bag Housing', '2 – 12+ Bags (High Flow)', 'Class 125 / 150', 'SS 304 / SS 316 / CS', 'Flat Faced / Raised Faced Flange'],
            ['Optional Spares', 'DP Gauge & Spare Seals', 'Matched to Vessel', 'EPDM / Viton / PTFE Seals', 'Instrument Vent & Drain Ports']
          ]
        }
      }
    },
    {
      id: 17,
      slug: 'temporary-strainers',
      name: 'Temporary Strainers',
      subtitle: 'Cone, Basket & Plate Startup Strainers (100% – 300% Open Area)',
      category: 'filtration',
      schematic: 'strainer',
      image: 'assets/images/products/strainer-temporary.png',
      images: [
        { src: 'assets/images/products/strainer-temporary.png', label: 'Cone, Basket & Plate Temporary Strainers' }
      ],
      cadImages: [],
      sizeRange: '3/4" – 24"+ (20mm – 600mm+)',
      pressureClasses: ['150#', '300#', '600#', '1500#'],
      materials: ['CF8', 'CF8M', 'WCB'],
      endConnections: ['Wafer (FF / RF / RTJ)'],
      standardsBadge: '100% – 300% Open Area • Custom Mesh',
      summary: 'Commissioning and startup Temporary Cone, Basket, and Plate Strainers engineered to mount directly between pipe flanges to protect pumps, compressors, and control valves.',
      features: [
        'Available in Cone, Basket & Plate configurations with custom-engineered designs on request',
        '100% to 300% open area range as standard for minimal commissioning pressure drop',
        'Standard sizes from 3/4" (20mm) up to 24" (600mm); larger sizes available upon request',
        'Fits Flat Faced, Raised Faced & RTJ flange joints with custom mesh size per customer requirement'
      ],
      standards: [
        { item: 'Configurations', std: 'Cone, Basket & Plate Strainers' },
        { item: 'Standard Open Area', std: '100% to 300% Open Area Ratio' },
        { item: 'Standard Size Range', std: '3/4" (20mm) up to 24" (600mm)+' },
        { item: 'Flange Compatibility', std: 'Flat Faced, Raised Faced, RTJ Flanged' }
      ],
      bom: [
        { part: 'Perforated Cone / Basket / Plate', wcb: 'Carbon Steel', cf8: 'Stainless Steel 304', cf8m: 'Stainless Steel 316' },
        { part: 'Wire Mesh Liner', wcb: 'SS 304 Custom Mesh', cf8: 'SS 304 Custom Mesh', cf8m: 'SS 316 Custom Mesh' },
        { part: 'Flange Rim & Handle Tag', wcb: 'CS / SS Tab', cf8: 'SS 304', cf8m: 'SS 316' }
      ],
      dimensions: {
        'Temporary Strainer Specifications': {
          headers: ['Design Style', 'Size Range', 'Open Area', 'Flange Facing', 'Primary Application'],
          rows: [
            ['Cone Strainer', '3/4" (20mm) – 24" (600mm)+', '100% – 300%', 'FF, RF, RTJ', 'High-velocity pipeline startup debris'],
            ['Truncated Basket', '3/4" (20mm) – 24" (600mm)+', '150% – 300%', 'FF, RF, RTJ', 'Space-constrained flange spool pieces'],
            ['Flat Plate Strainer', '3/4" (20mm) – 24" (600mm)+', 'Custom Open Area', 'FF, RF, RTJ', 'Short face-to-face pump suction protection']
          ]
        }
      }
    },
    {
      id: 18,
      slug: 't-type-strainers',
      name: 'T Type Strainers',
      subtitle: 'Horizontal High-Velocity Pipeline Strainers (Class 150# – 1500#)',
      category: 'filtration',
      schematic: 'strainer',
      image: 'assets/images/products/strainer-t-type.png',
      images: [
        { src: 'assets/images/products/strainer-t-type.png', label: 'Through-Bolt Flanged T-Type Strainer' }
      ],
      cadImages: [],
      sizeRange: '2" – 24" (DN 50 – DN 600)',
      pressureClasses: ['150#', '300#', '600#', '900#', '1500#'],
      materials: ['CF8', 'CF8M', 'WCB'],
      endConnections: ['Flanged (RF/FF)', 'RTJ', 'Butt Weld'],
      standardsBadge: 'ASME Class 150 – 1500 • Horizontal Line',
      summary: 'Heavy-duty T-Type Strainers built for horizontal high-pressure pipelines featuring stainless steel perforated screens and through-bolt covers for clean in-line maintenance.',
      features: [
        'Engineered for horizontal installations with stainless steel perforated screens',
        'Through-bolt cover is supplied as standard for secure high-pressure sealing',
        'Ratings: ASME Class 150, 300, 600, 900 & 1500 (higher class ratings upon request)',
        'End Connections: Flat Faced, Raised Faced, Ring Joint (RTJ) & Butt Welded Flanged',
        'Optional Accessories: Differential pressure indicator/gauges, special cover arrangement, spare screens, gaskets & fasteners'
      ],
      standards: [
        { item: 'Pressure Ratings', std: 'ASME Class 150 / 300 / 600 / 900 / 1500' },
        { item: 'End Connections', std: 'FF, RF, RTJ Flanged, Butt Welded Flanged' },
        { item: 'Screen Element', std: 'Stainless Steel Perforated / Custom Mesh' },
        { item: 'Cover Design', std: 'Through-Bolt Cover Standard' }
      ],
      bom: [
        { part: 'Tee Body & Cover', wcb: 'Carbon Steel', cf8: 'Stainless Steel 304', cf8m: 'Stainless Steel 316' },
        { part: 'Perforated Screen', wcb: 'SS 304 / SS 316', cf8: 'SS 304', cf8m: 'SS 316' },
        { part: 'Through Bolts & Gasket', wcb: 'ASTM A193 B7 / Spiral Wound', cf8: 'Gr. B8 / Spiral Wound', cf8m: 'Gr. B8M / Spiral Wound' }
      ],
      dimensions: {
        'T-Type Strainer Specification Matrix': {
          headers: ['Attribute', 'Standard Offering', 'Optional Upgrade'],
          rows: [
            ['Orientation', 'Horizontal pipeline installation', 'Custom branch / drain orientation'],
            ['ASME Pressure Classes', 'Class 150, 300, 600, 900, 1500', 'Higher class ratings upon request'],
            ['Materials', 'Stainless Steel, Carbon Steel', 'Other alloys upon request'],
            ['End Connections', 'FF, RF, RTJ, Butt Welded Flanged', 'Custom ASME / DIN flange drilling'],
            ['Accessories & Spares', 'Through-bolt cover, SS perforated screen', 'DP gauge, custom mesh & spare screens']
          ]
        }
      }
    }
  ]
};

const ASME_FLANGE_MATRIX = {
  '1/2" (DN15)':    { '150#': { od: 90,  pcd: 60.3,  thk: 9.6,  rfd: 35,  holes: 4,  holeDia: 15.9  }, '300#': { od: 95,  pcd: 66.7,  thk: 12.7, rfd: 35,  holes: 4,  holeDia: 15.9  }, '600#': { od: 95,  pcd: 66.7,  thk: 14.3, rfd: 35,  holes: 4,  holeDia: 15.9  } },
  '3/4" (DN20)':    { '150#': { od: 100, pcd: 69.9,  thk: 11.2, rfd: 43,  holes: 4,  holeDia: 15.9  }, '300#': { od: 115, pcd: 82.6,  thk: 14.3, rfd: 43,  holes: 4,  holeDia: 19.05 }, '600#': { od: 115, pcd: 82.6,  thk: 15.9, rfd: 43,  holes: 4,  holeDia: 19.05 } },
  '1" (DN25)':      { '150#': { od: 110, pcd: 79.4,  thk: 12.7, rfd: 51,  holes: 4,  holeDia: 15.9  }, '300#': { od: 125, pcd: 88.9,  thk: 15.9, rfd: 51,  holes: 4,  holeDia: 19.05 }, '600#': { od: 125, pcd: 88.9,  thk: 17.5, rfd: 51,  holes: 4,  holeDia: 19.05 } },
  '1 1/4" (DN32)':  { '150#': { od: 115, pcd: 88.9,  thk: 14.3, rfd: 64,  holes: 4,  holeDia: 15.9  }, '300#': { od: 135, pcd: 98.4,  thk: 17.5, rfd: 64,  holes: 4,  holeDia: 19.05 }, '600#': { od: 135, pcd: 98.4,  thk: 20.7, rfd: 64,  holes: 4,  holeDia: 19.05 } },
  '1 1/2" (DN40)':  { '150#': { od: 125, pcd: 98.4,  thk: 15.9, rfd: 73,  holes: 4,  holeDia: 15.9  }, '300#': { od: 155, pcd: 114.3, thk: 19.1, rfd: 73,  holes: 4,  holeDia: 22.22 }, '600#': { od: 155, pcd: 114.3, thk: 22.3, rfd: 73,  holes: 4,  holeDia: 22.22 } },
  '2" (DN50)':      { '150#': { od: 150, pcd: 120.7, thk: 17.5, rfd: 92,  holes: 4,  holeDia: 19.05 }, '300#': { od: 165, pcd: 127.0, thk: 20.7, rfd: 92,  holes: 8,  holeDia: 19.05 }, '600#': { od: 165, pcd: 127.0, thk: 25.4, rfd: 92,  holes: 8,  holeDia: 19.05 } },
  '2 1/2" (DN65)':  { '150#': { od: 180, pcd: 139.7, thk: 20.7, rfd: 105, holes: 4,  holeDia: 19.05 }, '300#': { od: 190, pcd: 149.2, thk: 23.9, rfd: 105, holes: 8,  holeDia: 22.22 }, '600#': { od: 190, pcd: 149.2, thk: 28.6, rfd: 105, holes: 8,  holeDia: 22.22 } },
  '3" (DN80)':      { '150#': { od: 190, pcd: 152.4, thk: 22.3, rfd: 127, holes: 4,  holeDia: 19.05 }, '300#': { od: 210, pcd: 168.3, thk: 27.0, rfd: 127, holes: 8,  holeDia: 22.22 }, '600#': { od: 210, pcd: 168.3, thk: 31.8, rfd: 127, holes: 8,  holeDia: 22.22 } },
  '4" (DN100)':     { '150#': { od: 230, pcd: 190.5, thk: 22.3, rfd: 157, holes: 8,  holeDia: 19.05 }, '300#': { od: 255, pcd: 200.0, thk: 30.2, rfd: 157, holes: 8,  holeDia: 22.22 }, '600#': { od: 275, pcd: 215.9, thk: 38.1, rfd: 157, holes: 8,  holeDia: 25.4  } },
  '6" (DN150)':     { '150#': { od: 280, pcd: 241.3, thk: 23.9, rfd: 216, holes: 8,  holeDia: 22.22 }, '300#': { od: 320, pcd: 269.9, thk: 35.0, rfd: 216, holes: 12, holeDia: 22.22 }, '600#': { od: 355, pcd: 292.1, thk: 47.7, rfd: 216, holes: 12, holeDia: 28.57 } },
  '8" (DN200)':     { '150#': { od: 345, pcd: 298.5, thk: 27.0, rfd: 270, holes: 8,  holeDia: 22.22 }, '300#': { od: 380, pcd: 330.2, thk: 39.7, rfd: 270, holes: 12, holeDia: 25.4  }, '600#': { od: 420, pcd: 349.2, thk: 55.6, rfd: 270, holes: 12, holeDia: 31.75 } },
  '10" (DN250)':    { '150#': { od: 405, pcd: 362.0, thk: 30.2, rfd: 324, holes: 12, holeDia: 25.4  }, '300#': { od: 445, pcd: 387.4, thk: 46.1, rfd: 324, holes: 16, holeDia: 28.57 }, '600#': { od: 510, pcd: 431.8, thk: 63.5, rfd: 324, holes: 16, holeDia: 34.92 } },
  '12" (DN300)':    { '150#': { od: 485, pcd: 431.8, thk: 31.8, rfd: 381, holes: 12, holeDia: 25.4  }, '300#': { od: 520, pcd: 450.8, thk: 49.3, rfd: 381, holes: 16, holeDia: 31.75 }, '600#': { od: 560, pcd: 489.0, thk: 66.7, rfd: 381, holes: 20, holeDia: 34.92 } },
  '14" (DN350)':    { '150#': { od: 535, pcd: 476.3, thk: 33.4, rfd: 413, holes: 12, holeDia: 28.58 }, '300#': { od: 585, pcd: 514.4, thk: 52.4, rfd: 413, holes: 20, holeDia: 31.75 }, '600#': { od: 605, pcd: 527.0, thk: 69.9, rfd: 413, holes: 20, holeDia: 38.1  } },
  '16" (DN400)':    { '150#': { od: 595, pcd: 539.8, thk: 35.0, rfd: 470, holes: 16, holeDia: 28.58 }, '300#': { od: 650, pcd: 571.5, thk: 55.6, rfd: 470, holes: 20, holeDia: 34.93 }, '600#': { od: 685, pcd: 603.2, thk: 76.2, rfd: 470, holes: 20, holeDia: 41.28 } },
  '18" (DN450)':    { '150#': { od: 635, pcd: 577.9, thk: 38.1, rfd: 533, holes: 16, holeDia: 31.75 }, '300#': { od: 710, pcd: 628.6, thk: 58.8, rfd: 533, holes: 24, holeDia: 34.93 }, '600#': { od: 745, pcd: 654.0, thk: 82.6, rfd: 533, holes: 20, holeDia: 44.45 } },
  '20" (DN500)':    { '150#': { od: 700, pcd: 635.0, thk: 41.3, rfd: 584, holes: 20, holeDia: 31.75 }, '300#': { od: 775, pcd: 685.8, thk: 62.0, rfd: 584, holes: 24, holeDia: 34.93 }, '600#': { od: 815, pcd: 723.9, thk: 88.9, rfd: 584, holes: 24, holeDia: 44.45 } },
  '24" (DN600)':    { '150#': { od: 815, pcd: 749.3, thk: 46.1, rfd: 692, holes: 20, holeDia: 34.93 }, '300#': { od: 915, pcd: 812.8, thk: 68.3, rfd: 692, holes: 24, holeDia: 41.28 }, '600#': { od: 940, pcd: 838.2, thk: 101.6, rfd: 692, holes: 24, holeDia: 47.6 } }
};

function getValveSchematicSVG(type, sizeClass = 'w-full h-36') {
  const stroke = '#007A8C';
  const fillDark = 'rgba(241, 245, 249, 0.95)';
  const accent = '#0284C7';

  const svgs = {
    ball: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="28" y="34" width="12" height="72" rx="3" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="180" y="34" width="12" height="72" rx="3" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M40 48H68L82 36H138L152 48H180V92H152L138 104H82L68 92H40V48Z" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <circle cx="110" cy="70" r="24" fill="rgba(0, 210, 230, 0.12)" stroke="${stroke}" stroke-width="2"/>
        <line x1="86" y1="70" x2="134" y2="70" stroke="${accent}" stroke-width="5" stroke-linecap="round"/>
        <rect x="103" y="18" width="14" height="18" rx="2" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M110 18H168" stroke="#38BDF8" stroke-width="4" stroke-linecap="round"/>
        <circle cx="110" cy="18" r="4" fill="${stroke}"/>
      </svg>`,
    gate: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="54" width="11" height="66" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="175" y="54" width="11" height="66" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M45 68H80V52H140V68H175V106H140V120H80V106H45V68Z" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M98 62H122L118 112H102L98 62Z" fill="rgba(0, 210, 230, 0.2)" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="92" y="24" width="36" height="28" rx="3" stroke="${stroke}" stroke-width="1.8" stroke-dasharray="3 2"/>
        <line x1="110" y1="12" x2="110" y2="62" stroke="#94A3B8" stroke-width="3"/>
        <ellipse cx="110" cy="13" rx="28" ry="4.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
      </svg>`,
    globe: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="56" width="11" height="62" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="175" y="56" width="11" height="62" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <circle cx="110" cy="88" r="32" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M45 72H79M141 72H175M45 102H79M141 102H175" stroke="${stroke}" stroke-width="2"/>
        <path d="M84 92H102L110 82L118 92H136" stroke="${accent}" stroke-width="2.5" stroke-linecap="round"/>
        <rect x="96" y="26" width="28" height="30" rx="3" fill="${fillDark}" stroke="${stroke}" stroke-width="1.8"/>
        <line x1="110" y1="12" x2="110" y2="82" stroke="#94A3B8" stroke-width="3"/>
        <ellipse cx="110" cy="13" rx="26" ry="4.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
      </svg>`,
    'swing-check': `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="52" width="11" height="64" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="175" y="52" width="11" height="64" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M45 66H78V42H142V66H175V102H142C132 118 88 118 78 102H45V66Z" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="74" y="34" width="72" height="10" rx="2" fill="rgba(0, 139, 155, 0.3)" stroke="${stroke}" stroke-width="2"/>
        <circle cx="96" cy="56" r="4" fill="${stroke}"/>
        <path d="M96 56L124 88" stroke="${stroke}" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M62 84H88M83 79L88 84L83 89" stroke="#38BDF8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,
    'dual-plate': `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="110" cy="70" rx="44" ry="48" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
        <ellipse cx="110" cy="70" rx="33" ry="37" fill="rgba(0, 210, 230, 0.08)" stroke="${accent}" stroke-width="1.8"/>
        <line x1="110" y1="22" x2="110" y2="118" stroke="${stroke}" stroke-width="3"/>
        <path d="M106 38C90 44 86 96 106 102" stroke="#38BDF8" stroke-width="2" stroke-dasharray="3 2"/>
        <path d="M114 38C130 44 134 96 114 102" stroke="#38BDF8" stroke-width="2" stroke-dasharray="3 2"/>
        <circle cx="110" cy="18" r="5" stroke="${stroke}" stroke-width="2"/>
      </svg>`,
    'single-plate': `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="110" cy="74" r="44" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
        <circle cx="110" cy="74" r="32" stroke="${accent}" stroke-width="1.8"/>
        <circle cx="110" cy="76" r="24" fill="rgba(0, 210, 230, 0.16)" stroke="${stroke}" stroke-width="2"/>
        <line x1="92" y1="54" x2="128" y2="54" stroke="#F8FAFC" stroke-width="3" stroke-linecap="round"/>
        <circle cx="110" cy="21" r="6" stroke="${stroke}" stroke-width="2"/>
        <line x1="110" y1="27" x2="110" y2="30" stroke="${stroke}" stroke-width="2"/>
      </svg>`,
    butterfly: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="110" cy="84" rx="34" ry="38" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
        <ellipse cx="110" cy="84" rx="25" ry="29" stroke="${accent}" stroke-width="3"/>
        <line x1="110" y1="30" x2="110" y2="124" stroke="#E2E8F0" stroke-width="2.5"/>
        <ellipse cx="110" cy="84" rx="10" ry="26" fill="rgba(0, 210, 230, 0.22)" stroke="${stroke}" stroke-width="1.8"/>
        <rect x="96" y="18" width="28" height="14" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M110 22H165L160 28H110" fill="${accent}" stroke="${stroke}" stroke-width="1.5"/>
      </svg>`,
    knife: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="82" y="54" width="56" height="66" rx="6" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <circle cx="110" cy="88" r="21" fill="rgba(0, 210, 230, 0.14)" stroke="${stroke}" stroke-width="2"/>
        <path d="M96 42H124V86L110 96L96 86V42Z" fill="rgba(56, 189, 248, 0.25)" stroke="#38BDF8" stroke-width="1.8"/>
        <line x1="90" y1="20" x2="90" y2="54" stroke="#94A3B8" stroke-width="2.5"/>
        <line x1="130" y1="20" x2="130" y2="54" stroke="#94A3B8" stroke-width="2.5"/>
        <line x1="110" y1="14" x2="110" y2="42" stroke="${stroke}" stroke-width="3"/>
        <ellipse cx="110" cy="14" rx="28" ry="4" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
      </svg>`,
    pulp: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M78 46H142V120H78V46Z" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <circle cx="110" cy="86" r="23" fill="rgba(0, 139, 155, 0.22)" stroke="${stroke}" stroke-width="2"/>
        <rect x="98" y="24" width="24" height="22" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <line x1="110" y1="12" x2="110" y2="62" stroke="#E2E8F0" stroke-width="3"/>
        <ellipse cx="110" cy="13" rx="28" ry="4.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
      </svg>`,
    forged: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M56 72H82V54H138V72H164V106H138V116H82V106H56V72Z" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
        <rect x="86" y="42" width="48" height="12" rx="2" fill="rgba(0, 139, 155, 0.35)" stroke="${stroke}" stroke-width="2"/>
        <rect x="96" y="24" width="28" height="18" rx="2" fill="${fillDark}" stroke="${stroke}" stroke-width="1.8"/>
        <line x1="110" y1="12" x2="110" y2="88" stroke="#E2E8F0" stroke-width="3"/>
        <ellipse cx="110" cy="13" rx="26" ry="4.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
      </svg>`,
    'forged-check': `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M54 66H80V44H140V66H166V104H140V114H80V104H54V66Z" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
        <rect x="84" y="34" width="52" height="10" rx="2" fill="rgba(0, 210, 230, 0.25)" stroke="${stroke}" stroke-width="2"/>
        <path d="M104 48V74M116 48V74" stroke="${accent}" stroke-width="2" stroke-dasharray="3 2"/>
        <rect x="100" y="74" width="20" height="14" rx="2" fill="rgba(0, 210, 230, 0.3)" stroke="${stroke}" stroke-width="2"/>
      </svg>`,
    'ball-3pc': `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="50" y="54" width="24" height="52" rx="3" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="74" y="48" width="72" height="64" rx="4" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="146" y="54" width="24" height="52" rx="3" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <line x1="46" y1="54" x2="174" y2="54" stroke="#94A3B8" stroke-width="2"/>
        <line x1="46" y1="106" x2="174" y2="106" stroke="#94A3B8" stroke-width="2"/>
        <circle cx="110" cy="80" r="18" fill="rgba(0, 210, 230, 0.16)" stroke="${stroke}" stroke-width="2"/>
        <path d="M110 48V28H166" stroke="#38BDF8" stroke-width="3.5" stroke-linecap="round"/>
      </svg>`,
    strainer: `
      <svg viewBox="0 0 220 140" class="${sizeClass}" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="34" y="34" width="11" height="54" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <rect x="175" y="34" width="11" height="54" rx="2.5" fill="${fillDark}" stroke="${stroke}" stroke-width="2"/>
        <path d="M45 46H175V76H132L152 106L124 122L94 76H45V46Z" fill="${fillDark}" stroke="${stroke}" stroke-width="2.2"/>
        <line x1="104" y1="74" x2="132" y2="115" stroke="${accent}" stroke-width="3" stroke-dasharray="3 3"/>
        <line x1="120" y1="124" x2="156" y2="103" stroke="${stroke}" stroke-width="4" stroke-linecap="round"/>
      </svg>`
  };
  return svgs[type] || svgs.ball;
}

function escapeHtmlText(text) {
  return String(text == null ? '' : text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function getErpApiBase() {
  if (window.JASVI_API_BASE) return String(window.JASVI_API_BASE).replace(/\/+$/, '');
  const h = (window.location.hostname || '').toLowerCase();
  if (h === 'web-uat.jasviindustries.in' || h.includes('-uat')) return 'https://api-uat.jasviindustries.in';
  if (h === 'jasviindustries.in' || h === 'www.jasviindustries.in') return 'https://api.jasviindustries.in';
  if (h === 'localhost' || h === '127.0.0.1') return 'http://127.0.0.1:8081';
  return 'https://api.jasviindustries.in';
}

async function submitPublicEnquiry(endpointPath, payload) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 15000);
  try {
    const res = await fetch(getErpApiBase() + endpointPath, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal
    });
    const text = await res.text();
    let data = {};
    try { data = text ? JSON.parse(text) : {}; } catch (_) {}
    if (!res.ok) {
      throw new Error(data.message || ('Server returned HTTP ' + res.status));
    }
    return data;
  } finally {
    clearTimeout(timer);
  }
}

function showToast(title, message, type = 'info') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'fixed top-24 right-5 z-50 flex flex-col gap-2 pointer-events-none no-print';
    document.body.appendChild(container);
  }
  const toast = document.createElement('div');
  const borderClass = type === 'error' ? 'border-rose-400/60' : (type === 'success' ? 'border-emerald-400/50' : 'border-cyan-400/50');
  const badgeColor = type === 'error' ? 'text-rose-700' : (type === 'success' ? 'text-emerald-700' : 'text-teal-700');

  toast.className = 'pointer-events-auto glass-panel ' + borderClass + ' rounded-2xl p-4 max-w-xs shadow-2xl transform transition-all duration-300 translate-x-4 opacity-0';
  toast.innerHTML = `
    <div class="flex items-start justify-between gap-3">
      <div>
        <p class="text-xs font-bold uppercase tracking-wider ${badgeColor}">${escapeHtmlText(title)}</p>
        <p class="text-xs text-slate-700 mt-1 leading-relaxed">${escapeHtmlText(message)}</p>
      </div>
      <button onclick="this.parentElement.parentElement.remove()" class="text-slate-400 hover:text-slate-800 text-xs">&#10005;</button>
    </div>
  `;
  container.appendChild(toast);
  requestAnimationFrame(() => {
    toast.classList.remove('translate-x-4', 'opacity-0');
  });
  setTimeout(() => {
    toast.classList.add('opacity-0', 'translate-x-4');
    setTimeout(() => toast.remove(), 300);
  }, 4200);
}

function renderSocialIconsHTML(sizeClass = 'w-9 h-9') {
  return `
    <a href="${SITE_CONFIG.socials.linkedin}" target="_blank" rel="noopener noreferrer" title="LinkedIn (${SITE_CONFIG.companyName})"
       class="${sizeClass} rounded-xl bg-white hover:bg-sky-50 border border-slate-200 hover:border-sky-400 flex items-center justify-center text-slate-600 hover:text-sky-700 shadow-sm transition">
      <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
    </a>
    <button type="button" onclick="openDirectAdminInquiryModal()" title="Instant Inquiry (Direct WhatsApp & Email Alert to Admin)" aria-label="Open direct admin inquiry form"
       class="${sizeClass} rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-400 flex items-center justify-center text-slate-600 hover:text-emerald-600 shadow-sm transition cursor-pointer">
      <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.299.045-.677.063-1.092-.069-.252-.08-.575-.187-.988-.365-1.739-.751-2.874-2.502-2.961-2.617-.087-.116-.708-.94-.708-1.793s.448-1.273.607-1.446c.159-.173.346-.217.462-.217l.332.006c.106.005.249-.04.39.298.144.347.491 1.2.534 1.287.043.087.072.188.014.304-.058.116-.087.188-.173.289l-.26.304c-.087.086-.177.18-.076.354.101.174.449.741.964 1.201.662.591 1.221.774 1.394.86s.274.072.376-.043c.101-.116.433-.506.549-.68.116-.173.231-.145.39-.087s1.011.477 1.184.564.289.13.332.202c.045.072.045.419-.1.824z"/></svg>
    </button>
  `;
}

function ensureDirectAdminInquiryDialog() {
  let dlg = document.getElementById('direct-admin-inquiry-dialog');
  if (dlg) return dlg;

  dlg = document.createElement('dialog');
  dlg.id = 'direct-admin-inquiry-dialog';
  dlg.setAttribute('aria-labelledby', 'direct-admin-inquiry-title');
  dlg.className = 'p-0 rounded-3xl border border-slate-200 bg-white text-slate-900 shadow-2xl w-[92vw] max-w-lg backdrop:bg-slate-950/60 backdrop:backdrop-blur-sm m-auto';
  dlg.innerHTML = `
    <div class="p-6 sm:p-7 space-y-4">
      <div class="flex items-start justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <p class="text-[11px] font-mono uppercase tracking-widest text-emerald-700 font-bold">Direct ERP &amp; Admin WhatsApp Alert</p>
          <h3 id="direct-admin-inquiry-title" class="text-lg font-extrabold text-slate-900 mt-0.5">Instant Engineering &amp; Sales Connect</h3>
          <p class="text-xs text-slate-500 mt-0.5">Your message is logged in our ERP and sent straight to our admin WhatsApp &amp; email desk — no external WhatsApp Web redirect required.</p>
        </div>
        <button type="button" id="direct-inq-close" aria-label="Close dialog" class="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center text-sm font-bold">&times;</button>
      </div>
      <div id="direct-inq-banner" class="hidden rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs text-emerald-800 font-medium"></div>
      <form id="direct-inq-form" class="space-y-3">
        <input type="text" id="direct-inq-hp" tabindex="-1" autocomplete="off" class="hidden" aria-hidden="true" />
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="direct-inq-name" class="block text-xs font-semibold text-slate-700 mb-1">Full Name *</label>
            <input id="direct-inq-name" type="text" required autocomplete="name" placeholder="Your name"
                   class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
          </div>
          <div>
            <label for="direct-inq-phone" class="block text-xs font-semibold text-slate-700 mb-1">Mobile / WhatsApp No *</label>
            <input id="direct-inq-phone" type="tel" required autocomplete="tel" placeholder="+91 98XXXXXXXX"
                   class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
          </div>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label for="direct-inq-company" class="block text-xs font-semibold text-slate-700 mb-1">Company</label>
            <input id="direct-inq-company" type="text" autocomplete="organization" placeholder="Company name"
                   class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
          </div>
          <div>
            <label for="direct-inq-email" class="block text-xs font-semibold text-slate-700 mb-1">Email (optional)</label>
            <input id="direct-inq-email" type="email" autocomplete="email" placeholder="name@company.com"
                   class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500" />
          </div>
        </div>
        <div>
          <label for="direct-inq-msg" class="block text-xs font-semibold text-slate-700 mb-1">Requirement / Message *</label>
          <textarea id="direct-inq-msg" rows="3" required placeholder="Tell us the valve type, NPS size, pressure class, quantity, or question..."
                    class="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500"></textarea>
        </div>
        <div class="flex items-center justify-end gap-2.5 pt-1">
          <button type="button" id="direct-inq-cancel" class="px-4 py-2.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold">Cancel</button>
          <button type="submit" id="direct-inq-submit" class="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-sm">Send Instant Alert to Admin</button>
        </div>
      </form>
    </div>
  `;
  document.body.appendChild(dlg);

  const closeDlg = () => { if (typeof dlg.close === 'function') dlg.close(); };
  dlg.querySelector('#direct-inq-close')?.addEventListener('click', closeDlg);
  dlg.querySelector('#direct-inq-cancel')?.addEventListener('click', closeDlg);
  dlg.addEventListener('click', evt => {
    if (evt.target === dlg) closeDlg();
  });

  const form = dlg.querySelector('#direct-inq-form');
  form?.addEventListener('submit', async evt => {
    evt.preventDefault();
    const btn = dlg.querySelector('#direct-inq-submit');
    const banner = dlg.querySelector('#direct-inq-banner');
    const orig = btn ? btn.textContent : '';
    const name = (dlg.querySelector('#direct-inq-name')?.value || '').trim();
    const phone = (dlg.querySelector('#direct-inq-phone')?.value || '').trim();
    const company = (dlg.querySelector('#direct-inq-company')?.value || '').trim();
    const email = (dlg.querySelector('#direct-inq-email')?.value || '').trim();
    const message = (dlg.querySelector('#direct-inq-msg')?.value || '').trim();
    const hp = dlg.querySelector('#direct-inq-hp')?.value || '';

    if (btn) { btn.disabled = true; btn.textContent = 'Sending Alert...'; }
    if (banner) banner.classList.add('hidden');
    try {
      const pageSlug = (window.location.pathname || '').split('/').pop() || 'home';
      const res = await submitPublicEnquiry('/api/public/showcase/rfq', {
        name,
        company,
        email,
        phone,
        cityState: '',
        productSeries: 'Direct Instant Inquiry',
        npsSize: '',
        pressureClass: '',
        bodyMaterial: '',
        quantity: '',
        subject: `Instant Inquiry (${pageSlug})`,
        message,
        sourcePage: pageSlug,
        whatsappInitiated: true,
        websiteUrl: hp
      });
      const refNo = res?.enquiryNo || '';
      if (banner) {
        banner.textContent = refNo
          ? `Delivered to Admin WhatsApp & Email • Reference: ${refNo}. Our sales engineer will contact ${phone} shortly.`
          : 'Alert sent directly to our Admin team.';
        banner.classList.remove('hidden');
      }
      showToast(refNo ? `Alert Sent • ${refNo}` : 'Alert Sent', 'Your message was delivered directly to Admin WhatsApp & Email.', 'success');
      form.reset();
    } catch (err) {
      showToast('Unable to Send Right Now', err?.message || 'Could not reach ERP server right now. Please try again or call our desk.', 'error');
    } finally {
      if (btn) { btn.disabled = false; btn.textContent = orig; }
    }
  });

  return dlg;
}

function openDirectAdminInquiryModal() {
  const dlg = ensureDirectAdminInquiryDialog();
  const banner = dlg.querySelector('#direct-inq-banner');
  if (banner) banner.classList.add('hidden');
  if (typeof dlg.showModal === 'function') {
    if (!dlg.open) dlg.showModal();
    dlg.querySelector('#direct-inq-name')?.focus();
  } else {
    window.location.href = 'contact.html';
  }
}

let currentModalRating = 5;

function openFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

function closeFeedbackModal() {
  const modal = document.getElementById('feedback-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

function setModalRating(num) {
  currentModalRating = num;
  document.querySelectorAll('.modal-star').forEach((btn, idx) => {
    if (idx + 1 === num) {
      btn.className = 'modal-star p-2 rounded-xl bg-amber-500/20 text-amber-500 border border-amber-400 text-sm font-bold';
    } else {
      btn.className = 'modal-star p-2 rounded-xl bg-slate-100 text-slate-500 border border-slate-300 text-sm font-bold';
    }
  });
}

async function handleQuickFeedbackSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name = (document.getElementById('modal-fb-name')?.value || 'Valued Client').trim();
  const msg = (document.getElementById('modal-fb-msg')?.value || '').trim();
  const submitBtn = form?.querySelector('button[type="submit"]');
  const originalText = submitBtn ? submitBtn.textContent : '';
  if (submitBtn) {
    submitBtn.disabled = true;
    submitBtn.textContent = 'Submitting...';
  }
  try {
    const res = await submitPublicEnquiry('/api/public/showcase/feedback', {
      name,
      company: '',
      email: '',
      rating: currentModalRating,
      message: msg,
      sourcePage: (window.location.pathname || '').split('/').pop() || 'quick-feedback',
      websiteUrl: ''
    });
    closeFeedbackModal();
    const refTag = res && res.enquiryNo ? ` (${res.enquiryNo})` : '';
    showToast('Feedback Recorded' + refTag, `Thank you, ${name}! Your ${currentModalRating}-star feedback has been sent to our ERP team.`, 'success');
    if (form) form.reset();
  } catch (err) {
    showToast('Submission Delayed', err?.message || 'Unable to reach server right now. Please try again or visit the Contact page.', 'error');
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.textContent = originalText;
    }
  }
}

function initializeSharedPageElements() {
  const headerIcons = document.getElementById('header-social-icons');
  if (headerIcons) headerIcons.innerHTML = renderSocialIconsHTML('w-8 h-8');

  const mobileIcons = document.getElementById('mobile-social-icons');
  if (mobileIcons) mobileIcons.innerHTML = renderSocialIconsHTML('w-8 h-8');

  const footerIcons = document.getElementById('footer-social-icons');
  if (footerIcons) footerIcons.innerHTML = renderSocialIconsHTML('w-9 h-9');

  const floatingWa = document.getElementById('floating-whatsapp-btn');
  if (floatingWa) {
    floatingWa.href = '#';
    floatingWa.removeAttribute('target');
    floatingWa.removeAttribute('rel');
    floatingWa.title = 'Instant Inquiry — Direct WhatsApp & Email Alert to Admin';
    floatingWa.addEventListener('click', evt => {
      evt.preventDefault();
      openDirectAdminInquiryModal();
    });
  }

  const footerMap = document.getElementById('footer-map-link');
  if (footerMap) footerMap.href = SITE_CONFIG.googleMapsUrl;

  const footerAddr = document.getElementById('footer-address-text');
  if (footerAddr) footerAddr.textContent = SITE_CONFIG.address;

  const footerPhone = document.getElementById('footer-phone-link');
  if (footerPhone) {
    footerPhone.href = 'tel:' + SITE_CONFIG.phoneRaw;
    footerPhone.textContent = SITE_CONFIG.phoneDisplay;
  }

  const footerEmail = document.getElementById('footer-email-link');
  if (footerEmail) {
    footerEmail.href = 'mailto:' + SITE_CONFIG.email;
    footerEmail.textContent = SITE_CONFIG.email;
  }
}
