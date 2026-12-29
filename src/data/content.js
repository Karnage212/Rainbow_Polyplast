/**
 * Single source of truth for Rainbow Polypack product portfolio and concise B2B copy.
 * Strictly no em-dashes, no en-dashes, no prohibited terms, no over-promised specs.
 */

export const PRODUCT_GROUPS = [
  {
    id: 'ctc-29-21',
    slug: 'ctc-29-21mm-preforms',
    path: '/ctc-29-21mm-preforms',
    name: 'CTC 29/21mm Neck Finish Series',
    shortName: 'CTC 29/21mm',
    image: '/assets/optimized/ctc-neck-image.webp',
    gallery: [
      {
        src: '/assets/optimized/ctc-neck-image.webp',
        alt: 'CTC 29/21mm PET preforms for edible oil, syrup, honey, and soy sauce bottles',
        width: 1200,
        height: 896,
      },
      {
        src: '/assets/optimized/ctc-29-21mm-15g-preform.webp',
        alt: '15g CTC 29/21mm PET preform for 250ml to 500ml bottles',
        width: 1200,
        height: 1607,
      },
      {
        src: '/assets/optimized/ctc-29-21mm-series.webp',
        alt: 'CTC 29/21mm PET preform range by Rainbow Polypack',
        width: 1200,
        height: 1607,
      },
    ],
    imageAlt: 'Clear virgin CTC 29/21mm PET preforms in 15g, 22.5g, 24g, and 26g weights',
    imgWidth: 1200,
    imgHeight: 896,
    isFlagship: true,
    variants: [
      { weight: '15', usage: '250ml to 500ml', apps: 'Edible Oils, Syrups, Honey, Soy Sauce' },
      { weight: '22.5', usage: '1000ml (1L)', apps: 'Edible Oils, Syrups, Honey, Soy Sauce' },
      { weight: '24', usage: '1000ml (1L)', apps: 'Edible Oils, Syrups, Honey, Soy Sauce' },
      { weight: '26', usage: '1000ml (1L) premium', apps: 'Edible Oils, Syrups, Honey, Soy Sauce' },
    ],
  },
  {
    id: '26-22-short-neck',
    slug: '26-22-short-neck-preforms',
    path: '/26-22-short-neck-preforms',
    name: '26/22 Short Neck Series',
    shortName: '26/22 Short Neck',
    image: '/assets/optimized/26-22-short-neck-preform.webp',
    gallery: [],
    imageAlt: 'Clear 26/22 short neck PET preforms in 6.6g and 10.2g weights for water bottles',
    imgWidth: 1200,
    imgHeight: 1600,
    variants: [
      { weight: '10.2', usage: '250ml to 500ml', apps: 'Water' },
      { weight: '6.6', usage: '150ml to 250ml', apps: 'Water' },
    ],
  },
  {
    id: '82mm',
    slug: '82mm-wide-mouth-preforms',
    path: '/82mm-wide-mouth-preforms',
    name: '82mm Wide-Mouth Series',
    shortName: '82mm',
    image: '/assets/optimized/82mm-wide-mouth-preform.webp',
    gallery: [],
    imageAlt: '60g 82mm wide-mouth clear PET preform supplied by Rainbow Polypack',
    imgWidth: 1200,
    imgHeight: 1607,
    variants: [{ weight: '60', usage: 'On Request', apps: 'Consult our team' }],
  },
  {
    id: '73mm',
    slug: '73mm-wide-mouth-preforms',
    path: '/73mm-wide-mouth-preforms',
    name: '73mm Wide-Mouth Series',
    shortName: '73mm',
    image: '/assets/optimized/73mm-wide-mouth-preform.webp',
    gallery: [],
    imageAlt: 'Clear 73mm wide-mouth PET preforms in 26g, 29g, and 34g weights',
    imgWidth: 1200,
    imgHeight: 1607,
    variants: [
      { weight: '26', usage: 'On Request', apps: 'Consult our team' },
      { weight: '29', usage: 'On Request', apps: 'Consult our team' },
      { weight: '34', usage: 'On Request', apps: 'Consult our team' },
    ],
  },
  {
    id: 'ctc-29-21-cap',
    slug: 'ctc-29-21mm-hdpe-caps',
    path: '/ctc-29-21mm-hdpe-caps',
    name: 'CTC 29/21mm HDPE Caps & Closures',
    shortName: 'CTC 29/21mm HDPE Cap',
    image: '/assets/optimized/ctc-29-21mm-hdpe-cap.webp',
    gallery: [],
    imageAlt: '3.2g HDPE caps and closures for CTC 29/21mm PET bottles',
    imgWidth: 1200,
    imgHeight: 1600,
    isCapGroup: true,
    variants: [
      { weight: '3.2', usage: 'Fits CTC 29/21mm', apps: 'Edible Oils, Syrups, Honey, Soy Sauce' },
    ],
  },
];

export const SITE_COPY = {
  global: {
    trial_desc:
      'Test our preform quality on your own blowing line before bulk orders. Includes 5 pieces each of 15g, 22.5g, 24g, and 26g CTC 29/21mm PET preforms, dispatched within 48 hours from Chhatral, Gujarat.',
    about_desc_1:
      "Rainbow Polypack builds on the Rainbow Group's 35+ year heritage across spice and commodity exports, confectionery manufacturing, and now polymer packaging. That background keeps our operations focused on reliable schedules, clear pricing, and steady batch quality.",
    about_desc_2:
      'From our unit at Dharti Apollo Industrial Park in Chhatral, Kalol (Gandhinagar district, near Ahmedabad) and head office in Bodakdev, Ahmedabad, we supply virgin PET preforms on hot runner moulds along with matching 3.2g CTC 29/21mm HDPE caps across Gujarat and India.',
    hero_desc:
      'Hot runner PET preforms and matching closures supplied from Chhatral, Kalol near Ahmedabad, Gujarat for edible oil, liquid, and drinking water bottling.',
    footer_desc:
      'PET preform manufacturer at Plot No. B-1/1, Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729. Serving Ahmedabad, Gujarat, and pan-India.',
    anatomy_img_alt:
      'Rainbow Polypack PET preform showing neck finish, support ring, wall profile, and base geometry',
  },
  home: {
    h1Line1: 'Premium PET Preform',
    h1Line2: 'Manufacturing',
    lead: 'CTC 29/21mm oil bottle PET preforms made in Chhatral, near Ahmedabad. We also supply water preforms, wide-mouth SKUs, and matching HDPE caps across India.',
    gujaratSection: {
      heading: 'Supplying Ahmedabad, Gujarat and Pan-India',
      paragraphs: [
        'A PET preform is an injection moulded test-tube-shaped intermediate part that bottlers reheat and stretch blow into clear plastic bottles. Rainbow Polypack runs 100% hot runner moulds (0% runner waste), using 100% virgin PET resin across its standard catalog, with polariscope, wall-thickness, and routine visual checks before packing. Made-to-order food-grade rPET blends are available on request for FY 2025-26 to 2028-29 EPR planning, and our Trial Sample Box holds 5 pcs each of 15g, 22.5g, 24g, and 26g CTC 29/21mm preforms dispatched within 48 hours.',
        'With our head office in Bodakdev, Ahmedabad and manufacturing unit at Dharti Apollo Industrial Park, Chhatral, Gandhinagar, we support bottling lines across Ahmedabad industrial belts including Santej, Rakanpur, Changodar, Sanand, Naroda, and Odhav, as well as Kalol, Kadi, Mehsana, Surat, Vadodara, Rajkot, and nationwide.',
        'Our core CTC 29/21mm oil bottle preform range covers 15g, 22.5g, 24g, and 26g weights with matching 3.2g HDPE oil bottle caps, alongside 26/22 short neck water bottle preforms and 73mm and 82mm wide-mouth options.',
      ],
      links: [
        { path: '/ctc-29-21mm-preforms', label: 'CTC 29/21mm Preforms' },
        { path: '/26-22-short-neck-preforms', label: '26/22 Short Neck' },
        { path: '/ctc-29-21mm-hdpe-caps', label: '3.2g HDPE Caps' },
        { path: '/manufacturing', label: 'Quality & Process' },
        { path: '/edible-oil-pet-preforms', label: 'Edible Oil Guide' },
        { path: '/rpet-preforms-india', label: 'rPET & EPR Guide' },
        { path: '/pet-preform-weight-guide', label: 'Weight & Neck Guide' },
        { path: '/pet-preform-blow-molding-troubleshooting', label: 'Blow Molding Troubleshooting' },
      ],
    },
    faqs: [
      {
        q: 'What is your minimum order quantity (MOQ)?',
        a: 'MOQ varies by neck finish, weight, resin selection, and delivery city. Call +91 87358 17667 or email info@rainbowpolypack.com with your SKU and requirement for current pack quantities and pricing.',
      },
      {
        q: 'Which weights do you offer in CTC 29/21mm oil bottle PET preforms?',
        a: '15g for 250ml to 500ml bottles, 22.5g and 24g for 1000ml (1L) bottles, and 26g for premium 1000ml (1L) bottles. All four suit cooking and edible oils, syrups, honey, and soy sauce and pair with our 3.2g HDPE caps.',
      },
      {
        q: 'Are these suitable as 500ml and 1 litre cooking oil bottle preforms?',
        a: 'Yes. Our CTC 29/21mm oil preforms are widely used for 250ml, 500ml, and 1 litre (1L) edible and cooking oil bottles including groundnut, sunflower, mustard, and cottonseed oil, paired with matching 3.2g HDPE oil bottle caps.',
      },
      {
        q: 'Where are you located and which areas do you serve?',
        a: 'Our factory is at Dharti Apollo Industrial Park, Chhatral, Gandhinagar, Gujarat - 382729, with our head office in Bodakdev, Ahmedabad. We supply across Ahmedabad, Gandhinagar, Kalol, Sanand, Mehsana, Kadi, Surat, Vadodara, Rajkot, and pan-India.',
      },
      {
        q: 'How quickly can I get samples for line trials?',
        a: 'Our Trial Sample Box holds 5 pieces each of the 15g, 22.5g, 24g, and 26g CTC 29/21mm preforms and dispatches within 48 hours from Chhatral, Gujarat. For other neck sizes or caps, mention the SKU in your enquiry.',
      },
    ],
  },
  products: {
    h1: 'PET Preforms & HDPE Caps',
    lead: 'Explore our PET preform range by neck finish, along with matching 3.2g HDPE caps for CTC 29/21mm bottles.',
    intro:
      "Standard catalog preforms use 100% virgin PET on hot runner moulds. Made-to-order food-grade rPET blends are available on request for brands planning around India's FY 2025-26 to 2028-29 EPR schedule.",
    categoryLinks: [
      {
        path: '/ctc-29-21mm-preforms',
        label: 'CTC 29/21mm Preforms',
        description: '15g, 22.5g, 24g, and 26g for edible oils, syrups, honey, and soy sauce.',
        cta: 'View details',
      },
      {
        path: '/26-22-short-neck-preforms',
        label: '26/22 Short Neck',
        description: '6.6g and 10.2g lightweight preforms for packaged drinking water.',
        cta: 'View details',
      },
      {
        path: '/82mm-wide-mouth-preforms',
        label: '82mm Wide-Mouth',
        description: '60g wide-mouth preform. Consult our team for container fit.',
        cta: 'View details',
      },
      {
        path: '/73mm-wide-mouth-preforms',
        label: '73mm Wide-Mouth',
        description: '26g, 29g, and 34g wide-mouth preforms. Usage on request.',
        cta: 'View details',
      },
      {
        path: '/ctc-29-21mm-hdpe-caps',
        label: 'CTC 29/21mm HDPE Caps',
        description: '3.2g matching closures for edible oil and liquid bottles.',
        cta: 'View details',
      },
    ],
    faqs: [
      {
        q: 'How do I choose the right PET preform weight for my bottle?',
        a: 'Preform weight depends on bottle capacity, required wall strength, and neck finish. In our CTC 29/21mm oil preform range, 15g suits 250ml to 500ml bottles while 22.5g, 24g, and 26g suit 1000ml (1L) bottles.',
      },
      {
        q: 'Which neck finish fits edible oil versus drinking water bottles?',
        a: 'CTC 29/21mm preforms are built for edible oils, syrups, honey, and soy sauce, while 26/22 short neck preforms (6.6g and 10.2g) are lightweight options for small-pack drinking water bottles.',
      },
      {
        q: 'Do you supply matching caps along with PET preforms?',
        a: 'Yes. We supply 3.2g HDPE oil bottle caps sized for CTC 29/21mm PET preforms so you can source preforms and closures together.',
      },
    ],
  },
  about: {
    h1: '35+ Years of Rainbow Group Heritage in Polymer Packaging',
  },
  manufacturing: {
    h1: 'Manufacturing Process & Quality Checks',
    lead: 'Standard virgin PET preforms are injection moulded on 100% hot runner moulds for ISBM stretch blow moulding, supported by polariscope and thickness checks before dispatch.',
    faqs: [
      {
        q: 'What is the difference between hot runner and cold runner PET preforms?',
        a: 'Hot runner moulds keep molten resin inside heated channels right to the gate, eliminating solid runner scrap (0% runner waste) and supporting cleaner gate finishes and steadier clarity than cold runner systems.',
      },
      {
        q: 'What is a PET preform used for?',
        a: 'A PET preform is an injection moulded test-tube-shaped intermediate part that bottlers reheat and stretch blow mould (ISBM) into finished plastic bottles for edible oil, drinking water, syrups, honey, and other liquids.',
      },
      {
        q: 'What quality checks are performed before dispatch?',
        a: 'Batches undergo polariscope inspection, wall-thickness checks, and routine visual checks before packing.',
      },
    ],
  },
  sustainability: {
    h1: '0% Runner Waste & Food-Grade rPET Readiness',
    lead: "We reduce moulding scrap with 100% hot runner moulds and offer made-to-order food-grade recycled PET (rPET) preform blends for India's FY 2025-26 to 2028-29 EPR timeline.",
    faqs: [
      {
        q: "Do you supply recycled PET (rPET) preforms for India's EPR targets?",
        a: 'Yes, we offer made-to-order food-grade rPET preform blends for brands planning around the phased Plastic Waste Management EPR rollout from FY 2025-26 through 2028-29. Availability and lead times are confirmed per batch.',
      },
      {
        q: 'Can rPET blends be used for food and edible oil bottles?',
        a: 'Food-contact applications require food-grade certified recycled PET resin that meets applicable regulatory requirements. We review resin sourcing and blend suitability with your team upfront before scheduling production.',
      },
      {
        q: 'Are rPET preforms kept in stock as a standing catalog item?',
        a: 'Our standing catalog runs on 100% virgin PET for consistent optical clarity and supply stability. Food-grade rPET blends are run as made-to-order production batches aligned with your volume and resin availability.',
      },
    ],
  },
  enquiry: {
    h1: 'Request a Quote or Trial Sample Box',
    lead: 'Share your neck finish, weight, and delivery city for pricing, or request our CTC 29/21mm Trial Sample Box (5 pcs each of 15g, 22.5g, 24g, and 26g).',
  },
};

export const NECK_PAGES = {
  'ctc-29-21mm-preforms': {
    groupId: 'ctc-29-21',
    path: '/ctc-29-21mm-preforms',
    h1: 'CTC 29/21mm PET Preforms',
    lead: 'Hot runner CTC 29/21mm oil bottle PET preforms in 15g, 22.5g, 24g, and 26g for cooking and edible oil, syrup, honey, and soy sauce bottles. Dispatched from Chhatral near Ahmedabad with 48-hour trial samples.',
    imageAlt: 'Clear virgin CTC 29/21mm PET preforms in 15g, 22.5g, 24g, and 26g weights',
    sections: [
      {
        heading: 'Designed for Edible Oil and Viscous Liquids',
        paragraphs: [
          'The CTC 29/21mm neck finish is built for oil bottle preforms across cooking and edible oils (groundnut, sunflower, mustard, and cottonseed oil), syrups, honey, and soy sauce. Our range covers 15g for 250ml to 500ml retail bottles, 22.5g and 24g for 1000ml (1L) packs, and 26g for extra wall margin on premium 1L bottles.',
          'All standard CTC 29/21mm plastic bottle preforms use 100% virgin PET on 100% hot runner moulds, eliminating runner scrap and supporting clear, consistent bottles across long runs.',
        ],
      },
      {
        heading: 'Quality Checks and Matching 3.2g HDPE Caps',
        paragraphs: [
          'Production batches undergo polariscope inspection, wall-thickness checks, and routine visual and dimensional verification before packing. For a complete bottle setup, we also supply matched 3.2g CTC 29/21mm HDPE caps so you can run preform and closure trials together.',
        ],
      },
      {
        heading: 'Gujarat Dispatch and 48-Hour Trials',
        paragraphs: [
          'Manufactured at Dharti Apollo Industrial Park in Chhatral, Kalol (Gandhinagar, near Ahmedabad), we supply edible oil and food packers across Ahmedabad, Gandhinagar, Surat, Vadodara, Rajkot, and pan-India.',
          'Order the Trial Sample Box (5 pieces each of 15g, 22.5g, 24g, and 26g) to test clarity, neck fit, and blowing performance on your own line within days.',
        ],
      },
    ],
    specs: [
      { label: 'Neck Finish', value: 'CTC 29/21mm' },
      { label: 'Weights', value: '15g (250ml to 500ml), 22.5g (1L), 24g (1L), 26g (1L premium)' },
      { label: 'Applications', value: 'Edible Oils, Syrups, Honey, Soy Sauce' },
      { label: 'Resin & Tooling', value: '100% Virgin PET, 100% Hot Runner Moulds (rPET on request)' },
      { label: 'Quality Checks', value: 'Polariscope, thickness, and routine visual checks' },
      { label: 'Sample Box', value: '5 pcs each of 15g, 22.5g, 24g, 26g dispatched in 48 hours' },
    ],
    faqs: [
      {
        q: 'What does CTC 29/21mm mean?',
        a: '29/21mm refers to the neck finish geometry: approximately 29mm outer diameter and 21mm inner opening, paired with CTC closure threading built for smooth pouring of cooking oils and viscous liquids.',
      },
      {
        q: 'Can these be used as 1 litre and 500ml edible oil bottle preforms?',
        a: 'Yes. 15g suits 250ml to 500ml bottles while 22.5g, 24g, and 26g suit 1000ml (1L) bottles for groundnut, sunflower, mustard, cottonseed, and other cooking or edible oils, as well as syrups, honey, and soy sauce.',
      },
      {
        q: 'What is the difference between 24g and 26g CTC 29/21mm preforms?',
        a: 'Both suit 1000ml (1L) bottles. The 24g preform balances cost and rigidity for standard 1L lines, while the 26g preform gives a firmer, heavier feel for premium packs.',
      },
      {
        q: 'Do you supply matching caps for CTC 29/21mm preforms?',
        a: 'Yes. We supply 3.2g HDPE caps sized for the CTC 29/21mm neck finish so you can coordinate both items in one order.',
      },
      {
        q: 'What checks are done before dispatch?',
        a: 'Batches undergo polariscope inspection, thickness checks, and standard visual checks before packing.',
      },
      {
        q: 'How do I get samples or enquire about rPET blends?',
        a: "Our Trial Sample Box (5 pcs each of 15g, 22.5g, 24g, and 26g) dispatches within 48 hours from Chhatral, Gujarat. Made-to-order food-grade rPET blends can also be discussed for FY 2025-26 to 2028-29 EPR requirements.",
      },
    ],
    ctaHeading: 'Test CTC 29/21mm Preforms on Your Line',
    ctaBody:
      'Request the Trial Sample Box (5 pcs each of 15g, 22.5g, 24g, and 26g), dispatched within 48 hours from Chhatral, Gujarat.',
    whatsappText:
      'Hello Rainbow Polypack, I would like a quote and Trial Sample Box details for CTC 29/21mm PET preforms (15g / 22.5g / 24g / 26g).',
    relatedLinks: [
      {
        path: '/ctc-29-21mm-hdpe-caps',
        label: 'CTC 29/21mm HDPE Caps (3.2g)',
        note: 'Matching closures for edible oil, syrup, honey, and soy sauce bottles.',
      },
      {
        path: '/manufacturing',
        label: 'Manufacturing & Quality',
        note: 'Overview of hot runner moulding and polariscope/thickness checks.',
      },
      {
        path: '/sustainability',
        label: 'Sustainability & rPET',
        note: 'Zero runner waste and made-to-order food-grade rPET options.',
      },
      {
        path: '/edible-oil-pet-preforms',
        label: 'Edible Oil Preforms Guide',
        note: 'Bottle size to gram weight chart for 250ml, 500ml, and 1L cooking oil.',
      },
      {
        path: '/pet-preform-blow-molding-troubleshooting',
        label: 'Blow Molding Troubleshooting',
        note: '15-defect shop-floor guide with plain fixes and printable A4 PDF.',
      },
      {
        path: '/pet-preform-weight-guide',
        label: 'Weight & Neck Size Guide',
        note: 'How to read neck codes and run a 5-point line trial checklist.',
      },
    ],
  },
  '26-22-short-neck-preforms': {
    groupId: '26-22-short-neck',
    path: '/26-22-short-neck-preforms',
    h1: '26/22 Short Neck PET Preforms',
    lead: 'Lightweight 6.6g and 10.2g 26/22 short neck water bottle PET preforms for small-pack drinking water bottles, supplied across Gujarat and India.',
    imageAlt: 'Clear 26/22 short neck PET preforms in 6.6g and 10.2g weights for water bottles',
    sections: [
      {
        heading: 'Compact Water Bottle Formats',
        paragraphs: [
          'The 26/22 short neck series covers packaged drinking water in single-serve sizes: 6.6g for 150ml to 250ml bottles and 10.2g for 250ml to 500ml bottles. The short neck design keeps excess resin out of the neck collar while retaining dependable cap fit.',
        ],
      },
      {
        heading: 'Supply and Quality Focus',
        paragraphs: [
          'Available in 100% virgin PET with polariscope, thickness, and routine visual checks prior to dispatch. Contact our Ahmedabad and Chhatral team with your bottle capacity and required volume for pricing and availability.',
        ],
      },
    ],
    specs: [
      { label: 'Neck Finish', value: '26/22 Short Neck' },
      { label: 'Weights', value: '6.6g (150ml to 250ml), 10.2g (250ml to 500ml)' },
      { label: 'Application', value: 'Water' },
      { label: 'Material', value: '100% Virgin PET (rPET blends on request)' },
      { label: 'Checks', value: 'Polariscope, thickness, and routine visual checks' },
    ],
    faqs: [
      {
        q: 'Which water bottle sizes match 6.6g and 10.2g preforms?',
        a: '6.6g fits 150ml to 250ml drinking water bottles, and 10.2g fits 250ml to 500ml bottles.',
      },
      {
        q: 'How can I request pricing or samples?',
        a: 'Share your required weight (6.6g or 10.2g), monthly volume, and delivery city via our Enquiry page or WhatsApp.',
      },
      {
        q: 'Are food-grade rPET blends available?',
        a: 'Made-to-order food-grade rPET blends can be reviewed on request. Share your specs with our team to check lead time.',
      },
    ],
    ctaHeading: 'Enquire for 26/22 Short Neck Preforms',
    ctaBody:
      'Share your bottle size, preferred weight, and delivery city. Our team in Ahmedabad and Chhatral will respond with pricing and availability.',
    whatsappText:
      'Hello Rainbow Polypack, I would like a quote for 26/22 short neck PET preforms (6.6g / 10.2g) for water bottles.',
    relatedLinks: [
      {
        path: '/ctc-29-21mm-preforms',
        label: 'CTC 29/21mm PET Preforms',
        note: '15g, 22.5g, 24g, and 26g range for edible oil and viscous liquid bottles.',
      },
      {
        path: '/products',
        label: 'All Products',
        note: 'Compare every neck finish and weight in our catalog.',
      },
      {
        path: '/enquiry',
        label: 'Submit Enquiry',
        note: 'Request pricing and availability directly.',
      },
    ],
  },
  '82mm-wide-mouth-preforms': {
    groupId: '82mm',
    path: '/82mm-wide-mouth-preforms',
    h1: '82mm Wide-Mouth PET Preforms',
    lead: '60g 82mm wide-mouth PET preforms supplied through Rainbow Polypack. Share your container specs to confirm application fit.',
    imageAlt: '60g 82mm wide-mouth clear PET preform supplied by Rainbow Polypack',
    sections: [
      {
        heading: 'Application Matching on Request',
        paragraphs: [
          'The 82mm wide-mouth series is offered in a 60g weight. Because container suitability depends on your blow-mould cavity, closure setup, and end product, usage and applications are confirmed on request.',
          'Send your target container dimensions, closure type, and expected order quantity so our team can verify compatibility before you order.',
        ],
      },
      {
        heading: 'Quality and Material Options',
        paragraphs: [
          'Supplied in virgin PET with polariscope, thickness, and routine visual checks. Made-to-order food-grade rPET blends can also be discussed on request.',
        ],
      },
    ],
    specs: [
      { label: 'Neck Finish', value: '82mm Wide-Mouth' },
      { label: 'Weight', value: '60g' },
      { label: 'Usage', value: 'On Request (consult our team)' },
      { label: 'Material', value: '100% Virgin PET (rPET blends on request)' },
      { label: 'Checks', value: 'Polariscope, thickness, and routine visual checks' },
    ],
    faqs: [
      {
        q: 'Which container sizes fit the 60g 82mm preform?',
        a: 'Usage is listed as On Request because fitment depends on your specific mould design and closure. Share your container specs so our team can confirm.',
      },
      {
        q: 'What should I include in an enquiry?',
        a: 'Include your target container dimensions, intended fill product, closure details, estimated volume, and delivery city.',
      },
      {
        q: 'Do you supply across Gujarat and other states?',
        a: 'Yes. We coordinate supply from Ahmedabad and Chhatral across Gujarat and pan-India.',
      },
    ],
    ctaHeading: 'Consult Our Team on 82mm Preforms',
    ctaBody:
      'Share your container specifications and delivery location for fitment confirmation and pricing.',
    whatsappText:
      'Hello Rainbow Polypack, I would like details on the 60g 82mm wide-mouth PET preform.',
    relatedLinks: [
      {
        path: '/73mm-wide-mouth-preforms',
        label: '73mm Wide-Mouth Preforms',
        note: 'Available in 26g, 29g, and 34g weights.',
      },
      {
        path: '/products',
        label: 'All Products',
        note: 'View all PET preform and cap options.',
      },
      {
        path: '/enquiry',
        label: 'Submit Enquiry',
        note: 'Share your specs for a prompt quote.',
      },
    ],
  },
  '73mm-wide-mouth-preforms': {
    groupId: '73mm',
    path: '/73mm-wide-mouth-preforms',
    h1: '73mm Wide-Mouth PET Preforms',
    lead: '73mm wide-mouth PET preforms available in 26g, 29g, and 34g weights. Consult our team to match the right weight to your container.',
    imageAlt: 'Clear 73mm wide-mouth PET preforms in 26g, 29g, and 34g weights',
    sections: [
      {
        heading: 'Three Weights on One Neck Platform',
        paragraphs: [
          'Available in 26g, 29g, and 34g weights on a 73mm wide-mouth neck finish, allowing flexibility across wall thickness requirements. Usage and applications are confirmed on request after reviewing your mould drawing and intended end use.',
        ],
      },
      {
        heading: 'Quality and Supply',
        paragraphs: [
          'Supplied in virgin PET with polariscope, thickness, and routine visual checks. We coordinate orders from Ahmedabad and Chhatral for buyers across Gujarat and pan-India.',
        ],
      },
    ],
    specs: [
      { label: 'Neck Finish', value: '73mm Wide-Mouth' },
      { label: 'Weights', value: '26g, 29g, 34g' },
      { label: 'Usage', value: 'On Request (consult our team)' },
      { label: 'Material', value: '100% Virgin PET (rPET blends on request)' },
      { label: 'Checks', value: 'Polariscope, thickness, and routine visual checks' },
    ],
    faqs: [
      {
        q: 'How do I pick between 26g, 29g, and 34g?',
        a: 'Share your mould design and required container strength with our team so we can recommend the most suitable weight for trial.',
      },
      {
        q: 'Are fixed bottle capacities listed for 73mm preforms?',
        a: 'No. Usage is listed as On Request so every buyer confirms fit against their actual tooling before ordering.',
      },
      {
        q: 'Can I request food-grade rPET blends?',
        a: 'Yes, made-to-order food-grade rPET blends can be discussed on request depending on resin availability and order volume.',
      },
    ],
    ctaHeading: 'Ask About 73mm Wide-Mouth Preforms',
    ctaBody:
      'Send your preferred weight (26g, 29g, or 34g), container specs, and delivery city for a quick reply.',
    whatsappText:
      'Hello Rainbow Polypack, I would like details on 73mm wide-mouth PET preforms (26g / 29g / 34g).',
    relatedLinks: [
      {
        path: '/82mm-wide-mouth-preforms',
        label: '82mm Wide-Mouth Preforms',
        note: '60g wide-mouth option; usage on request.',
      },
      {
        path: '/products',
        label: 'All Products',
        note: 'Browse our complete product table.',
      },
      {
        path: '/enquiry',
        label: 'Submit Enquiry',
        note: 'Contact our team with your specifications.',
      },
    ],
  },
  'ctc-29-21mm-hdpe-caps': {
    groupId: 'ctc-29-21-cap',
    path: '/ctc-29-21mm-hdpe-caps',
    h1: 'CTC 29/21mm HDPE Caps & Closures',
    lead: '3.2g HDPE oil bottle caps sized for CTC 29/21mm PET preforms, suited for 500ml and 1L edible oil, syrup, honey, and soy sauce bottles.',
    imageAlt: '3.2g HDPE caps and closures for CTC 29/21mm PET bottles',
    sections: [
      {
        heading: 'Matched Closure for CTC 29/21mm Bottles',
        paragraphs: [
          'Our 3.2g HDPE caps are sized to pair with our 15g, 22.5g, 24g, and 26g CTC 29/21mm PET preforms for edible oils, syrups, honey, and soy sauce containers.',
          'Coordinating preforms and closures through Rainbow Polypack simplifies procurement and keeps repeat order scheduling under one point of contact across Gujarat and pan-India.',
        ],
      },
      {
        heading: 'Line Trial Recommendation',
        paragraphs: [
          'We recommend testing the 3.2g HDPE cap directly on your blown CTC 29/21mm bottles with your capping setup and fill product before confirming bulk orders.',
        ],
      },
    ],
    specs: [
      { label: 'Closure Type', value: 'CTC 29/21mm HDPE Caps & Closures' },
      { label: 'Weight', value: '3.2g' },
      { label: 'Compatibility', value: 'Fits 15g, 22.5g, 24g, and 26g CTC 29/21mm preforms' },
      { label: 'Applications', value: 'Edible Oils, Syrups, Honey, Soy Sauce' },
      { label: 'Dispatch Base', value: 'Chhatral, Gandhinagar, Gujarat - 382729' },
    ],
    faqs: [
      {
        q: 'Which preforms fit these 3.2g HDPE caps?',
        a: 'They fit our CTC 29/21mm neck finish preforms in 15g (250ml to 500ml), 22.5g (1L), 24g (1L), and 26g (1L premium).',
      },
      {
        q: 'Can I order caps together with preforms?',
        a: 'Yes. Mention your required cap quantity alongside your preform enquiry for combined coordination.',
      },
      {
        q: 'What should we check during trial?',
        a: 'Apply the cap on your blown bottle using your production capping line and verify fit and sealing with your target fill liquid.',
      },
    ],
    ctaHeading: 'Order 3.2g HDPE Caps with Your Preforms',
    ctaBody:
      'Share your CTC 29/21mm preform weight and cap quantity for availability and pricing.',
    whatsappText:
      'Hello Rainbow Polypack, I would like a quote for 3.2g CTC 29/21mm HDPE caps.',
    relatedLinks: [
      {
        path: '/ctc-29-21mm-preforms',
        label: 'CTC 29/21mm PET Preforms',
        note: 'Matched 15g, 22.5g, 24g, and 26g preforms.',
      },
      {
        path: '/products',
        label: 'All Products',
        note: 'See all neck finishes and weights.',
      },
      {
        path: '/enquiry',
        label: 'Request Quote',
        note: 'Enquire for preforms and caps together.',
      },
    ],
  },
};
