/**
 * Single source of truth for route metadata, canonicals, Open Graph / Twitter tags,
 * JSON-LD structured data, and lightweight static HTML fallback content for prerendering.
 */

export const SITE_ORIGIN = 'https://www.rainbowpolypack.com';

export const LOGO_URL = `${SITE_ORIGIN}/assets/optimized/icon-rp-512.png`;
export const LOGO_WIDTH = 512;
export const LOGO_HEIGHT = 512;
export const OG_IMAGE = `${SITE_ORIGIN}/assets/optimized/og-logo.png`;
export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

export const COMPANY_INFO = {
  name: 'Rainbow Polypack',
  legalName: 'Rainbow Polypack Private Limited',
  alternateName: [
    'Rainbow Polypack Pvt. Ltd.',
    'Rainbow Poly Pack',
    'Rainbow Polypack Gujarat',
    'Rainbow Polyplast',
    'Rainbow Polypack Ahmedabad',
    'Rainbow PET',
    'Rainbow Poly',
  ],
  email: 'info@rainbowpolypack.com',
  telephone: '+91 87358 17667',
  headOffice: {
    streetAddress: 'A/602, Salister, Bh. Rajpath Club, Rajpath-Rangoli Road, Bodakdev',
    addressLocality: 'Ahmedabad',
    addressRegion: 'Gujarat',
    postalCode: '380054',
    addressCountry: 'IN',
    full: 'A/602, Salister, Bh. Rajpath Club, Rajpath-Rangoli Road, Bodakdev, Ahmedabad-380054, Gujarat',
  },
  factory: {
    streetAddress:
      'Plot No. B-1/1, Dharti Apollo Industrial Park, Chhatral',
    addressLocality: 'Gandhinagar',
    addressRegion: 'Gujarat',
    postalCode: '382729',
    addressCountry: 'IN',
    full: 'Plot No. B-1/1, Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729',
  },
  areaServed: [
    'Ahmedabad',
    'Chhatral',
    'Kalol',
    'Gandhinagar',
    'Santej',
    'Rakanpur',
    'Changodar',
    'Sanand',
    'Odhav',
    'Naroda',
    'Mehsana',
    'Kadi',
    'Palanpur',
    'Surat',
    'Vadodara',
    'Rajkot',
    'Vapi',
    'Gujarat',
    'India',
  ],
  sameAs: [
    'https://www.linkedin.com/company/rainbow-polypack/',
    'https://www.instagram.com/rainbowpolypack/',
    'https://x.com/Rainbowpolypack',
    'https://share.google/04f4z2t1hMWEV6C8B',
    'https://www.justdial.com/Ahmedabad/Rainbow-Polypack-Pvt-Ltd-Bodakdev/079PXX79-XX79-260926085825-W6P9_BZDET',
  ],
};

// Sitelinks navigation preserved in exact order for Google sitelinks / ItemList schema.
export const SITELINKS_NAV = [
  {
    name: 'About Us',
    path: '/about',
    description:
      "Rainbow Group's 35+ year heritage behind Rainbow Polypack in Chhatral, Kalol near Ahmedabad, Gujarat.",
  },
  {
    name: 'Products',
    path: '/products',
    description:
      'PET preforms by neck finish: CTC 29/21mm, 26/22 short neck, 73mm and 82mm wide-mouth, plus 3.2g HDPE caps.',
  },
  {
    name: 'Sustainability',
    path: '/sustainability',
    description:
      "0% runner waste with 100% hot runner moulds and made-to-order food-grade rPET blends for India's FY 2025-26 to 2028-29 EPR schedule.",
  },
  {
    name: 'Manufacturing',
    path: '/manufacturing',
    description:
      '100% hot runner moulds with polariscope and thickness checks for consistent virgin PET preforms.',
  },
  {
    name: 'Enquiry',
    path: '/enquiry',
    description:
      'Request a quote or 48-hour CTC 29/21mm trial sample box from our Chhatral, Gujarat plant.',
  },
];

// Primary navigation links rendered inside prerendered fallback HTML.
export const PRERENDER_NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'Products', path: '/products' },
  { label: 'CTC 29/21mm Preforms', path: '/ctc-29-21mm-preforms' },
  { label: 'Sustainability', path: '/sustainability' },
  { label: 'Manufacturing', path: '/manufacturing' },
  { label: 'Enquiry', path: '/enquiry' },
];

export const SEO_ROUTES = [
  {
    path: '/',
    pageType: 'WebPage',
    title: 'PET Preform Manufacturer Ahmedabad | Rainbow Polypack',
    description:
      'PET preform manufacturer in Ahmedabad & Chhatral, Gujarat. CTC 29/21mm oil bottle preforms (15g, 22.5g, 24g, 26g), water preforms & HDPE caps.',
    canonical: `${SITE_ORIGIN}/`,
    priority: '1.0',
    changefreq: 'weekly',
    h1: 'Premium PET Preform Manufacturing',
    fallbackSummary:
      'CTC 29/21mm oil bottle PET preforms made in Chhatral, near Ahmedabad. We also supply water preforms, wide-mouth SKUs, and matching HDPE caps across India.',
    specs: [
      'CTC 29/21mm Oil Bottle PET Preforms: 15g, 22.5g, 24g, 26g',
      'Other series: 26/22 water bottle preforms (6.6g, 10.2g), 82mm (60g), 73mm (26g, 29g, 34g), and 3.2g CTC 29/21mm HDPE oil bottle caps',
      'Polariscope, thickness, and routine visual checks',
      'Trial Sample Box: 5 pcs each of 15g, 22.5g, 24g, 26g CTC 29/21mm preforms dispatched in 48 hours',
    ],
    breadcrumbs: [],
    faqs: [
      {
        question: 'What is your minimum order quantity (MOQ)?',
        answer:
          'MOQ varies by neck finish, weight, resin selection, and delivery city. Call +91 87358 17667 or email info@rainbowpolypack.com with your SKU and requirement for current pack quantities and pricing.',
      },
      {
        question: 'Which weights do you offer in CTC 29/21mm oil bottle PET preforms?',
        answer:
          '15g for 250ml to 500ml bottles, 22.5g and 24g for 1000ml (1L) bottles, and 26g for premium 1000ml (1L) bottles. All four suit cooking and edible oils, syrups, honey, and soy sauce and pair with our 3.2g HDPE caps.',
      },
      {
        question: 'Are these suitable as 500ml and 1 litre cooking oil bottle preforms?',
        answer:
          'Yes. Our CTC 29/21mm oil preforms are widely used for 250ml, 500ml, and 1 litre (1L) edible and cooking oil bottles including groundnut, sunflower, mustard, and cottonseed oil, paired with matching 3.2g HDPE oil bottle caps.',
      },
      {
        question: 'Where are you located and which areas do you serve?',
        answer:
          'Our factory is at Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729, with our head office in Bodakdev, Ahmedabad. We supply across Ahmedabad, Gandhinagar, Kalol, Sanand, Mehsana, Kadi, Surat, Vadodara, Rajkot, and pan-India.',
      },
      {
        question: 'How quickly can I get samples for line trials?',
        answer:
          'Our Trial Sample Box holds 5 pieces each of the 15g, 22.5g, 24g, and 26g CTC 29/21mm preforms and dispatches within 48 hours from Chhatral, Gujarat. For other neck sizes or caps, mention the SKU in your enquiry.',
      },
    ],
    productSchema: null,
  },
  {
    path: '/ctc-29-21mm-preforms',
    pageType: 'WebPage',
    title: 'CTC 29/21mm Oil Bottle PET Preforms | Rainbow Polypack',
    description:
      '15g, 22.5g, 24g & 26g CTC 29/21mm oil bottle PET preforms for 500ml & 1L edible oil, syrup, honey & soy sauce bottles. Gujarat supply, 48-hr samples.',
    canonical: `${SITE_ORIGIN}/ctc-29-21mm-preforms`,
    priority: '0.95',
    changefreq: 'weekly',
    h1: 'CTC 29/21mm PET Preforms',
    fallbackSummary:
      'Hot runner CTC 29/21mm oil bottle PET preforms in 15g, 22.5g, 24g, and 26g for cooking and edible oil, syrup, honey, and soy sauce bottles. Dispatched from Chhatral near Ahmedabad with 48-hour trial samples.',
    specs: [
      '15g: 250ml to 500ml (Edible Oils, Syrups, Honey, Soy Sauce)',
      '22.5g: 1000ml / 1L (Edible Oils, Syrups, Honey, Soy Sauce)',
      '24g: 1000ml / 1L (Edible Oils, Syrups, Honey, Soy Sauce)',
      '26g: 1000ml / 1L premium (Edible Oils, Syrups, Honey, Soy Sauce)',
      '100% Virgin PET on 100% Hot Runner Moulds (rPET blends on request)',
      'Polariscope, thickness, and routine visual checks',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: 'CTC 29/21mm Preforms', path: '/ctc-29-21mm-preforms' },
    ],
    faqs: [
      {
        question: 'What does CTC 29/21mm mean?',
        answer:
          '29/21mm refers to the neck finish geometry: approximately 29mm outer diameter and 21mm inner opening, paired with CTC closure threading built for smooth pouring of cooking oils and viscous liquids.',
      },
      {
        question: 'Can these be used as 1 litre and 500ml edible oil bottle preforms?',
        answer:
          'Yes. 15g suits 250ml to 500ml bottles while 22.5g, 24g, and 26g suit 1000ml (1L) bottles for groundnut, sunflower, mustard, cottonseed, and other cooking or edible oils, as well as syrups, honey, and soy sauce.',
      },
      {
        question: 'What is the difference between 24g and 26g CTC 29/21mm preforms?',
        answer:
          'Both suit 1000ml (1L) bottles. The 24g preform balances cost and rigidity for standard 1L lines, while the 26g preform gives a firmer, heavier feel for premium packs.',
      },
      {
        question: 'Do you supply matching caps for CTC 29/21mm oil bottle preforms?',
        answer:
          'Yes. We supply 3.2g HDPE oil bottle caps sized for the CTC 29/21mm neck finish so you can coordinate both items in one order.',
      },
      {
        question: 'What checks are done before dispatch?',
        answer:
          'Batches undergo polariscope inspection, thickness checks, and standard visual checks before packing.',
      },
      {
        question: 'How do I get samples or enquire about rPET blends?',
        answer:
          "Our Trial Sample Box (5 pcs each of 15g, 22.5g, 24g, and 26g) dispatches within 48 hours from Chhatral, Gujarat. Made-to-order food-grade rPET blends can also be discussed for FY 2025-26 to 2028-29 EPR requirements.",
      },
    ],
    productSchema: {
      name: 'CTC 29/21mm PET Preforms (15g, 22.5g, 24g, 26g)',
      description:
        'Hot runner CTC 29/21mm oil bottle PET preforms in 15g, 22.5g, 24g, and 26g weights for edible oils, syrups, honey, and soy sauce bottles.',
      image: `${SITE_ORIGIN}/assets/optimized/ctc-neck-image.webp`,
      category: 'PET Preforms',
      material: '100% Virgin PET (rPET blends on request)',
      properties: [
        { name: 'Neck Finish', value: 'CTC 29/21mm' },
        { name: 'Available Weights', value: '15g, 22.5g, 24g, 26g' },
        { name: 'Bottle Capacities', value: '250ml to 500ml (15g), 1000ml / 1L (22.5g, 24g, 26g)' },
        { name: 'Applications', value: 'Edible Oils, Syrups, Honey, Soy Sauce' },
        { name: 'Tooling', value: '100% Hot Runner Moulds' },
      ],
    },
  },
  {
    path: '/products',
    pageType: 'CollectionPage',
    title: 'Products | Rainbow Polypack',
    description:
      'Browse PET bottle preforms by neck finish: CTC 29/21mm oil preforms (15g to 26g), 26/22 water preforms, 73mm & 82mm wide-mouth, plus 3.2g oil bottle caps.',
    canonical: `${SITE_ORIGIN}/products`,
    priority: '0.9',
    changefreq: 'weekly',
    h1: 'PET Preforms & HDPE Caps',
    fallbackSummary:
      'Explore our PET preform range by neck finish, along with matching 3.2g HDPE caps for CTC 29/21mm bottles.',
    specs: [
      'CTC 29/21mm PET Preforms: 15g, 22.5g, 24g, 26g',
      '26/22 Short Neck PET Preforms: 6.6g, 10.2g',
      '82mm Wide-Mouth PET Preforms: 60g',
      '73mm Wide-Mouth PET Preforms: 26g, 29g, 34g',
      'CTC 29/21mm HDPE Caps & Closures: 3.2g',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
    ],
    faqs: [
      {
        question: 'How do I choose the right PET preform weight for my bottle?',
        answer:
          'Preform weight depends on bottle capacity, required wall strength, and neck finish. In our CTC 29/21mm oil preform range, 15g suits 250ml to 500ml bottles while 22.5g, 24g, and 26g suit 1000ml (1L) bottles.',
      },
      {
        question: 'Which neck finish fits edible oil versus drinking water bottles?',
        answer:
          'CTC 29/21mm preforms are built for edible oils, syrups, honey, and soy sauce, while 26/22 short neck preforms (6.6g and 10.2g) are lightweight options for small-pack drinking water bottles.',
      },
      {
        question: 'Do you supply matching caps along with PET preforms?',
        answer:
          'Yes. We supply 3.2g HDPE oil bottle caps sized for CTC 29/21mm PET preforms so you can source preforms and closures together.',
      },
    ],
    productSchema: null,
  },
  {
    path: '/about',
    pageType: 'AboutPage',
    title: 'About Us | Rainbow Polypack',
    description:
      "Rainbow Group's 35+ year heritage behind Rainbow Polypack in Chhatral, Kalol near Ahmedabad, Gujarat.",
    canonical: `${SITE_ORIGIN}/about`,
    priority: '0.85',
    changefreq: 'monthly',
    h1: '35+ Years of Rainbow Group Heritage in Polymer Packaging',
    fallbackSummary:
      "Rainbow Polypack builds on the Rainbow Group's 35+ year heritage across spice and commodity exports, confectionery manufacturing, and polymer packaging. Operating from Plot No. B-1/1, Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729 with our head office in Bodakdev, Ahmedabad.",
    specs: [
      'Head Office: A/602, Salister, Bh. Rajpath Club, Rajpath-Rangoli Road, Bodakdev, Ahmedabad-380054, Gujarat',
      'Factory: Plot No. B-1/1, Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'About Us', path: '/about' },
    ],
    faqs: [],
    productSchema: null,
  },
  {
    path: '/manufacturing',
    pageType: 'WebPage',
    title: 'Manufacturing | Rainbow Polypack',
    description:
      'Hot runner injection moulded PET preform manufacturing in Chhatral, Gujarat with polariscope & thickness checks for oil and water bottle preforms.',
    canonical: `${SITE_ORIGIN}/manufacturing`,
    priority: '0.85',
    changefreq: 'monthly',
    h1: 'Manufacturing Process & Quality Checks',
    fallbackSummary:
      'Standard virgin PET preforms are injection moulded on 100% hot runner moulds for ISBM stretch blow moulding, supported by polariscope and thickness checks before dispatch.',
    specs: [
      '100% Hot Runner Moulds (0% runner waste)',
      'Polariscope stress inspection',
      'Wall-thickness and routine visual checks',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Manufacturing', path: '/manufacturing' },
    ],
    faqs: [
      {
        question: 'What is the difference between hot runner and cold runner PET preforms?',
        answer:
          'Hot runner moulds keep molten resin inside heated channels right to the gate, eliminating solid runner scrap (0% runner waste) and supporting cleaner gate finishes and steadier clarity than cold runner systems.',
      },
      {
        question: 'What is a PET preform used for?',
        answer:
          'A PET preform is an injection moulded test-tube-shaped intermediate part that bottlers reheat and stretch blow mould (ISBM) into finished plastic bottles for edible oil, drinking water, syrups, honey, and other liquids.',
      },
      {
        question: 'What quality checks are performed before dispatch?',
        answer:
          'Batches undergo polariscope inspection, wall-thickness checks, and routine visual checks before packing.',
      },
    ],
    productSchema: null,
  },
  {
    path: '/sustainability',
    pageType: 'WebPage',
    title: 'Sustainability | Rainbow Polypack',
    description:
      '0% runner waste hot runner PET moulding & made-to-order food-grade rPET preform blends supporting India FY 2025-26 to 2028-29 EPR requirements.',
    canonical: `${SITE_ORIGIN}/sustainability`,
    priority: '0.8',
    changefreq: 'monthly',
    h1: '0% Runner Waste & Food-Grade rPET Readiness',
    fallbackSummary:
      "We reduce moulding scrap with 100% hot runner moulds and supply made-to-order food-grade recycled PET (rPET) preform blends for India's FY 2025-26 to 2028-29 EPR timeline.",
    specs: [
      '0% runner waste on 100% hot runner moulds',
      'Made-to-order food-grade rPET blends on request',
      'Support for FY 2025-26 to 2028-29 EPR planning',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sustainability', path: '/sustainability' },
    ],
    faqs: [
      {
        question: "Do you supply recycled PET (rPET) preforms for India's EPR targets?",
        answer:
          'Yes, we offer made-to-order food-grade rPET preform blends for brands planning around the phased Plastic Waste Management EPR rollout from FY 2025-26 through 2028-29. Availability and lead times are confirmed per batch.',
      },
      {
        question: 'Can rPET blends be used for food and edible oil bottles?',
        answer:
          'Food-contact applications require food-grade certified recycled PET resin that meets applicable regulatory requirements. We review resin sourcing and blend suitability with your team upfront before scheduling production.',
      },
      {
        question: 'Are rPET preforms kept in stock as a standing catalog item?',
        answer:
          'Our standing catalog runs on 100% virgin PET for consistent optical clarity and supply stability. Food-grade rPET blends are run as made-to-order production batches aligned with your volume and resin availability.',
      },
    ],
    productSchema: null,
  },
  {
    path: '/26-22-short-neck-preforms',
    pageType: 'WebPage',
    title: '26/22 Short Neck Water Preforms | Rainbow Polypack',
    description:
      'Lightweight 6.6g & 10.2g 26/22 short neck water bottle PET preforms for 150ml to 500ml drinking water bottles, supplied across Gujarat and India.',
    canonical: `${SITE_ORIGIN}/26-22-short-neck-preforms`,
    priority: '0.8',
    changefreq: 'monthly',
    h1: '26/22 Short Neck PET Preforms',
    fallbackSummary:
      'Lightweight 6.6g and 10.2g 26/22 short neck PET preforms for small-pack drinking water bottles, supplied across Gujarat and India.',
    specs: [
      '6.6g: 150ml to 250ml drinking water bottles',
      '10.2g: 250ml to 500ml drinking water bottles',
      '100% Virgin PET (rPET blends on request)',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: '26/22 Short Neck Preforms', path: '/26-22-short-neck-preforms' },
    ],
    faqs: [
      {
        question: 'Which water bottle sizes match 6.6g and 10.2g preforms?',
        answer:
          '6.6g fits 150ml to 250ml drinking water bottles, and 10.2g fits 250ml to 500ml bottles.',
      },
      {
        question: 'How can I request pricing or samples?',
        answer:
          'Share your required weight (6.6g or 10.2g), monthly volume, and delivery city via our Enquiry page or WhatsApp.',
      },
      {
        question: 'Are food-grade rPET blends available?',
        answer:
          'Made-to-order food-grade rPET blends can be reviewed on request. Share your specs with our team to check lead time.',
      },
    ],
    productSchema: {
      name: '26/22 Short Neck PET Preforms (6.6g, 10.2g)',
      description:
        'Lightweight 6.6g and 10.2g 26/22 short neck PET preforms for 150ml to 500ml drinking water bottles.',
      image: `${SITE_ORIGIN}/assets/optimized/26-22-short-neck-preform.webp`,
      category: 'PET Preforms',
      material: '100% Virgin PET (rPET blends on request)',
      properties: [
        { name: 'Neck Finish', value: '26/22 Short Neck' },
        { name: 'Available Weights', value: '6.6g, 10.2g' },
        { name: 'Bottle Capacities', value: '150ml to 250ml (6.6g), 250ml to 500ml (10.2g)' },
        { name: 'Application', value: 'Water' },
      ],
    },
  },
  {
    path: '/82mm-wide-mouth-preforms',
    pageType: 'WebPage',
    title: '82mm Wide-Mouth PET Preform (60g) | Rainbow Polypack',
    description:
      '60g 82mm wide-mouth clear PET preforms supplied in Ahmedabad, Gujarat & pan-India. Share container specs to confirm fit and bulk pricing.',
    canonical: `${SITE_ORIGIN}/82mm-wide-mouth-preforms`,
    priority: '0.75',
    changefreq: 'monthly',
    h1: '82mm Wide-Mouth PET Preforms',
    fallbackSummary:
      '60g 82mm wide-mouth PET preforms supplied through Rainbow Polypack. Share your container specs to confirm application fit.',
    specs: [
      'Neck Finish: 82mm Wide-Mouth',
      'Weight: 60g',
      'Usage: On Request (consult our team)',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: '82mm Wide-Mouth Preforms', path: '/82mm-wide-mouth-preforms' },
    ],
    faqs: [
      {
        question: 'Which container sizes fit the 60g 82mm preform?',
        answer:
          'Usage is listed as On Request because fitment depends on your specific mould design and closure. Share your container specs so our team can confirm.',
      },
      {
        question: 'What should I include in an enquiry?',
        answer:
          'Include your target container dimensions, intended fill product, closure details, estimated volume, and delivery city.',
      },
      {
        question: 'Do you supply across Gujarat and other states?',
        answer: 'Yes. We coordinate supply from Ahmedabad and Chhatral across Gujarat and pan-India.',
      },
    ],
    productSchema: {
      name: '82mm Wide-Mouth PET Preforms (60g)',
      description: '60g 82mm wide-mouth PET preform supplied by Rainbow Polypack. Usage on request.',
      image: `${SITE_ORIGIN}/assets/optimized/82mm-wide-mouth-preform.webp`,
      category: 'Wide-Mouth PET Preforms',
      material: '100% Virgin PET',
      properties: [
        { name: 'Neck Finish', value: '82mm Wide-Mouth' },
        { name: 'Available Weight', value: '60g' },
        { name: 'Usage', value: 'On Request' },
      ],
    },
  },
  {
    path: '/73mm-wide-mouth-preforms',
    pageType: 'WebPage',
    title: '73mm Wide-Mouth PET Preforms | Rainbow Polypack',
    description:
      '73mm wide-mouth PET preforms in 26g, 29g & 34g supplied from Gujarat across India. Request bulk quotes and container fitment review.',
    canonical: `${SITE_ORIGIN}/73mm-wide-mouth-preforms`,
    priority: '0.75',
    changefreq: 'monthly',
    h1: '73mm Wide-Mouth PET Preforms',
    fallbackSummary:
      '73mm wide-mouth PET preforms available in 26g, 29g, and 34g weights. Consult our team to match the right weight to your container.',
    specs: [
      'Neck Finish: 73mm Wide-Mouth',
      'Weights: 26g, 29g, 34g',
      'Usage: On Request (consult our team)',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: '73mm Wide-Mouth Preforms', path: '/73mm-wide-mouth-preforms' },
    ],
    faqs: [
      {
        question: 'How do I pick between 26g, 29g, and 34g?',
        answer:
          'Share your mould design and required container strength with our team so we can recommend the most suitable weight for trial.',
      },
      {
        question: 'Are fixed bottle capacities listed for 73mm preforms?',
        answer:
          'No. Usage is listed as On Request so every buyer confirms fit against their actual tooling before ordering.',
      },
      {
        question: 'Can I request food-grade rPET blends?',
        answer:
          'Yes, made-to-order food-grade rPET blends can be discussed on request depending on resin availability and order volume.',
      },
    ],
    productSchema: {
      name: '73mm Wide-Mouth PET Preforms (26g, 29g, 34g)',
      description:
        '73mm wide-mouth PET preforms in 26g, 29g, and 34g weights supplied by Rainbow Polypack. Usage on request.',
      image: `${SITE_ORIGIN}/assets/optimized/73mm-wide-mouth-preform.webp`,
      category: 'Wide-Mouth PET Preforms',
      material: '100% Virgin PET',
      properties: [
        { name: 'Neck Finish', value: '73mm Wide-Mouth' },
        { name: 'Available Weights', value: '26g, 29g, 34g' },
        { name: 'Usage', value: 'On Request' },
      ],
    },
  },
  {
    path: '/ctc-29-21mm-hdpe-caps',
    pageType: 'WebPage',
    title: 'CTC 29/21mm HDPE Oil Bottle Caps (3.2g) | Rainbow Polypack',
    description:
      '3.2g HDPE oil bottle caps for CTC 29/21mm PET preforms, suited for 500ml & 1L edible oil, syrup, honey & soy sauce bottles across Gujarat.',
    canonical: `${SITE_ORIGIN}/ctc-29-21mm-hdpe-caps`,
    priority: '0.8',
    changefreq: 'monthly',
    h1: 'CTC 29/21mm HDPE Caps & Closures',
    fallbackSummary:
      '3.2g HDPE caps sized for CTC 29/21mm PET preforms, suited for edible oils, syrups, honey, and soy sauce bottles.',
    specs: [
      'Compatibility: CTC 29/21mm (15g, 22.5g, 24g, 26g)',
      'Weight: 3.2g',
      'Applications: Edible Oils, Syrups, Honey, Soy Sauce',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: 'CTC 29/21mm HDPE Caps', path: '/ctc-29-21mm-hdpe-caps' },
    ],
    faqs: [
      {
        question: 'Which preforms fit these 3.2g HDPE caps?',
        answer:
          'They fit our CTC 29/21mm neck finish preforms in 15g (250ml to 500ml), 22.5g (1L), 24g (1L), and 26g (1L premium).',
      },
      {
        question: 'Can I order caps together with preforms?',
        answer:
          'Yes. Mention your required cap quantity alongside your preform enquiry for combined coordination.',
      },
      {
        question: 'What should we check during trial?',
        answer:
          'Apply the cap on your blown bottle using your production capping line and verify fit and sealing with your target fill liquid.',
      },
    ],
    productSchema: {
      name: 'CTC 29/21mm HDPE Caps & Closures (3.2g)',
      description:
        '3.2g HDPE caps and closures sized for CTC 29/21mm PET bottles across edible oils, syrups, honey, and soy sauce.',
      image: `${SITE_ORIGIN}/assets/optimized/ctc-29-21mm-hdpe-cap.webp`,
      category: 'HDPE Caps & Closures',
      material: 'HDPE',
      properties: [
        { name: 'Neck Finish Compatibility', value: 'CTC 29/21mm' },
        { name: 'Weight', value: '3.2g' },
        { name: 'Applications', value: 'Edible Oils, Syrups, Honey, Soy Sauce' },
      ],
    },
  },
  {
    path: '/enquiry',
    pageType: 'ContactPage',
    title: 'Request Quote & Sample Box | Rainbow Polypack',
    description:
      'Get wholesale PET preform pricing or a 48-hour CTC 29/21mm oil preform sample box from Chhatral, Gujarat. Call +91 87358 17667.',
    canonical: `${SITE_ORIGIN}/enquiry`,
    priority: '0.85',
    changefreq: 'monthly',
    h1: 'Request a Quote or Trial Sample Box',
    fallbackSummary:
      'Share your neck finish, weight, and delivery city for pricing, or request our CTC 29/21mm Trial Sample Box (5 pcs each of 15g, 22.5g, 24g, and 26g). Email info@rainbowpolypack.com or call +91 87358 17667.',
    specs: [
      'Email: info@rainbowpolypack.com',
      'Phone: +91 87358 17667',
      'Factory: Plot No. B-1/1, Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729',
      'Head Office: A/602, Salister, Bh. Rajpath Club, Rajpath-Rangoli Road, Bodakdev, Ahmedabad-380054, Gujarat',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Enquiry', path: '/enquiry' },
    ],
    faqs: [],
    productSchema: null,
  },
  {
    path: '/privacy',
    pageType: 'WebPage',
    title: 'Privacy Policy | Rainbow Polypack',
    description:
      'How Rainbow Polypack handles enquiry, quote, sample request, and business contact details shared on rainbowpolypack.com.',
    canonical: `${SITE_ORIGIN}/privacy`,
    priority: '0.3',
    changefreq: 'yearly',
    h1: 'Privacy Policy',
    fallbackSummary:
      'This policy explains how Rainbow Polypack collects, uses, and protects enquiry details submitted through rainbowpolypack.com. Contact info@rainbowpolypack.com with questions.',
    specs: [],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Privacy Policy', path: '/privacy' },
    ],
    faqs: [],
    productSchema: null,
  },
  {
    path: '/terms',
    pageType: 'WebPage',
    title: 'Terms of Service | Rainbow Polypack',
    description:
      'Terms governing website use, sample requests, and B2B enquiries with Rainbow Polypack, Gujarat.',
    canonical: `${SITE_ORIGIN}/terms`,
    priority: '0.3',
    changefreq: 'yearly',
    h1: 'Terms of Service',
    fallbackSummary:
      'Commercial terms covering quotations, orders, and product enquiries with Rainbow Polypack.',
    specs: [],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Terms of Service', path: '/terms' },
    ],
    faqs: [],
    productSchema: null,
  },
  {
    path: '/edible-oil-pet-preforms',
    pageType: 'WebPage',
    title: 'Edible Oil Bottle PET Preforms Guide | Rainbow Polypack',
    description:
      'Choose 15g, 22.5g, 24g or 26g CTC 29/21mm oil bottle PET preforms for 250ml, 500ml & 1L cooking oil bottles with matched 3.2g HDPE caps in Gujarat.',
    canonical: `${SITE_ORIGIN}/edible-oil-pet-preforms`,
    priority: '0.88',
    changefreq: 'monthly',
    h1: 'Edible & Cooking Oil Bottle PET Preforms Guide',
    fallbackSummary:
      'Choose the right CTC 29/21mm oil bottle preform weight (15g, 22.5g, 24g, or 26g) for 250ml, 500ml, and 1 litre cooking oil, syrup, honey, and soy sauce bottles across Gujarat and India.',
    specs: [
      '15g CTC 29/21mm: 250ml to 500ml edible oil, syrup, honey, soy sauce bottles',
      '22.5g & 24g CTC 29/21mm: 1000ml (1L) cooking and edible oil bottles',
      '26g CTC 29/21mm: 1000ml (1L) premium edible oil bottles',
      'Matched 3.2g HDPE oil bottle caps',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: 'Edible Oil PET Preforms Guide', path: '/edible-oil-pet-preforms' },
    ],
    faqs: [
      {
        question: 'Which preform weight is used for a 1 litre cooking oil bottle?',
        answer:
          'In our CTC 29/21mm oil bottle preform range, 22.5g, 24g, and 26g all serve 1000ml (1L) edible and cooking oil bottles. 22.5g targets lighter packs, 24g is the balanced standard, and 26g gives a firmer premium wall feel.',
      },
      {
        question: 'Can the 15g CTC 29/21mm preform be used for 500ml oil bottles?',
        answer:
          'Yes. The 15g CTC 29/21mm preform is sized for 250ml to 500ml bottles across edible oils, syrups, honey, and soy sauce.',
      },
      {
        question: 'What oils are compatible with virgin PET CTC 29/21mm preforms?',
        answer:
          'Common applications include groundnut oil, sunflower oil, mustard oil, cottonseed oil, and blended cooking oils. We always recommend testing with your target oil and closure during line trials.',
      },
      {
        question: 'Do you supply matching caps for CTC 29/21mm oil bottles?',
        answer:
          'Yes. We offer 3.2g HDPE caps sized for the CTC 29/21mm neck finish so you can coordinate both items together.',
      },
    ],
    productSchema: null,
    lcpImage: '/assets/optimized/ctc-neck-image.webp',
    article: {
      headline: 'Edible & Cooking Oil Bottle PET Preforms Guide',
      image: `${SITE_ORIGIN}/assets/optimized/ctc-neck-image.webp`,
      imageTitle: 'CTC 29/21mm clear virgin PET preforms for edible and cooking oil bottles',
      dateModified: '2026-12-26',
    },
  },
  {
    path: '/rpet-preforms-india',
    pageType: 'WebPage',
    title: 'rPET Preforms & India EPR Guide | Rainbow Polypack',
    description:
      'Guide to recycled PET (rPET) preforms, virgin vs rPET blends & India FY 2025-26 to 2028-29 EPR planning for Gujarat and pan-India packaging buyers.',
    canonical: `${SITE_ORIGIN}/rpet-preforms-india`,
    priority: '0.85',
    changefreq: 'monthly',
    h1: 'rPET Preforms & India EPR Guide (FY 2025-26 to 2028-29)',
    fallbackSummary:
      'Practical overview of recycled PET (rPET) preforms, virgin vs. rPET trade-offs, and how brands across Gujarat and India can plan made-to-order food-grade rPET batches around phased EPR rules.',
    specs: [
      'Standing catalog: 100% virgin PET on 100% hot runner moulds',
      'Made-to-order: Food-grade rPET preform blends on request',
      'Covers FY 2025-26 to 2028-29 phased EPR planning notes',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Sustainability', path: '/sustainability' },
      { name: 'rPET & EPR Guide', path: '/rpet-preforms-india' },
    ],
    faqs: [
      {
        question: 'Does Rainbow Polypack supply food-grade rPET preforms in Gujarat and India?',
        answer:
          'Yes, we can run made-to-order food-grade rPET preform blends on request. Resin sourcing, minimum order quantity, and lead times are confirmed upfront for each batch.',
      },
      {
        question: 'Should I switch completely from virgin PET to rPET right away?',
        answer:
          'Most brands transition in phases as food-grade recycled resin availability stabilizes and EPR targets step up. Reviewing blend options early helps avoid last-minute scheduling delays.',
      },
      {
        question: 'How is quality checked on preform batches?',
        answer:
          'Batches undergo polariscope inspection, wall-thickness checks, and routine visual verification before packing.',
      },
      {
        question: 'Are exact EPR percentages fixed on this page?',
        answer:
          'No. MoEFCC, CPCB, and FSSAI update rules and timelines periodically, so confirm exact current obligations with your compliance team.',
      },
    ],
    productSchema: null,
    lcpImage: '/assets/optimized/rpet-recycling.webp',
    article: {
      headline: 'rPET Preforms & India EPR Guide (FY 2025-26 to 2028-29)',
      image: `${SITE_ORIGIN}/assets/optimized/rpet-recycling.webp`,
      imageTitle: 'Food-grade rPET recycling workflow for recycled PET bottle preforms in India',
      dateModified: '2026-12-29',
    },
  },
  {
    path: '/pet-preform-weight-guide',
    pageType: 'WebPage',
    title: 'PET Preform Weight & Neck Size Guide | Rainbow Polypack',
    description:
      'Compare CTC 29/21mm, 26/22 short neck, 73mm & 82mm PET preform weights, learn how neck codes work, and review a 5-point ISBM line trial checklist.',
    canonical: `${SITE_ORIGIN}/pet-preform-weight-guide`,
    priority: '0.85',
    changefreq: 'monthly',
    h1: 'PET Preform Weight & Neck Size Selection Guide',
    fallbackSummary:
      'Compare neck finishes, preform weights, and bottle applications across our catalog, learn how to read neck codes like 29/21mm and 26/22, and run a smooth ISBM line trial.',
    specs: [
      'CTC 29/21mm: 15g, 22.5g, 24g, 26g (edible oils, syrups, honey, soy sauce)',
      '26/22 Short Neck: 6.6g, 10.2g (packaged drinking water)',
      '73mm Wide-Mouth: 26g, 29g, 34g (usage on request)',
      '82mm Wide-Mouth: 60g (usage on request)',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      { name: 'Products', path: '/products' },
      { name: 'PET Preform Weight Guide', path: '/pet-preform-weight-guide' },
    ],
    faqs: [
      {
        question: 'How do I choose between lighter and heavier preform weights for the same bottle size?',
        answer:
          'Lighter weights (such as 22.5g vs. 24g or 26g for 1L oil bottles) reduce resin usage per bottle, while heavier weights provide firmer walls and a sturdier hand-feel. Always test both on your blow mould and retail handling chain.',
      },
      {
        question: 'Can I use a water bottle preform for edible oil?',
        answer:
          'Typically no. Water bottles generally use lighter short-neck finishes like 26/22, while edible oil bottles use wider pouring necks such as CTC 29/21mm with matched closures and heavier bottle weights.',
      },
      {
        question: 'Are fixed bottle sizes listed for 73mm and 82mm wide-mouth preforms?',
        answer:
          'No. Usage is confirmed on request after reviewing your blow-mould cavity drawing, closure, and end application.',
      },
      {
        question: 'Where do you dispatch trial samples from?',
        answer:
          'We dispatch from Chhatral, Gandhinagar (near Kalol and Ahmedabad), Gujarat, with 48-hour dispatch on the CTC 29/21mm Trial Sample Box.',
      },
    ],
    productSchema: null,
    lcpImage: '/assets/optimized/pet-preform-hero.webp',
    article: {
      headline: 'PET Preform Weight & Neck Size Selection Guide',
      image: `${SITE_ORIGIN}/assets/optimized/pet-preform-hero.webp`,
      imageTitle: 'Clear PET preform showing neck finish, wall profile, and base geometry',
      dateModified: '2026-12-26',
    },
  },
  {
    path: '/pet-preform-blow-molding-troubleshooting',
    pageType: 'WebPage',
    title: 'PET Preform Blow Molding Troubleshooting | Rainbow Polypack',
    description:
      'Simple shop-floor guide to fix 15 common PET bottle blowing defects: white marks, cloudy spots, off-center bottoms, soft walls, and weak necks. Printable A4.',
    canonical: `${SITE_ORIGIN}/pet-preform-blow-molding-troubleshooting`,
    priority: '0.88',
    changefreq: 'monthly',
    h1: 'PET Preform Blow Molding Troubleshooting Guide',
    fallbackSummary:
      'Most bottle defects come from oven heat, air pressure, or the preform itself. Look up 15 common PET blow molding problems, plain causes, simple fixes, and what to check on the preform.',
    specs: [
      '15 common two-stage PET blow molding defects grouped into Wall & Clarity, Base & Gate, Neck & Shoulder, and Strength & Sensory',
      'Plain shop-floor search, simple category tabs, and a clean printable A4 PDF layout',
    ],
    breadcrumbs: [
      { name: 'Home', path: '/' },
      {
        name: 'Troubleshooting',
        path: '/pet-preform-blow-molding-troubleshooting',
      },
    ],
    faqs: [
      {
        question: 'Why do PET bottles turn white or cloudy when blown?',
        answer:
          'White pearly marks mean the preform was stretched too cold (usually below 90°C). Chalky cloudy spots mean it got too hot in the oven (above 115°C). Adjusting lamp heat and cooling airflow clears both.',
      },
      {
        question: 'Why is the small dot on the bottom off-center?',
        answer:
          'Pre-blow air may be starting too early or too hard before the rod holds the tip in the middle. A stuck oven spinner or uneven preform wall thickness can also pull the bottom sideways.',
      },
      {
        question: 'How can I tell if a defect comes from my machine or the preform?',
        answer:
          'Turn a few suspect preforms 90 degrees or move them to another cavity. If the mark moves with the preform, check the batch. If it stays in the same spot, check that oven holder or mould.',
      },
      {
        question: 'Which preform weight works best for 1 litre oil bottles?',
        answer:
          'For 1000ml (1L) CTC 29/21mm oil bottles, 22.5g suits lighter retail packs and 24g works as the everyday standard. Choose 26g when you want stiffer sides and stronger stacking support.',
      },
    ],
    productSchema: null,
    article: {
      headline: 'PET Preform Blow Molding Troubleshooting Guide',
      image: `${SITE_ORIGIN}/assets/optimized/pet-preform-hero.webp`,
      imageTitle: 'PET preform diagnostic reference for two-stage reheat stretch blow molding',
      datePublished: '2026-12-29',
      dateModified: '2026-12-29',
    },
  },
];

export const SEO_ROUTES_BY_PATH = Object.fromEntries(
  SEO_ROUTES.map((route) => [route.path, route]),
);

const PRODUCT_CATALOG_ROUTES = SEO_ROUTES.filter((route) => route.productSchema !== null);

export function buildGraphForRoute(route) {
  const organizationId = `${SITE_ORIGIN}/#organization`;
  const websiteId = `${SITE_ORIGIN}/#website`;
  const navId = `${SITE_ORIGIN}/#sitenavigation`;
  const pageId = `${route.canonical}#webpage`;
  const breadcrumbId = `${route.canonical}#breadcrumb`;

  const hasPartItems = [
    ...SITELINKS_NAV.map((item) => ({
      '@type': 'WebPage',
      '@id': `${SITE_ORIGIN}${item.path}#webpage`,
      url: `${SITE_ORIGIN}${item.path}`,
      name: item.name,
      description: item.description,
    })),
    {
      '@type': 'WebPage',
      '@id': `${SITE_ORIGIN}/ctc-29-21mm-preforms#webpage`,
      url: `${SITE_ORIGIN}/ctc-29-21mm-preforms`,
      name: 'CTC 29/21mm Preforms',
      description:
        'CTC 29/21mm PET preforms in 15g, 22.5g, 24g, and 26g weights for edible oils, syrups, honey, and soy sauce.',
    },
  ];

  const organizationNode = {
    '@type': ['Organization', 'LocalBusiness', 'Manufacturer'],
    '@id': organizationId,
    name: COMPANY_INFO.name,
    legalName: COMPANY_INFO.legalName,
    alternateName: COMPANY_INFO.alternateName,
    url: `${SITE_ORIGIN}/`,
    logo: {
      '@type': 'ImageObject',
      url: LOGO_URL,
      width: LOGO_WIDTH,
      height: LOGO_HEIGHT,
    },
    image: OG_IMAGE,
    description:
      'PET preform manufacturer in Chhatral, Kalol, Gandhinagar near Ahmedabad, Gujarat, offering CTC 29/21mm preforms and packaging closures.',
    telephone: COMPANY_INFO.telephone,
    email: COMPANY_INFO.email,
    hasMap: 'https://share.google/04f4z2t1hMWEV6C8B',
    address: {
      '@type': 'PostalAddress',
      streetAddress: COMPANY_INFO.factory.streetAddress,
      addressLocality: COMPANY_INFO.factory.addressLocality,
      addressRegion: COMPANY_INFO.factory.addressRegion,
      postalCode: COMPANY_INFO.factory.postalCode,
      addressCountry: COMPANY_INFO.factory.addressCountry,
    },
    location: {
      '@type': 'Place',
      name: 'Rainbow Polypack Head Office',
      address: {
        '@type': 'PostalAddress',
        streetAddress: COMPANY_INFO.headOffice.streetAddress,
        addressLocality: COMPANY_INFO.headOffice.addressLocality,
        addressRegion: COMPANY_INFO.headOffice.addressRegion,
        postalCode: COMPANY_INFO.headOffice.postalCode,
        addressCountry: COMPANY_INFO.headOffice.addressCountry,
      },
    },
    areaServed: [
      { '@type': 'City', name: 'Ahmedabad' },
      { '@type': 'City', name: 'Chhatral' },
      { '@type': 'City', name: 'Kalol' },
      { '@type': 'City', name: 'Gandhinagar' },
      { '@type': 'City', name: 'Santej' },
      { '@type': 'City', name: 'Rakanpur' },
      { '@type': 'City', name: 'Changodar' },
      { '@type': 'City', name: 'Sanand' },
      { '@type': 'City', name: 'Odhav' },
      { '@type': 'City', name: 'Naroda' },
      { '@type': 'City', name: 'Mehsana' },
      { '@type': 'City', name: 'Kadi' },
      { '@type': 'City', name: 'Palanpur' },
      { '@type': 'City', name: 'Surat' },
      { '@type': 'City', name: 'Vadodara' },
      { '@type': 'City', name: 'Rajkot' },
      { '@type': 'City', name: 'Vapi' },
      { '@type': 'State', name: 'Gujarat' },
      { '@type': 'Country', name: 'India' },
    ],
    knowsAbout: [
      'PET preforms',
      'CTC 29/21mm PET preforms',
      '29/21 neck preforms',
      'Oil bottle preforms',
      'Edible oil PET preforms',
      'Cooking oil bottle preforms',
      'Vegetable oil bottle preforms',
      'Groundnut oil bottle preforms',
      'Sunflower oil bottle preforms',
      'Mustard oil bottle preforms',
      'Cottonseed oil bottle preforms',
      '1 litre oil bottle preforms',
      '500ml oil bottle preforms',
      '250ml oil bottle preforms',
      'Syrup bottle preforms',
      'Honey bottle preforms',
      'Soy sauce bottle preforms',
      'PET bottle preforms',
      'Plastic bottle preforms',
      'Clear virgin PET preforms',
      'Bulk PET preforms',
      'Wholesale PET preforms',
      'Injection moulded PET preforms',
      'ISBM PET preforms',
      'Water bottle preforms',
      'Mineral water bottle preforms',
      'Drinking water bottle preforms',
      '26/22 short neck PET preforms',
      '73mm wide-mouth PET preforms',
      '82mm wide-mouth PET preforms',
      'Wide-mouth PET preforms',
      'HDPE oil bottle caps',
      'CTC 29/21mm HDPE caps',
      'rPET preforms',
      'Food-grade rPET preforms',
      'Recycled PET bottle preforms',
      'EPR ready rPET blends',
      'Hot runner PET preform moulding',
      'PET preform manufacturing',
      'PET bottle blowing',
      'PET blow molding troubleshooting',
      'Stretch blow molding defects',
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      telephone: COMPANY_INFO.telephone,
      email: COMPANY_INFO.email,
      areaServed: 'IN',
      availableLanguage: ['English'],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Rainbow Polypack PET Preforms and HDPE Caps',
      itemListElement: PRODUCT_CATALOG_ROUTES.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        url: item.canonical,
        name: item.productSchema.name,
      })),
    },
    sameAs: COMPANY_INFO.sameAs,
  };

  const websiteNode = {
    '@type': 'WebSite',
    '@id': websiteId,
    url: `${SITE_ORIGIN}/`,
    name: COMPANY_INFO.name,
    alternateName: COMPANY_INFO.alternateName,
    description:
      'PET preform manufacturer in Chhatral, Kalol, Gandhinagar and Ahmedabad, Gujarat, offering CTC 29/21mm preforms and packaging closures.',
    publisher: { '@id': organizationId },
    inLanguage: 'en-IN',
    hasPart: hasPartItems,
  };

  const siteNavigationNode = {
    '@type': 'ItemList',
    '@id': navId,
    name: 'Rainbow Polypack Navigation',
    itemListElement: SITELINKS_NAV.map((item, idx) => ({
      '@type': 'SiteNavigationElement',
      position: idx + 1,
      name: item.name,
      description: item.description,
      url: `${SITE_ORIGIN}${item.path}`,
    })),
  };

  const webPageNode = {
    '@type': route.pageType || 'WebPage',
    '@id': pageId,
    url: route.canonical,
    name: route.title,
    description: route.description,
    isPartOf: { '@id': websiteId },
    about: { '@id': organizationId },
    inLanguage: 'en-IN',
  };

  if (route.breadcrumbs && route.breadcrumbs.length > 0) {
    webPageNode.breadcrumb = { '@id': breadcrumbId };
  }

  const graph = [websiteNode, siteNavigationNode, organizationNode, webPageNode];

  if (route.breadcrumbs && route.breadcrumbs.length > 0) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': breadcrumbId,
      itemListElement: route.breadcrumbs.map((crumb, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: crumb.name,
        item: crumb.path === '/' ? `${SITE_ORIGIN}/` : `${SITE_ORIGIN}${crumb.path}`,
      })),
    });
  }

  if (route.productSchema) {
    // B2B quote-based pages have no public price, review, or aggregateRating,
    // so emit valid ItemPage markup with primaryImageOfPage instead of an
    // incomplete Product node (which triggers GSC Product snippet errors).
    webPageNode['@type'] = 'ItemPage';
    webPageNode.primaryImageOfPage = {
      '@type': 'ImageObject',
      url: route.productSchema.image,
    };
  }

  if (route.article) {
    const articleNode = {
      '@type': 'TechArticle',
      '@id': `${route.canonical}#article`,
      headline: route.article.headline,
      description: route.description,
      image: route.article.image,
      ...(route.article.datePublished ? { datePublished: route.article.datePublished } : {}),
      dateModified: route.article.dateModified,
      author: { '@id': organizationId },
      publisher: { '@id': organizationId },
      mainEntityOfPage: { '@id': pageId },
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: ['h1', '.direct-answer-summary'],
      },
      inLanguage: 'en-IN',
    };
    graph.push(articleNode);
  }

  if (route.path === '/products') {
    const listId = `${route.canonical}#productlist`;
    webPageNode.mainEntity = { '@id': listId };
    graph.push({
      '@type': 'ItemList',
      '@id': listId,
      name: 'Rainbow Polypack Product Catalog',
      itemListElement: PRODUCT_CATALOG_ROUTES.map((item, idx) => ({
        '@type': 'ListItem',
        position: idx + 1,
        name: item.productSchema.name,
        url: item.canonical,
      })),
    });
  }

  return {
    '@context': 'https://schema.org',
    '@graph': graph,
  };
}
