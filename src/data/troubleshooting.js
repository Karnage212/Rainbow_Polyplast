/**
 * Plain-language, beginner-friendly troubleshooting guide for two-stage PET bottle blowing lines.
 * Zero em-dashes, zero en-dashes, zero promotional filler.
 */

export const TROUBLESHOOTING_ROUTE = '/pet-preform-blow-molding-troubleshooting';

export const TROUBLESHOOTING_CATEGORIES = [
  'All',
  'Wall & Clarity',
  'Base & Gate',
  'Neck & Shoulder',
  'Strength & Sensory',
];

export const TROUBLESHOOTING_CONTENT = {
  h1: 'PET Preform Blow Molding Troubleshooting Guide',
  subtitle:
    'A simple shop-floor guide to finding and fixing 15 common PET bottle blowing problems.',
  summary:
    'Most bottle defects come from oven heat, air pressure, or the preform itself. Look up the problem below to see what usually causes it, how to fix it on your machine, and what to check on the preform.',
  printButton: 'Save PDF',
  searchPlaceholder: 'Search defects...',
  defects: [
    {
      number: '01',
      defect: 'Bottle not fully blown',
      category: 'Neck & Shoulder',
      rootCauses:
        'Oven heat is too low, air pressure is below 25-35 bar, or mould air vents are blocked. The first 2-3 bottles at startup often look like this while lamps warm up.',
      correctiveActions:
        'Raise oven heat slowly after 3-5 warm-up shots. Check compressor pressure, valves, and air timing. Clean the air vents on the mould.',
      qualityCheck:
        'Make sure the preform weight matches the bottle size.',
    },
    {
      number: '02',
      defect: 'Hole in the bottom',
      category: 'Base & Gate',
      rootCauses:
        'The bottom tip is too hot while the sides stay cool, so the stretch rod pushes straight through. A rod moving too fast or too low can also puncture the base.',
      correctiveActions:
        'Turn down heat on the bottom lamp zone and raise middle heat slightly. Check the stretch rod gap (usually 0.5-1.2 mm) and slow the rod speed if needed.',
      qualityCheck:
        'Check the bottom gate spot and test preforms from a dry, sealed box.',
    },
    {
      number: '03',
      defect: 'White or pearly walls',
      category: 'Wall & Clarity',
      rootCauses:
        'The preform is stretched while too cold (usually below 90-105°C). Heavier 22.5g-26g preforms also show this if heat has not soaked through to the inside wall.',
      correctiveActions:
        'Raise oven lamp heat slightly or slow the line a little so heat reaches the inside wall. Adjust cooling fans so the outside does not scorch.',
      qualityCheck:
        'Check that wall thickness feels even across the batch.',
    },
    {
      number: '04',
      defect: 'Cloudy, dull spots',
      category: 'Wall & Clarity',
      rootCauses:
        'The preform got too hot (above 115°C) inside the oven. Weak cooling airflow or machine pauses that trap preforms in front of hot lamps cause this.',
      correctiveActions:
        'Lower lamp heat in the cloudy zone and increase cooling fan airflow. Remove overheated preforms after any line stop.',
      qualityCheck:
        'Keep preforms sealed in plastic-lined cartons away from damp air before loading.',
    },
    {
      number: '05',
      defect: 'Bottom dot off-center',
      category: 'Base & Gate',
      rootCauses:
        'Pre-blow air starts too early or pushes too hard before the rod holds the bottom tip in the center. A slow rod or stuck spinner holder also pulls it sideways.',
      correctiveActions:
        'Start pre-blow slightly later and lower pre-blow pressure (usually 4-8 bar). Speed up the rod slightly and make sure every holder spins smoothly.',
      qualityCheck:
        'Check that preform walls are even all around. One thicker side pulls the dot off-center.',
    },
    {
      number: '06',
      defect: 'Fold or dent below the neck',
      category: 'Neck & Shoulder',
      rootCauses:
        'Pre-blow air starts too late, so the soft neck area pulls inward as the rod stretches downward. Too much heat reaching the neck ring makes this worse.',
      correctiveActions:
        'Start pre-blow slightly earlier or raise its pressure a little without moving the bottom dot. Check neck heat shields and cooling water rails.',
      qualityCheck:
        'Check that the neck size matches the blow-mould clamp plate.',
    },
    {
      number: '07',
      defect: 'Thick, heavy bottom',
      category: 'Base & Gate',
      rootCauses:
        'The body is too hot, so the bottle puffs out before pulling enough plastic up from the bottom. Late pre-blow air adds to this.',
      correctiveActions:
        'Lower overall oven heat slightly so plastic stretches upward from the base. Start pre-blow a little earlier to even out the walls.',
      qualityCheck:
        'Use the right weight for your bottle size (for example, 15g for 250-500ml oil bottles and 22.5g, 24g, or 26g for 1L).',
    },
    {
      number: '08',
      defect: 'Soft ribs or blurry logos',
      category: 'Wall & Clarity',
      rootCauses:
        'The plastic is slightly too cool to press sharply into mould grooves. Low final air pressure or clogged mould vents trap air in the corners.',
      correctiveActions:
        'Add a small amount of heat to the lamp zone matching the soft ribs. Check air flow volume and clean mould vent slots.',
      qualityCheck:
        'Confirm preform length suits deep ribs or sharp embossing.',
    },
    {
      number: '09',
      defect: 'Lopsided bottle shape',
      category: 'Wall & Clarity',
      rootCauses:
        'A stuck spinner heats one side more than the other. Cold drafts from factory fans or water drops inside cold moulds can also skew the bottle.',
      correctiveActions:
        'Fix worn spinners so they rotate freely. Block air drafts near the oven exit and set mould water just above room dew point to stop sweating.',
      qualityCheck:
        'Run a quick trial with another known-good preform lot to rule out uneven walls.',
    },
    {
      number: '10',
      defect: 'Vertical lines inside the bottle',
      category: 'Wall & Clarity',
      rootCauses:
        'A worn, rough, or loose stretch rod tip scrapes the soft inner wall during blowing. Cold spots inside the preform can also leave drag marks.',
      correctiveActions:
        'Smooth or replace the rod tip and tighten loose fittings. Even out oven heat across the preform body.',
      qualityCheck:
        'Hold unblown preforms up to light to check for clean inner walls without scratches.',
    },
    {
      number: '11',
      defect: 'Brittle bottles that crack when dropped',
      category: 'Strength & Sensory',
      rootCauses:
        'The preform shape does not match the bottle well, or oven heat is too high so the plastic loses strength instead of tightening as it stretches.',
      correctiveActions:
        'Blow slightly cooler without causing white marks. Confirm the stretch rod reaches its full depth.',
      qualityCheck:
        'Damp resin during molding weakens bottles permanently. Use preforms made from properly dried resin and stored sealed.',
    },
    {
      number: '12',
      defect: 'Small pits, specks, or blisters',
      category: 'Wall & Clarity',
      rootCauses:
        'Water droplets, oil, or tiny rust flakes come through the compressed air line. Dust or grease inside the mould cavity also marks the outside surface.',
      correctiveActions:
        'Drain air dryers, replace oil filters, and clean moisture traps. Wipe mould cavities on a regular shift schedule.',
      qualityCheck:
        'Keep open preform bags and boxes covered so floor dust does not fall inside.',
    },
    {
      number: '13',
      defect: 'Off smell or strange taste',
      category: 'Strength & Sensory',
      rootCauses:
        'Most odors come from overheating during preform molding. Still, extreme oven heat or oily blow air can add a noticeable taste in drinking water bottles.',
      correctiveActions:
        'Do not leave preforms sitting in a hot oven during pauses. Keep compressed blow air clean and oil-free.',
      qualityCheck:
        'Store food-grade virgin PET preforms sealed and away from strong smells.',
    },
    {
      number: '14',
      defect: 'Soft, squishy sidewalls',
      category: 'Strength & Sensory',
      rootCauses:
        'Overall oven heat is too high, leaving thin middle walls. Poor lamp balance can also push too much plastic into the base or shoulder.',
      correctiveActions:
        'Run oven heat as cool as possible without white marks. Adjust middle lamps and pre-blow timing to keep thickness along the label area.',
      qualityCheck:
        'Step up to a heavier weight if bottles feel too soft (for example, test 22.5g, 24g, and 26g for 1L oil bottles).',
    },
    {
      number: '15',
      defect: 'Weak neck or buckling when stacked',
      category: 'Strength & Sensory',
      rootCauses:
        'Top oven lamps are too hot, thinning out the shoulder that carries the load. Warm or unsteady mould cooling lets bottles warp slightly after ejection.',
      correctiveActions:
        'Turn down top shoulder heat and fine-tune pre-blow timing to keep the shoulder firm. Keep chiller water temperature and pressure steady.',
      qualityCheck:
        'Pair even preforms with properly matched caps, such as 3.2g HDPE caps for CTC 29/21mm necks.',
    },
  ],
  faqs: [
    {
      q: 'Why do PET bottles turn white or cloudy when blown?',
      a: 'White pearly marks mean the preform was stretched too cold (usually below 90°C). Chalky cloudy spots mean it got too hot in the oven (above 115°C). Adjusting lamp heat and cooling airflow clears both.',
    },
    {
      q: 'Why is the small dot on the bottom off-center?',
      a: 'Pre-blow air may be starting too early or too hard before the rod holds the tip in the middle. A stuck oven spinner or uneven preform wall thickness can also pull the bottom sideways.',
    },
    {
      q: 'How can I tell if a defect comes from my machine or the preform?',
      a: 'Turn a few suspect preforms 90 degrees or move them to another cavity. If the mark moves with the preform, check the batch. If it stays in the same spot, check that oven holder or mould.',
    },
    {
      q: 'Which preform weight works best for 1 litre oil bottles?',
      a: 'For 1000ml (1L) CTC 29/21mm oil bottles, 22.5g suits lighter retail packs and 24g works as the everyday standard. Choose 26g when you want stiffer sides and stronger stacking support.',
    },
  ],
};
