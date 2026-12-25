import type { LocaleCode } from '../i18n/locales';

export type GuideCategory = 'detector' | 'level' | 'ruler' | 'watermark' | 'safety';

export interface GuideSpecItem {
  label: string;
  value: string;
}

export interface GuideStep {
  title: string;
  body: string;
}

export interface GuideFaq {
  q: string;
  a: string;
}

export interface GuideItem {
  slug: string;
  category: GuideCategory;
  badge: string;
  shortTitle: string;
  title: string;
  excerpt: string;
  readTime: string;
  specPill: string;
  specs: GuideSpecItem[];
  steps: GuideStep[];
  checklist: string[];
  faqs: GuideFaq[];
}

interface LocalizedGuideOverride {
  badge?: string;
  shortTitle?: string;
  title?: string;
  excerpt?: string;
  steps?: GuideStep[];
  checklist?: string[];
  faqs?: GuideFaq[];
}

export const GUIDE_SLUGS = [
  'find-wall-studs-with-iphone',
  'magnetic-field-baseline-calibration',
  'metal-studs-vs-wood-studs-nails',
  'avoid-false-positives-wall-scanning',
  'dual-axis-bubble-level-guide',
  'calibrate-iphone-level-camera-bump',
  'calibrate-iphone-screen-ruler',
  'measure-angles-camera-photos',
  'watermark-camera-inspection-logs',
  'location-watermark-privacy',
  'iphone-magnetometer-vs-dedicated-stud-finder',
  'safe-drilling-checklist',
  'find-studs-tv-mount-without-stud-finder',
  'rental-move-in-inspection-photos',
  'find-hidden-nails-reclaimed-wood',
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'find-wall-studs-with-iphone',
    category: 'detector',
    badge: 'Detector • Wall Scanning',
    shortTitle: 'Find Wall Studs with iPhone',
    title: 'Find Wall Studs with Your iPhone Magnetometer',
    excerpt:
      'Step-by-step technique to locate drywall screws, nails, and steel studs using Core Motion magnetic-field readings without false spikes.',
    readTime: '3 min read',
    specPill: '~50 Hz • ΔµT',
    specs: [
      { label: 'Sensor', value: '3-Axis Magnetometer' },
      { label: 'Target', value: 'Screws, Nails, Metal Studs' },
      { label: 'Baseline', value: '1–2 s Steady Hold' },
      { label: 'Best Practice', value: 'Vertical + Reverse Rescan' },
    ],
    steps: [
      {
        title: 'Remove MagSafe cases and magnetic accessories',
        body: 'MagSafe rings, magnetic wallets, and metal plates sit millimeters from the iPhone magnetometer and distort readings. Take off any magnetic case before opening the detector.',
      },
      {
        title: 'Hold flat on a quiet wall spot for 1–2 seconds',
        body: 'Keep the phone parallel to the drywall in a calm area so StudFinder can compute a median baseline and robust noise floor before you start sweeping.',
      },
      {
        title: 'Sweep slowly and watch ΔµT and the intensity bar',
        body: 'Glide horizontally at a steady pace. When ΔµT rises past the hysteresis threshold, mark the candidate spot lightly with painter’s tape, then scan vertically to see if screws align along a stud.',
      },
    ],
    checklist: [
      'Remove MagSafe cases, pop-sockets, or magnetic mounts',
      'Wait for the 1–2 second stabilization window to complete',
      'Confirm every peak by scanning from the opposite direction and vertically',
      'Remember: magnetic peaks indicate metal fasteners, not wood itself',
    ],
    faqs: [
      {
        q: 'Why does the reading peak at individual points along a vertical line?',
        a: 'In wood-framed drywall, the magnetometer is reacting to the steel drywall screws spaced every 20–40 cm vertically along the wooden stud.',
      },
      {
        q: 'Does a magnetic peak guarantee it is safe to drill?',
        a: 'No. Always verify with a dedicated wall scanner if there is any chance of electrical conduit, plumbing, or structural steel.',
      },
    ],
  },
  {
    slug: 'magnetic-field-baseline-calibration',
    category: 'detector',
    badge: 'Detector • Signal Processing',
    shortTitle: 'Baseline & Noise Calibration',
    title: 'Magnetic Baseline Calibration & Filtering',
    excerpt:
      'Why StudFinder separates system magnetometer calibration from the on-site baseline, and when to tap Re-Zero during a scan.',
    readTime: '3 min read',
    specPill: 'Median / MAD • Hysteresis',
    specs: [
      { label: 'Earth Field', value: '25–65 µT Ambient' },
      { label: 'Baseline', value: '1–2 s Median Window' },
      { label: 'Noise Metric', value: 'Robust MAD' },
      { label: 'Detection', value: 'On/Off Hysteresis' },
    ],
    steps: [
      {
        title: 'Understand ambient Earth field vs. ΔµT',
        body: 'Earth’s background magnetic field is typically 25–65 µT depending on your location. StudFinder freezes that background as baselineM and tracks signed ΔµT = filtered(M) − baselineM.',
      },
      {
        title: 'Keep phone orientation steady during baseline',
        body: 'Rotating the iPhone changes how device bias interacts with the ambient field. Hold the same flat orientation against the wall while stabilizing.',
      },
      {
        title: 'Re-zero if you move to a new wall or room',
        body: 'Radiators, steel door frames, and large appliances shift the ambient field. Tap Re-Zero whenever you change walls or see persistent drift.',
      },
    ],
    checklist: [
      'Stabilize away from large appliances or steel corner beads',
      'Do not rotate the phone mid-sweep',
      'Tap Re-Zero if the baseline locks right on top of a hidden screw',
    ],
    faqs: [
      {
        q: 'What if iOS asks for compass calibration?',
        a: 'System calibration is managed by iOS Core Motion. If the sensor reports low accuracy or interference, step away from metal furniture and move the phone gently in a figure-8.',
      },
    ],
  },
  {
    slug: 'metal-studs-vs-wood-studs-nails',
    category: 'detector',
    badge: 'Detector • Wall Types',
    shortTitle: 'Metal Studs vs. Fasteners',
    title: 'Screws, Nails & Metal Studs Explained',
    excerpt:
      'How to tell a continuous steel stud apart from isolated drywall screws in wood framing, and why brick/concrete behaves differently.',
    readTime: '3 min read',
    specPill: 'Ferromagnetic Signatures',
    specs: [
      { label: 'Wood Studs', value: 'Discrete Screw Peaks' },
      { label: 'Steel Studs', value: 'Continuous Vertical Band' },
      { label: 'Masonry / Rebar', value: 'Broad Field Shifts' },
      { label: 'Wood / PVC', value: 'Not Directly Magnetic' },
    ],
    steps: [
      {
        title: 'Look for a vertical chain of discrete peaks on wood studs',
        body: 'Drywall over wood studs is fastened with screws every 30 cm or so. Sweeping vertically will show periodic spikes followed by quiet gaps.',
      },
      {
        title: 'Recognize continuous readings on steel studs',
        body: 'Commercial or modern partitions with galvanized steel C-studs produce a sustained magnetic anomaly all the way up and down the stud line.',
      },
      {
        title: 'Account for plaster, tile, and thick paneling',
        body: 'Magnetic field strength drops rapidly with distance. Thick plaster, lath, or tile reduces fastener signal strength compared to standard 12 mm drywall.',
      },
    ],
    checklist: [
      'Trace vertically 40–60 cm to distinguish a single nail from a stud line',
      'Expect weaker signals behind tile or thick wood paneling',
      'Never assume a continuous signal is a steel stud without checking nearby outlets',
    ],
    faqs: [
      {
        q: 'Can StudFinder detect non-ferrous aluminum or copper?',
        a: 'No. Aluminum, copper, wood, and PVC are non-ferromagnetic and do not create strong static magnetic anomalies.',
      },
    ],
  },
  {
    slug: 'avoid-false-positives-wall-scanning',
    category: 'detector',
    badge: 'Detector • Accuracy',
    shortTitle: 'Avoid False Positives',
    title: 'False Positives: MagSafe & Corner Beads',
    excerpt:
      'Common sources of magnetic interference inside homes and how StudFinder’s pause, cooldown, and rescan workflow filters them out.',
    readTime: '2 min read',
    specPill: 'Interference Guide',
    specs: [
      { label: 'Top Culprit', value: 'MagSafe & Magnetic Cases' },
      { label: 'Wall Culprit', value: 'Metal Corner Beads' },
      { label: 'Room Culprit', value: 'Speakers & Appliances' },
      { label: 'Fix', value: 'Pause + Re-Zero + Rescan' },
    ],
    steps: [
      {
        title: 'Strip magnetic phone gear first',
        body: 'Even a thin magnetic ring inside a case can produce hundreds of µT of offset. Remove it before scanning.',
      },
      {
        title: 'Stay clear of metal corner beads and outlet boxes',
        body: 'Drywall corners often have galvanized steel bead strips, and electrical boxes are mounted with metal brackets. Keep 15–20 cm away when setting baseline.',
      },
      {
        title: 'Use Pause and Reverse-Sweep verification',
        body: 'If an alert fires, pause or finish the pass, then sweep back from the opposite side. Real fasteners repeat at the exact same tape mark.',
      },
    ],
    checklist: [
      'Remove magnetic cases, rings, and watch bands near the phone',
      'Watch out for radiators, TV mounts, and speaker magnets on the other side of the wall',
      'Verify repeatability twice before marking with a pencil',
    ],
    faqs: [
      {
        q: 'Why did the alarm stop when I paused or switched tabs?',
        a: 'By design, StudFinder freezes display and cancels haptic/audio alerts on pause or backgrounding, and requires fresh data when resuming.',
      },
    ],
  },
  {
    slug: 'dual-axis-bubble-level-guide',
    category: 'level',
    badge: 'Bubble Level • Alignment',
    shortTitle: 'Dual-Axis Bubble Level',
    title: 'Dual-Axis Level: Shelves, Frames, Appliances',
    excerpt:
      'Read simultaneous X and Y tilt angles from Core Motion gravity vectors to level floating shelves, picture frames, and furniture.',
    readTime: '2 min read',
    specPill: 'X/Y Tilt • atan2',
    specs: [
      { label: 'Axes', value: 'Dual-Axis (X & Y)' },
      { label: 'Math', value: 'Gravity Vector atan2' },
      { label: 'Calibration', value: 'Custom Reference Surface' },
      { label: 'Reset', value: 'One-Tap Factory Default' },
    ],
    steps: [
      {
        title: 'Place the iPhone flat or along its straight edge',
        body: 'Lay the phone on the shelf surface for dual-axis leveling, or rest the straight side edge against a picture frame rail.',
      },
      {
        title: 'Watch both X/Y degrees and the center bubble',
        body: 'The bubble centers and highlights in sage green when both axes fall within the level tolerance.',
      },
      {
        title: 'Use a straightedge on short shelves',
        body: 'If a shelf is uneven or shorter than the phone, place a rigid straightedge across the brackets and rest the iPhone on top.',
      },
    ],
    checklist: [
      'Wipe dust or debris off the phone back before placing flat',
      'Check if your camera bump tilts the phone (use reference calibration)',
      'Verify level at both ends of long shelves',
    ],
    faqs: [
      {
        q: 'Why does the level show an error when I hold the phone upright?',
        a: 'The dual-axis bubble level is designed for flat or near-flat surface orientation. If the device attitude is unsuitable, StudFinder warns instead of showing fake zero readings.',
      },
    ],
  },
  {
    slug: 'calibrate-iphone-level-camera-bump',
    category: 'level',
    badge: 'Bubble Level • Calibration',
    shortTitle: 'Calibrate for Camera Bump',
    title: 'Calibrate iPhone Level & the Camera Bump',
    excerpt:
      'How to set a custom reference surface in StudFinder so your iPhone camera bump never skews your shelf or table measurements.',
    readTime: '2 min read',
    specPill: 'Reference Quaternion',
    specs: [
      { label: 'Issue', value: 'Protruding Camera Module' },
      { label: 'Solution', value: 'Reference Surface Zero' },
      { label: 'Storage', value: 'Saved On-Device' },
      { label: 'Reset', value: 'Restore Default Anytime' },
    ],
    steps: [
      {
        title: 'Place the iPhone on a known level surface',
        body: 'Use a trusted spirit level or a flat, verified countertop. Let the phone rest with the camera bump touching the surface as you normally would.',
      },
      {
        title: 'Tap Calibrate Reference Surface',
        body: 'StudFinder records the relative rotation matrix/quaternion as your zero reference, compensating for the slight angle introduced by the camera housing.',
      },
      {
        title: 'Restore default when switching cases or surfaces',
        body: 'If you put on a thick protective case that already flattens the camera bump, tap Reset to return to the factory gravity reference.',
      },
    ],
    checklist: [
      'Always calibrate in the same case (or caseless) state you plan to measure in',
      'Re-check calibration if you change phone cases',
      'Tap Reset to restore factory zero at any time',
    ],
    faqs: [
      {
        q: 'Does calibration persist after closing the app?',
        a: 'Yes, your reference calibration is stored locally on your device until you reset it.',
      },
    ],
  },
  {
    slug: 'calibrate-iphone-screen-ruler',
    category: 'ruler',
    badge: 'Ruler • Physical Scale',
    shortTitle: 'Calibrate Screen Ruler',
    title: 'Screen Ruler Calibration (cm & 1/8 in)',
    excerpt:
      'Measure screws, drill bits, and hardware accurately using the scrollable dual-side ruler and physical ruler calibration.',
    readTime: '3 min read',
    specPill: '0–100 cm • mm / 1/8 in',
    specs: [
      { label: 'Range', value: '0–100 cm (Scrollable)' },
      { label: 'Metric Ticks', value: '10 mm Major / 1 mm Minor' },
      { label: 'Imperial Ticks', value: '1 in Major / 1/8 in Minor' },
      { label: 'Calibration', value: 'Per-Device pointsPerMM' },
    ],
    steps: [
      {
        title: 'Switch seamlessly between cm and inches',
        body: 'StudFinder uses exact 1 in = 25.4 mm conversion and keeps your scrolled physical position aligned when toggling units.',
      },
      {
        title: 'Verify against a physical ruler or credit card',
        body: 'Open Calibration, place a real metric/inch ruler or a standard 85.6 mm card on the screen, and adjust the scale slider until the ticks match.',
      },
      {
        title: 'Scroll up to 100 cm for longer hardware',
        body: 'Drag the ruler vertically to measure up to 100 cm. Remember to re-align carefully if you reposition a long object, as shifting can add cumulative error.',
      },
    ],
    checklist: [
      'Avoid using Display Zoom modes without re-calibrating',
      'Use the physical ruler calibration on new or unsupported screen sizes',
      'Align the edge of screws or drill bits directly with the 0 mark',
    ],
    faqs: [
      {
        q: 'Why not just use UIScreen.scale?',
        a: 'iOS point-to-millimeter density varies across iPhone models and Display Zoom settings. StudFinder uses verified device specs plus manual calibration.',
      },
    ],
  },
  {
    slug: 'measure-angles-camera-photos',
    category: 'ruler',
    badge: 'Angle Tool • Camera & Photos',
    shortTitle: 'Measure Angles in Photos',
    title: 'Measure Angles in Camera & Photos (0–180°)',
    excerpt:
      'Overlay multiple 3-point angles on live camera previews, frozen frames, or Photo Library images with EXIF-safe coordinate mapping.',
    readTime: '3 min read',
    specPill: '0–180° • Multi-Group',
    specs: [
      { label: 'Range', value: '0–180° (3-Point A–B–C)' },
      { label: 'Sources', value: 'Live Camera, Freeze, Photos' },
      { label: 'Groups', value: 'Multiple Angle Overlays' },
      { label: 'Limitation', value: '2D Image-Plane Angle' },
    ],
    steps: [
      {
        title: 'Hold the camera square to the target plane',
        body: 'Perspective distortion skews 2D angles. Stand directly in front of the shelf, stair rail, or pipe joint before freezing the frame.',
      },
      {
        title: 'Drag vertex B and endpoints A & C',
        body: 'Place the center vertex B at the corner and align legs A and C along the two edges. Add extra angle groups when comparing multiple joints.',
      },
      {
        title: 'Import existing photos without full library access',
        body: 'Even if camera permission is off, you can pick a photo via the system PhotosUI picker — StudFinder handles EXIF orientation automatically.',
      },
    ],
    checklist: [
      'Keep the camera parallel to the measured surface to minimize perspective error',
      'Freeze the live frame before fine-tuning vertex points',
      'Remember this is a 2D image-plane measurement, not 3D LiDAR surveying',
    ],
    faqs: [
      {
        q: 'Can I measure an angle if I denied camera access?',
        a: 'Yes. You can still choose a photo from your Photo Library using the privacy-preserving system picker.',
      },
    ],
  },
  {
    slug: 'watermark-camera-inspection-logs',
    category: 'watermark',
    badge: 'Watermark Cam • Field Notes',
    shortTitle: 'Watermark Camera Logs',
    title: 'Document Wall Scans with the Watermark Camera',
    excerpt:
      'Stamp date, time, and custom project notes directly onto high-resolution inspection photos saved locally to your iPhone.',
    readTime: '2 min read',
    specPill: 'Timestamp • Notes • Local',
    specs: [
      { label: 'Stamps', value: 'Date, Time, Custom Note' },
      { label: 'Location', value: 'Off by Default (Optional)' },
      { label: 'Workflow', value: 'Snap → Preview → Save' },
      { label: 'Storage', value: 'System Photo Library' },
    ],
    steps: [
      {
        title: 'Add your project or wall note before shooting',
        body: 'Type a quick note such as "Living room west wall – 40 cm stud spacing" so the context is baked into the photo.',
      },
      {
        title: 'Snap and review the full-resolution preview',
        body: 'StudFinder captures via AVFoundation at native photo resolution (not a screen grab) and freezes the timestamp at shutter press.',
      },
      {
        title: 'Save to Photos or retake immediately',
        body: 'If Photo Library permission is needed on first save, your preview stays intact so you never lose the shot.',
      },
    ],
    checklist: [
      'Include a piece of tape or ruler in the frame for visual scale',
      'Write clear wall/room notes before pressing the shutter',
      'Review the preview before saving to Photos',
    ],
    faqs: [
      {
        q: 'Does StudFinder keep a cloud gallery of my photos?',
        a: 'No. Photos are processed on-device and saved only to your iPhone Photo Library when you tap Save.',
      },
    ],
  },
  {
    slug: 'location-watermark-privacy',
    category: 'watermark',
    badge: 'Watermark Cam • Privacy',
    shortTitle: 'Location Watermark Privacy',
    title: 'Optional Location Watermarks & Privacy',
    excerpt:
      'Why location watermarks are off by default, how Apple reverse geocoding works, and how to control what appears on shared photos.',
    readTime: '2 min read',
    specPill: 'Off by Default • Apple Geocode',
    specs: [
      { label: 'Default State', value: 'Location Off' },
      { label: 'Geocoding', value: 'Apple Core Location' },
      { label: 'Server Upload', value: 'None by StudFinder' },
      { label: 'Control', value: 'Toggle Anytime' },
    ],
    steps: [
      {
        title: 'Enable location only when site address is needed',
        body: 'By default, location is completely off. Toggle it on in Watermark Camera only when you want an address stamped on jobsite photos.',
      },
      {
        title: 'Understand how address lookup works',
        body: 'When enabled, iOS requests your current coordinates and uses Apple’s reverse-geocoding service to turn them into a readable address.',
      },
      {
        title: 'Double-check before sharing publicly',
        body: 'Saved photos carry the visible text watermark you chose. Review any address stamp before posting photos online.',
      },
    ],
    checklist: [
      'Leave location off for home DIY projects',
      'Check saved photos for address stamps before sharing',
      'Manage permissions anytime in iOS Settings → StudFinder',
    ],
    faqs: [
      {
        q: 'Can I still take watermark photos if I deny location permission?',
        a: 'Yes. Denying or turning off location only omits the address line; timestamps and custom notes continue working normally.',
      },
    ],
  },
  {
    slug: 'iphone-magnetometer-vs-dedicated-stud-finder',
    category: 'safety',
    badge: 'Safety • Comparison',
    shortTitle: 'iPhone vs. Dedicated Finder',
    title: 'iPhone Magnetometer vs. Dedicated Stud Finders',
    excerpt:
      'An honest comparison of what your iPhone’s built-in magnetometer can do versus dedicated electronic wall scanners.',
    readTime: '3 min read',
    specPill: 'Honest Comparison',
    specs: [
      { label: 'iPhone Sensor', value: 'Ferromagnetic Metal Only' },
      { label: 'Dedicated Finder', value: 'Dielectric / Density + AC' },
      { label: 'Depth Reading', value: 'Dedicated Only' },
      { label: 'Advantage', value: 'Always in Your Pocket + 4 Tools' },
    ],
    steps: [
      {
        title: 'Know how each technology works',
        body: 'Dedicated capacitance stud finders sense changes in wall dielectric density (wood vs. air). An iPhone magnetometer senses magnetic flux changes from steel screws, nails, and metal studs.',
      },
      {
        title: 'Where StudFinder shines',
        body: 'Because it is always in your pocket alongside a bubble level, calibrated ruler, angle tool, and watermark camera, StudFinder is ideal for quick shelf hanging, fastener checks, and on-site documentation.',
      },
      {
        title: 'When to reach for a dedicated pro scanner',
        body: 'Before heavy anchoring, cutting into blind walls, or drilling near kitchens, bathrooms, and breaker panels, use a dedicated multi-sensor scanner that checks live AC wires and non-metallic pipes.',
      },
    ],
    checklist: [
      'Use StudFinder to locate drywall screws and steel framing quickly',
      'Do not rely on any phone app alone for electrical or plumbing safety',
      'Combine with a visual check of outlets, baseboards, and plumbing fixtures',
    ],
    faqs: [
      {
        q: 'Can a paid upgrade make the iPhone detect wood or depth?',
        a: 'No. Hardware physics cannot be changed by software. StudFinder Plus removes ads and unlocks unlimited sessions and watermark styles — it never claims deeper or wood-sensing magic.',
      },
    ],
  },
  {
    slug: 'safe-drilling-checklist',
    category: 'safety',
    badge: 'Safety • Pre-Drilling',
    shortTitle: 'Pre-Drilling Safety Checklist',
    title: 'Before You Drill: Wires, Pipes & Walls',
    excerpt:
      'Essential safety habits before drilling into drywall, plaster, or masonry — what a phone can check and what requires pro tools.',
    readTime: '3 min read',
    specPill: 'Safety First',
    specs: [
      { label: 'Live Wires', value: 'Not Detected by Phone' },
      { label: 'PVC / Copper', value: 'Not Detected by Phone' },
      { label: 'Stud Spacing', value: 'Typically 40 cm / 16 in' },
      { label: 'Rule', value: 'Verify Before Drilling' },
    ],
    steps: [
      {
        title: 'Map nearby outlets, switches, and plumbing',
        body: 'Electrical cables and water pipes often run vertically or horizontally from outlets, switches, sinks, and radiators. Avoid drilling directly in line with them.',
      },
      {
        title: 'Check stud spacing consistency',
        body: 'In standard framing, studs sit every 16 in (40.6 cm) or 24 in (61 cm) on center. Confirming multiple screw lines at regular intervals increases confidence.',
      },
      {
        title: 'Use a pilot hole and proper PPE',
        body: 'If you have any doubt, use a dedicated AC/pipe scanner, wear eye protection, and test cautiously with a shallow pilot hole.',
      },
    ],
    checklist: [
      'Check both sides of the wall for outlets, panels, and plumbing',
      'Verify vertical fastener alignment with at least two or three points',
      'Use dedicated AC/pipe detection equipment for critical or blind walls',
    ],
    faqs: [
      {
        q: 'Why does StudFinder include this disclaimer?',
        a: 'Because safety matters more than marketing. Being transparent about what a smartphone magnetometer can and cannot sense helps prevent costly or dangerous drilling mistakes.',
      },
    ],
  },
  {
    slug: 'find-studs-tv-mount-without-stud-finder',
    category: 'detector',
    badge: 'Detector • TV Mounting',
    shortTitle: 'Find Studs for a TV Mount',
    title: 'Find Studs for a TV Mount Without a Stud Finder',
    excerpt:
      'No stud finder at home? Use your iPhone magnetometer to trace drywall screw columns, confirm the stud spacing, and mark TV mount holes on solid framing.',
    readTime: '4 min read',
    specPill: 'Screw Columns • 16 in Spacing',
    specs: [
      { label: 'Goal', value: 'Two Confirmed Stud Lines' },
      { label: 'Signal', value: 'Drywall Screw Columns' },
      { label: 'Typical Spacing', value: '16 in (406 mm) or 24 in' },
      { label: 'Confirm', value: 'Two Heights + Reverse Scan' },
    ],
    steps: [
      {
        title: 'Outline the mount area and note outlets first',
        body: 'Tape the outline of the wall plate where the TV will hang and mark every outlet or switch on that wall. Wiring often runs vertically from outlets, so plan to keep mount bolts away from those vertical lines, and check the other side of the wall for plumbing fixtures.',
      },
      {
        title: 'Baseline, then scan horizontally at two heights',
        body: 'Remove any MagSafe case, hold the phone flat on a quiet spot for 1–2 seconds to set the baseline, then glide slowly across the taped area. Repeat the sweep about 30 cm higher or lower: real studs show magnetic peaks at the same horizontal positions on both passes.',
      },
      {
        title: 'Trace each screw column and measure the spacing',
        body: 'At each peak, scan vertically to confirm a column of drywall screws spaced roughly 20–40 cm apart, and mark the line with painter tape. Measure between two confirmed lines: many homes frame studs 16 in (406 mm) apart, some 24 in, so a matching measurement is strong evidence you found real framing.',
      },
      {
        title: 'Mark bolt holes on the lines, level, then drill pilots',
        body: 'Choose wall-plate holes that land on your confirmed stud lines, check the plate with the dual-axis level, and drill pilot holes exactly as the mount maker instructs. If the pilot bit does not bite into wood, stop and re-scan instead of forcing the bolt.',
      },
    ],
    checklist: [
      'Confirm at least two stud lines before choosing bolt holes',
      'Keep bolts off the vertical lines above and below outlets',
      'A magnetic peak marks a screw, not a guaranteed stud center',
      'If the mount instructions require studs, do not substitute drywall anchors',
    ],
    faqs: [
      {
        q: 'Can an iPhone replace a stud finder for mounting a TV?',
        a: 'It can help you find the screw columns that reveal stud positions, which is often enough to plan bolt holes. It does not detect wood, live wires, or pipes directly, so for a heavy TV or a wall you cannot verify, confirm with a dedicated scanner or a professional before drilling.',
      },
      {
        q: 'What if I only find one stud behind the TV position?',
        a: 'Shift the TV sideways so the plate spans two studs, or use a wider wall plate made for single-stud or off-center mounting. Hanging a large TV from one stud plus drywall anchors is only an option when the mount and anchor makers explicitly rate that setup for your TV weight.',
      },
      {
        q: 'The signal is continuous instead of separate peaks. What does that mean?',
        a: 'A continuous magnetic signal along a vertical line usually means a steel stud rather than screws in wood. Steel studs need fasteners and anchors rated for metal framing; standard wood lag bolts are not the right hardware.',
      },
    ],
  },
  {
    slug: 'rental-move-in-inspection-photos',
    category: 'watermark',
    badge: 'Watermark \u2022 Rental Inspection',
    shortTitle: 'Rental Move-In Inspection Photos',
    title: "Rental Move-In Photos: Timestamp Every Room",
    excerpt:
      'Photograph existing damage before furniture goes in. A timestamp and a room note on each photo make move-out deposit talks much easier.',
    readTime: '3 min read',
    specPill: 'Timestamp \u2022 Room Notes',
    specs: [
      { label: 'Tool', value: 'Watermark Camera' },
      { label: 'Record', value: 'Timestamp + Custom Note' },
      { label: 'Location', value: 'Optional, Off by Default' },
      { label: 'Storage', value: 'Saved to Photo Library' },
    ],
    steps: [
      {
        title: 'Start with empty rooms, one wide shot per wall',
        body: 'Before any furniture goes in, stand in each corner and photograph every wall, the floor, windows, and built-in appliances. Wide shots prove the overall condition; close-ups alone cannot show which room damage was in.',
      },
      {
        title: 'Move in close on every mark you find',
        body: 'Photograph cracks, stains, nail holes, chipped tiles, and scratched floors up close, and put the room and wall in the note, for example \u201cLiving room, window wall, crack by the frame\u201d. A note on the photo beats a filename you have to decode months later.',
      },
      {
        title: 'Keep the timestamp on, decide on location yourself',
        body: 'The timestamp watermark records when each photo was taken, right on the image. The location address watermark is optional and off by default: turn it on only if you are comfortable sharing the address on photos you may send to a landlord or agent.',
      },
      {
        title: 'Send the set the same day and keep the originals',
        body: 'Email or message the photos to the landlord or agent on move-in day, so a dated copy exists outside your phone. Keep the unedited originals in your Photo Library with a backup, and do not filter or crop the copies you rely on.',
      },
    ],
    checklist: [
      'Wide shot of every wall before furniture goes in',
      'Close-up plus room note for each crack, stain, or hole',
      'Timestamp on; location only if you want the address shown',
      'Send the set to the landlord or agent the same day',
    ],
    faqs: [
      {
        q: 'Do timestamped photos guarantee my deposit back?',
        a: 'No photo can guarantee that. Timestamped move-in photos simply make it far easier to show what damage already existed and when you recorded it; the lease and local rules still decide the deposit.',
      },
      {
        q: 'Should I turn on the location watermark for a rental?',
        a: 'It is optional and off by default. It can tie photos to the property address, but it also prints that address on every image you share, so many renters keep it off and rely on the timestamp plus room notes.',
      },
      {
        q: 'What if I find damage a few days after moving in?',
        a: 'Photograph it as soon as you notice it, with the timestamp on and a note saying where it is, then notify the landlord or agent in writing the same day so the record is close to move-in.',
      },
    ],
  },
  {
    slug: 'find-hidden-nails-reclaimed-wood',
    category: 'detector',
    badge: 'Detector • Reclaimed Wood',
    shortTitle: 'Find Hidden Nails in Old Wood',
    title: 'Find Hidden Nails in Reclaimed Wood With iPhone',
    excerpt:
      'Scan pallet and barn wood with your iPhone magnetometer before sanding or sawing, mark each nail, and know which metals it cannot see.',
    readTime: '3 min read',
    specPill: 'Nails • Screws • Both Sides',
    specs: [
      { label: 'Sensor', value: '3-Axis Magnetometer' },
      { label: 'Detects', value: 'Iron & Steel Fasteners' },
      { label: 'Misses', value: 'Aluminum, Copper, Brass' },
      { label: 'Best Practice', value: 'Grid Scan, Both Sides' },
    ],
    steps: [
      {
        title: 'Clean the board and look before you scan',
        body: 'Brush off dirt and check both faces and the edges for nail heads, rust stains, and filled holes. Eyes catch what sits on the surface; the magnetometer is for what is buried, broken off, or hidden under paint.',
      },
      {
        title: 'Remove magnetic cases and set a baseline off the wood',
        body: 'Take off any MagSafe case or magnetic mount, then hold the phone flat in the air away from the board and tools for 1–2 seconds so StudFinder locks a clean baseline before you start.',
      },
      {
        title: 'Sweep a slow grid over both faces',
        body: 'Glide the phone flat along the board in overlapping passes, then flip the board and repeat. A buried nail shows as a local peak in ΔµT; mark each peak with chalk or painter tape and note which face read stronger — that side is usually closer to the metal.',
      },
      {
        title: 'Pull or punch out every mark, then rescan',
        body: 'Remove each marked nail or drive it below the surface, then scan the whole board again. A second pass catches broken tips the first pass masked, and only a clean rescan means the board is ready for the sander or saw.',
      },
    ],
    checklist: [
      'Visual check first: heads, rust stains, filled holes, edges',
      'MagSafe case off; baseline set away from wood and tools',
      'Slow overlapping grid on both faces, mark every peak',
      'Pull or punch out, rescan, and only then sand or saw',
    ],
    faqs: [
      {
        q: 'Which metals will the iPhone magnetometer miss?',
        a: 'It reacts to ferromagnetic metal — iron and most steel nails and screws. Aluminum, copper, and brass fasteners do not disturb the field, and some stainless screws register only weakly, so a quiet scan is not proof the board is metal-free.',
      },
      {
        q: 'How deep can it find a broken nail tip?',
        a: 'There is no fixed depth: signal fades quickly with distance, which is why scanning both faces matters. A tip near the far face may barely register from the front and show clearly from the back.',
      },
      {
        q: 'Can I skip the visual check if the scan is clean?',
        a: 'No. Treat the scan as a second layer, not a guarantee. Keep eye protection on for sanding and sawing, and stop if a blade or belt hits anything unexpected.',
      },
    ],
  },
];

const ZH_CN_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: '金属探测 • 墙体扫测',
    shortTitle: '用 iPhone 找墙内螺丝与龙骨',
    title: '如何用 iPhone 磁力计辅助寻找墙内螺丝与金属龙骨',
    excerpt: '通过 Core Motion 磁场读数定位石膏板螺丝、铁钉与轻钢龙骨的实用步骤，并减少手部晃动误报。',
    steps: [
      {
        title: '先摘掉 MagSafe 手机壳和磁吸配件',
        body: '磁吸环、磁吸卡包、引磁片离 iPhone 的磁力计只有几毫米，读数会被带偏。打开探测前，先把带磁性的手机壳和配件都取下来。',
      },
      {
        title: '贴在墙面安静处，平稳放 1–2 秒',
        body: '把手机平贴在石膏板上，选一段没有干扰的位置别动。StudFinder 会先算出中位数基线和稳定的噪声底，之后再开始扫墙才准。',
      },
      {
        title: '慢速横扫，盯着 ΔµT 和强度条',
        body: '保持匀速横向滑动。ΔµT 超过迟滞阈值时，先用美纹纸轻轻标一下候选点，再竖着扫一遍，看螺丝点位是不是沿着一条龙骨线排下来。',
      },
    ],
    checklist: [
      '摘掉 MagSafe 手机壳、磁吸支架和磁吸底座',
      '等 1–2 秒稳定窗口走完再开始扫',
      '每个峰值都要反方向再扫一遍，并竖向复核',
      '记住：磁峰找的是金属紧固件，不是木龙骨本身',
    ],
    faqs: [
      {
        q: '为什么峰值总是沿一条竖线一个点一个点出现？',
        a: '木龙骨石膏板墙里，磁力计感应到的是打在木龙骨上的钢制石膏板螺丝，它们竖向每隔 20–40 cm 一颗。',
      },
      {
        q: '出现磁峰，就能放心打孔吗？',
        a: '不能。只要墙里有可能走电线管、水管或结构钢，打孔前务必再用专业墙体探测仪确认一遍。',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: '金属探测 • 信号算法',
    shortTitle: '基线归零与噪声过滤原理',
    title: '磁场基线校准与噪声过滤原理解析',
    excerpt: '了解为何将 iOS 系统校准与现场基线分离，以及何时应该点击“重新归零”。',
    steps: [
      {
        title: '先分清地磁背景和 ΔµT',
        body: '地球背景磁场随地区不同，一般在 25–65 µT。StudFinder 会把这段背景冻结为 baselineM，再跟踪带符号的 ΔµT = filtered(M) − baselineM。',
      },
      {
        title: '归零时保持手机姿势不变',
        body: '转动 iPhone 会改变机身偏差与环境磁场的叠加方式。稳定基线时，就用同一个平贴墙面的姿势拿稳，别翻转。',
      },
      {
        title: '换一面墙或换个房间，就重新归零',
        body: '暖气片、钢制门框、大型家电都会改变周围磁场。换墙扫测，或者看到读数持续漂移时，点一下“重新归零”。',
      },
    ],
    checklist: [
      '归零位置要避开大型家电和墙角的金属护角条',
      '扫墙过程中不要旋转手机',
      '如果基线正好锁在隐藏螺丝上，点“重新归零”重来',
    ],
    faqs: [
      {
        q: 'iOS 弹出指南针校准提示怎么办？',
        a: '系统校准由 iOS 的 Core Motion 负责。如果传感器提示精度低或有干扰，先远离金属家具，再拿着手机轻轻画 8 字。',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: '金属探测 • 墙体差异',
    shortTitle: '轻钢龙骨与木龙骨螺丝区别',
    title: '石膏板螺丝、铁钉与轻钢龙骨：磁场信号有何不同',
    excerpt: '学会区分木龙骨上的离散螺丝峰值与轻钢龙骨的连续磁场异常，以及瓷砖/厚墙的影响。',
    steps: [
      {
        title: '木龙骨看竖向一串离散峰值',
        body: '木龙骨上的石膏板大约每隔 30 cm 打一颗螺丝。竖着扫过去，会看到周期性的尖峰，中间夹着安静的空段，这就是木龙骨的典型信号。',
      },
      {
        title: '轻钢龙骨是整条连续读数',
        body: '商装和新式隔墙常用镀锌轻钢龙骨（C 型龙骨），沿龙骨线上下扫，磁异常会一直持续不断，不会像螺丝那样断断续续。',
      },
      {
        title: '抹灰、瓷砖和厚板材会削弱信号',
        body: '磁场强度随距离衰减很快。厚抹灰层、木板条、瓷砖后面的紧固件信号，都会比标准 12 mm 石膏板后面弱不少。',
      },
    ],
    checklist: [
      '竖向追踪 40–60 cm，分清单颗钉子和整条龙骨线',
      '瓷砖或厚木饰面板后面信号偏弱，属于正常现象',
      '连续信号别直接认定是轻钢龙骨，先看附近有没有插座',
    ],
    faqs: [
      {
        q: 'StudFinder 能测到铝或铜吗？',
        a: '不能。铝、铜、木材和 PVC 都不是铁磁性材料，不会产生明显的静态磁异常。',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: '金属探测 • 抗干扰',
    shortTitle: '避免 MagSafe 与金属角条误报',
    title: '如何避免虚假峰值：MagSafe 手机壳、扬声器与金属护角',
    excerpt: '常见室内磁干扰源排查，以及如何使用暂停、重新归零和双向复扫验证真实目标。',
    steps: [
      {
        title: '先把手机上的磁吸配件清干净',
        body: '哪怕只是手机壳里一圈薄薄的磁吸环，也能带来几百 µT 的偏移。扫墙之前，先全部取下。',
      },
      {
        title: '远离金属护角和插座底盒',
        body: '石膏板墙角里常有镀锌钢护角条，插座底盒也多用金属支架固定。设定基线时，和这些位置保持 15–20 cm 距离。',
      },
      {
        title: '用暂停加反向复扫来验真',
        body: '有提示先别急着标记，暂停或走完这一趟，再从对面反方向扫回来。真螺丝会在同一个美纹纸标记处重复出现。',
      },
    ],
    checklist: [
      '取下磁吸手机壳、磁吸环，以及靠近手机的磁性表带',
      '留意墙另一面的暖气片、电视支架和音箱磁铁',
      '用铅笔正式标记前，至少重复验证两次',
    ],
    faqs: [
      {
        q: '为什么一暂停或一切后台，报警就停了？',
        a: '这是有意设计的：暂停或切到后台时，StudFinder 会冻结显示并取消震动/声音提示，恢复时要求用新数据重新判断。',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: '水平仪 • 对齐测量',
    shortTitle: '双轴气泡水平仪使用指南',
    title: '使用双轴气泡水平仪安装隔板、挂画与家具',
    excerpt: '利用重力向量同时读取 X/Y 双轴倾角，快速找平墙面隔板、相框与家电底座。',
    steps: [
      {
        title: '平放，或用手机直边贴靠',
        body: '测隔板平面时把 iPhone 平放在板面上做双轴找平；测相框时，把手机的直边侧面贴住相框边框即可。',
      },
      {
        title: '同时看 X/Y 角度和中央气泡',
        body: '两个轴都进入水平容差范围时，气泡会回到中央并以鼠尾草绿高亮提示，这时就是平的。',
      },
      {
        title: '隔板太短或不平时垫一把直尺',
        body: '如果隔板比手机还短，或者板面本身不平，先在支架上架一把刚性直尺，再把 iPhone 放在直尺上测。',
      },
    ],
    checklist: [
      '平放前擦掉手机背面的灰尘和碎屑',
      '留意摄像头凸起会不会把手机垫歪（必要时用参考面校准）',
      '长隔板要两头都测一遍再下结论',
    ],
    faqs: [
      {
        q: '为什么把手机竖起来拿，水平仪会报错？',
        a: '双轴气泡水平仪是为平放或近乎平放的姿势设计的。姿势不合适时，StudFinder 会给出警告，而不是硬凑一个假的零度读数。',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: '水平仪 • 误差校准',
    shortTitle: '校准水平仪与镜头凸起误差',
    title: '如何校准 iPhone 水平仪并抵消摄像头凸起误差',
    excerpt: '在已知水平面上保存参考姿态，消除手机摄像头模组凸起造成的微小倾角偏差。',
    steps: [
      {
        title: '把 iPhone 放到已知水平面上',
        body: '找一把可信的传统水平仪确认过的台面，或一块验证过平整的台面。按平时测量的习惯放下手机，让摄像头凸起正常接触台面。',
      },
      {
        title: '点“校准参考面”',
        body: 'StudFinder 会把当前的相对旋转矩阵/四元数记为零点参考，正好抵消摄像头模组凸起带来的那一点倾角。',
      },
      {
        title: '换手机壳或换台面后恢复默认',
        body: '如果换上了能把摄像头凸起填平的厚保护壳，点“重置”，回到出厂重力参考即可。',
      },
    ],
    checklist: [
      '校准时用的带壳/裸机状态，要和实际测量时一致',
      '换了手机壳之后，重新检查一遍校准',
      '随时可以点“重置”恢复出厂零点',
    ],
    faqs: [
      {
        q: '关掉 App 后校准还在吗？',
        a: '在。参考校准只保存在本机上，直到您主动重置为止。',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: '屏幕尺 • 物理校准',
    shortTitle: '屏幕尺校准（厘米与 1/8 英寸）',
    title: '如何用实体尺校准 iPhone 屏幕尺（0–100 cm）',
    excerpt: '使用可上下拖动的双边尺测量螺丝与钻头尺寸，并针对不同机型或显示缩放进行物理校准。',
    steps: [
      {
        title: '厘米和英寸无缝切换',
        body: 'StudFinder 严格按 1 in = 25.4 mm 换算，切换单位时您滚动到的实际物理位置会保持对齐，不会跳位。',
      },
      {
        title: '拿实体尺或标准卡片对一遍',
        body: '打开校准，把一把真实的公制/英制尺子，或一张 85.6 mm 的标准卡片贴在屏幕上，拖动比例滑块，直到刻度完全重合。',
      },
      {
        title: '向上滚动，最长可量 100 cm',
        body: '竖向拖动尺子即可量到 100 cm。量长物件中途挪动位置后要重新对齐，移位会带来累积误差。',
      },
    ],
    checklist: [
      '用了显示缩放模式，就要重新校准再测',
      '新机型或未适配的屏幕尺寸，先做一次实体尺校准',
      '螺丝、钻头的边缘要直接对准 0 刻度线',
    ],
    faqs: [
      {
        q: '为什么不直接用 UIScreen.scale？',
        a: '不同 iPhone 机型、不同显示缩放设置下，iOS 的点到毫米密度都不一样。StudFinder 用的是经核实的机型参数，再加上手动校准兜底。',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: '角度测量 • 相机与相册',
    shortTitle: '相机取景与照片三点测角',
    title: '在相机取景或相册照片中测量平面夹角（0–180°）',
    excerpt: '支持多组三点角度叠加、定格画面与相册选图，并自动处理照片方向与透视提醒。',
    steps: [
      {
        title: '相机正对目标平面再拍',
        body: '透视会把二维角度拉歪。定格画面前，先正对着隔板、楼梯扶手或管道接头站好，再取景。',
      },
      {
        title: '拖动顶点 B 和两端 A、C',
        body: '把中心顶点 B 放在拐角处，让 A、C 两条边分别贴住两条边线。需要对比多个接头时，可以再加一组角度。',
      },
      {
        title: '不用开全相册权限也能导入照片',
        body: '就算相机权限关着，也能通过系统的 PhotosUI 选择器挑一张照片，StudFinder 会自动处理 EXIF 方向。',
      },
    ],
    checklist: [
      '相机尽量与被测表面平行，减少透视误差',
      '先定格实时画面，再慢慢微调顶点位置',
      '记住这是二维图像平面测角，不是 3D LiDAR 测绘',
    ],
    faqs: [
      {
        q: '拒绝了相机权限，还能测角度吗？',
        a: '可以。用注重隐私的系统选择器从相册里选一张照片，一样能测。',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: '水印相机 • 施工留档',
    shortTitle: '用施工水印相机拍照留档',
    title: '用施工水印相机记录墙面标记、时间与项目备注',
    excerpt: '在原分辨率照片上叠加时间戳与文字备注，仅保存到系统相册，不上传云端。',
    steps: [
      {
        title: '拍照前先写好项目或墙面备注',
        body: '先随手写一句，比如“客厅西墙 – 龙骨间距 40 cm”，拍下时这段信息就直接印在照片上了，后面翻图不用猜。',
      },
      {
        title: '拍完先看全分辨率预览',
        body: 'StudFinder 通过 AVFoundation 按相机原生照片分辨率拍摄（不是截屏），时间戳在按下快门那一刻就冻结了。',
      },
      {
        title: '存入相册，或当场重拍',
        body: '第一次保存需要相册权限时，预览图会保留着，不会因为去授权就把这张照片弄丢。',
      },
    ],
    checklist: [
      '画面里带一截美纹纸或一把尺子，方便看比例',
      '按快门前把墙面/房间备注写清楚',
      '存入相册前先认真看一遍预览',
    ],
    faqs: [
      {
        q: 'StudFinder 会在云端留一份我的照片吗？',
        a: '不会。照片只在本机处理，只有您点“保存”时才会存进 iPhone 的系统相册。',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: '水印相机 • 隐私控制',
    shortTitle: '可选位置水印与本地隐私',
    title: '可选位置水印如何工作：默认关闭与隐私保护说明',
    excerpt: '位置水印默认关闭，仅在您开启并授权后调用 Apple 地址解析，分享前可随时检查。',
    steps: [
      {
        title: '只有需要工地地址时才开定位',
        body: '定位默认完全关闭。只有想把地址印到施工现场照片上时，才去水印相机里打开它。',
      },
      {
        title: '了解一下地址是怎么查出来的',
        body: '开启后，iOS 会请求您当前的位置坐标，再调用 Apple 的逆地理编码服务，把坐标转成可读的地址文字。',
      },
      {
        title: '公开发布前再检查一遍',
        body: '保存下来的照片上带着您选定的可见文字水印。发到网上之前，先看一眼有没有不想公开的地址信息。',
      },
    ],
    checklist: [
      '家里自己 DIY 时，定位保持关闭就行',
      '分享前检查已保存照片上有没有地址水印',
      '权限随时可在 iOS 设置 → StudFinder 里管理',
    ],
    faqs: [
      {
        q: '拒绝定位权限，还能拍水印照片吗？',
        a: '能。拒绝或关闭定位只是不显示地址那一行，时间戳和自定义备注照常工作。',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: '安全与对比 • 原理',
    shortTitle: '手机磁力计 vs 专业墙体探测仪',
    title: 'iPhone 磁力计与专业电容式墙体探测仪对比',
    excerpt: '客观对比手机内置磁力计与专业多传感器墙体扫描仪的适用场景与物理局限。',
    steps: [
      {
        title: '先搞清两种技术的原理',
        body: '专业电容式墙体探测仪感应的是墙体介电密度的变化（木头和空腔的区别）；iPhone 磁力计感应的是钢制螺丝、铁钉和金属龙骨带来的磁通量变化，路子完全不同。',
      },
      {
        title: 'StudFinder 擅长的场景',
        body: '它随时在您口袋里，还顺带集成了气泡水平仪、校准过的屏幕尺、角度工具和水印相机，临时挂个隔板、复查一下紧固件位置、现场拍照留档，都很顺手。',
      },
      {
        title: '什么时候该上专业扫描仪',
        body: '做重型锚固、在看不见内部的墙上开孔，或者在厨房、卫生间、配电箱附近打孔之前，请用能测带电交流电线和非金属管道的专业多传感器墙体探测仪。',
      },
    ],
    checklist: [
      '用 StudFinder 快速找石膏板螺丝和钢制龙骨',
      '电线和水管安全，不能只依赖任何一款手机 App',
      '再结合插座、踢脚线和水暖器具的位置做目视核对',
    ],
    faqs: [
      {
        q: '付费升级能让 iPhone 测出木头或深度吗？',
        a: '不能。硬件物理限制不是软件能改的。StudFinder Plus 只是去广告、解锁不限次会话和更多水印样式，从不宣称能测得更深或能感应木头。',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: '安全规范 • 打孔前必看',
    shortTitle: '打孔前安全检查清单',
    title: '墙面打孔前安全检查清单：电线、水管与承重墙',
    excerpt: '在石膏板、抹灰墙或混凝土墙面钻孔前，必须核对的安全步骤与专业工具建议。',
    steps: [
      {
        title: '先摸清附近的插座、开关和水暖走向',
        body: '电线和水管常沿插座、开关、水槽、暖气片竖向或横向走。打孔位置要避开和它们正对的这条线。',
      },
      {
        title: '核对龙骨间距是否有规律',
        body: '标准龙骨排布一般是中心距 16 in（40.6 cm）或 24 in（61 cm）。能在等间距位置对上多条螺丝线，把握就大得多。',
      },
      {
        title: '先打导引孔，并做好防护',
        body: '心里没底时，先用专业交流电/管道探测仪扫一遍，戴好护目镜，再用浅导引孔小心试探。',
      },
    ],
    checklist: [
      '墙的两面都看一遍：插座、配电箱、水暖器具',
      '竖向至少对齐两到三个紧固件点位再确认',
      '关键墙面和盲墙，务必用专业交流电/管道探测设备',
    ],
    faqs: [
      {
        q: 'StudFinder 为什么要专门写这份免责说明？',
        a: '因为安全比营销重要。把手机磁力计能测什么、不能测什么讲透，才能避免代价高昂甚至危险的打孔失误。',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: '金属探测 • 电视挂墙',
    shortTitle: '挂电视前找墙内龙骨',
    title: '没有墙体探测仪，怎么找龙骨挂电视',
    excerpt: '家里没有墙体探测仪时，用 iPhone 磁力计追踪石膏板螺丝列、核对龙骨间距，再把电视支架的螺栓孔标在实心龙骨上。',
    steps: [
      {
        title: '先框出支架位置，记下插座',
        body: '用美纹纸贴出电视支架底板的轮廓，并标出这面墙上的插座和开关。电线常从插座竖直上下走，支架螺栓要避开这些竖线；同时看看墙另一面有没有水管洁具。',
      },
      {
        title: '先归零，再在两个高度横扫',
        body: '摘掉 MagSafe 手机壳，把手机平贴在墙面安静处停 1–2 秒完成基线归零，然后在贴好的区域内慢速横扫。再上下错开约 30 cm 扫第二遍：真龙骨在两遍里出现的磁峰横向位置应该一致。',
      },
      {
        title: '追踪螺丝列，量龙骨间距',
        body: '在每个磁峰处竖着扫，确认是一列间距约 20–40 cm 的石膏板螺丝，再用美纹纸标出这条线。量一下两条已确认线之间的距离：很多住宅龙骨间距是 16 英寸（406 mm），也有 24 英寸的，量距对得上就是找到真龙骨的有力证据。',
      },
      {
        title: '螺栓孔落在龙骨线上，调平再打预孔',
        body: '选底板上正好落在已确认龙骨线上的孔位，用双轴水平仪把底板调平，再按支架说明书打预孔。如果钻头没有咬进木头的感觉，停下来重新扫测，不要硬拧螺栓。',
      },
    ],
    checklist: [
      '选螺栓孔之前，至少确认两条龙骨线',
      '螺栓避开插座正上、正下方的竖线',
      '磁峰标出的是螺丝位置，不保证是龙骨正中心',
      '说明书要求打进龙骨时，不要用石膏板膨胀塞替代',
    ],
    faqs: [
      {
        q: '挂电视能用 iPhone 代替墙体探测仪吗？',
        a: '它能帮你找到暴露龙骨位置的螺丝列，多数情况下足够规划螺栓孔位。但它测不到木头本身，也测不到带电电线和水管；电视较重或墙体情况无法确认时，打孔前请再用专业探测仪确认，或请专业人员处理。',
      },
      {
        q: '电视位置后面只找到一条龙骨怎么办？',
        a: '把电视横向挪一挪，让底板跨住两条龙骨；或者换一块为单龙骨、偏心安装设计的加宽底板。单龙骨加石膏板锚栓只适用于支架和锚栓厂家明确标注能承重你的电视重量的情况。',
      },
      {
        q: '信号是连续的一条，而不是一个个峰值，说明什么？',
        a: '沿竖线连续不断的磁信号，通常是轻钢龙骨，而不是木龙骨上的螺丝。轻钢龙骨要用适用于金属龙骨的紧固件和锚栓，普通木用拉力螺栓不合适。',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: '水印相机 • 租房验房',
    shortTitle: '租房入住验房拍照',
    title: '租房入住验房拍照：每个房间都带时间戳留档',
    excerpt: '家具搬进来之前，先把原有破损拍下来。每张照片带时间戳和房间备注，退租谈押金时好说话得多。',
    steps: [
      { title: '趁房间还空着，每面墙先拍一张全景', body: '家具进场前，站在每个角落把每面墙、地板、窗户和自带家电都拍一遍。全景能证明整体状况，只拍特写，几个月后根本分不清是哪间房的破损。' },
      { title: '发现的每一处痕迹都凑近拍', body: '裂缝、污渍、钉孔、瓷砖缺口、地板划痕都拍特写，备注里写清房间和墙面，比如“客厅靠窗墙，窗框旁裂缝”。备注直接印在照片上，比事后猜文件名靠谱。' },
      { title: '时间戳打开，定位自己决定', body: '时间戳水印会把拍摄时间直接记在图片上。位置地址水印是可选的、默认关闭：只有你不介意把地址发给房东或中介时才打开。' },
      { title: '当天就发出去，原图自己留好', body: '入住当天就把照片用邮件或消息发给房东或中介，这样手机之外也有一份带日期的记录。未编辑的原图留在相册里并备份，不要给要留档的照片加滤镜或裁剪。' },
    ],
    checklist: ['家具进场前，每面墙都拍全景', '每处裂缝、污渍、钉孔都拍特写加房间备注', '时间戳打开；定位只在想显示地址时才开', '当天把整套照片发给房东或中介'],
    faqs: [
      { q: '带时间戳的照片能保证押金全退吗？', a: '任何照片都保证不了。入住时带时间戳的照片只是让你更容易证明哪些破损原本就有、是什么时候记录的；押金怎么退，还是看合同和当地规定。' },
      { q: '租房验房要打开位置水印吗？', a: '可选，默认关闭。它能把照片和房源地址对应起来，但也会把地址印在你分享的每张图上，所以很多人不开，只靠时间戳加房间备注。' },
      { q: '入住几天后才发现破损怎么办？', a: '一发现就拍，打开时间戳，备注写清位置，当天书面通知房东或中介，让记录时间尽量贴近入住日。' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: '金属探测 • 旧木找钉',
    shortTitle: '旧木里找隐藏钉子',
    title: '旧木板砂磨锯切前，用 iPhone 找隐藏钉子',
    excerpt: '托盘木、老木板加工前先用 iPhone 磁力计扫一遍，标出每颗钉子，也说清哪些金属它测不到。',
    steps: [
      { title: '先刷干净，眼睛看一遍', body: '刷掉浮土，正反面和侧边都看：钉头、锈斑、填过的孔。表面能看到的靠眼睛，磁力计负责埋在里面、断掉或被油漆盖住的。' },
      { title: '摘磁吸壳，在木板外归零', body: '取下 MagSafe 手机壳和磁吸支架，把手机平举在远离木板和工具的地方停 1–2 秒，让 StudFinder 先锁一个干净的基线。' },
      { title: '正反面慢速网格扫', body: '手机平贴板面，一道压一道慢慢扫，翻面再来一遍。埋着的钉子会让 ΔµT 出现局部峰值，用粉笔或美纹纸标出来，并记下哪面读数更强——通常那面离金属更近。' },
      { title: '拔掉或冲沉，再复扫', body: '标出的钉子逐个拔掉或冲到表面以下，然后整块板再扫一遍。复扫能抓到第一遍被掩盖的断钉尖，复扫干净了再上砂磨机或锯。' },
    ],
    checklist: ['先目检：钉头、锈斑、填孔、侧边', '摘磁吸壳，远离木板和工具归零', '正反面慢速网格扫，峰值全标出', '拔钉或冲沉后复扫，再加工'],
    faqs: [
      { q: '哪些金属 iPhone 磁力计测不到？', a: '它只感应铁磁性金属——铁钉和大多数钢制螺丝。铝、铜、黄铜紧固件不会扰动磁场，有些不锈钢螺丝反应也很弱，所以扫着安静不等于板里没金属。' },
      { q: '断在里面的钉尖能测多深？', a: '没有固定深度，信号随距离衰减很快，所以正反面都要扫。靠近背面的钉尖从正面可能几乎没反应，翻过来就很明显。' },
      { q: '扫着干净，可以不目检吗？', a: '不可以。扫描只是第二层保险，不是保证。砂磨锯切照样戴护目镜，刀片或砂带碰到异物立刻停。' },
    ],
  },
};

const ZH_TW_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: '金屬探測 • 牆體掃測',
    shortTitle: '用 iPhone 找牆內螺絲與龍骨',
    title: '如何用 iPhone 磁力計輔助尋找牆內螺絲與金屬龍骨',
    excerpt: '用 Core Motion 磁場讀數一步步找出石膏板螺絲、鐵釘與輕鋼龍骨的位置，避開假峰值，掃得更準。',
    steps: [
      {
        title: '先拿掉 MagSafe 手機殼和磁吸配件',
        body: 'MagSafe 磁圈、磁吸錢包和金屬背板離 iPhone 磁力計只有幾公釐，會直接扭曲讀數。打開探測前，先把這類磁吸手機殼全部取下。',
      },
      {
        title: '在安靜的牆面位置平貼停留 1–2 秒',
        body: '把手機平行貼在石膏板上，選一段沒有干擾的牆面，讓 StudFinder 先算出中位數基準和穩定的雜訊底，之後再開始移動掃測。',
      },
      {
        title: '慢慢橫掃，盯著 ΔµT 和強度條',
        body: '以穩定速度水平滑動。當 ΔµT 超過遲滯門檻時，先用紙膠帶輕輕標記候選點，再改成垂直掃一次，看螺絲是否沿著同一條龍骨排列。',
      },
    ],
    checklist: [
      '取下 MagSafe 手機殼、手機支架或磁吸底座',
      '等 1–2 秒穩定時間跑完再開始掃',
      '每個峰值都要從反方向和垂直方向各複掃一次確認',
      '記住：磁場峰值代表的是金屬扣件，不是木頭本身',
    ],
    faqs: [
      {
        q: '為什麼讀數會沿著一條垂直線在幾個點上出現峰值？',
        a: '木龍骨石膏板牆裡，磁力計感應到的是沿木龍骨每 20–40 cm 垂直排列的鋼製石膏板螺絲。',
      },
      {
        q: '出現磁場峰值，就代表可以直接鑽孔嗎？',
        a: '不行。只要有可能碰到電線管路、水管或結構鋼材，務必再用專用牆體掃描儀確認一次。',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: '金屬探測 • 訊號演算法',
    shortTitle: '基準歸零與雜訊過濾原理',
    title: '磁場基準校準與雜訊過濾原理解析',
    excerpt: 'StudFinder 為什麼把 iOS 系統校準和現場基準分開處理？又該在什麼時候點「重新歸零」？這篇一次講清楚。',
    steps: [
      {
        title: '先分清楚地球背景磁場和 ΔµT',
        body: '地球背景磁場依所在地不同，通常在 25–65 µT 之間。StudFinder 會把這個背景凍結為 baselineM，再追蹤帶正負號的 ΔµT = filtered(M) − baselineM。',
      },
      {
        title: '建立基準時保持手機方向不變',
        body: '轉動 iPhone 會改變裝置偏差與環境磁場的交互方式。穩定期間請用同一個平貼姿勢靠著牆面，不要旋轉。',
      },
      {
        title: '換牆面或換房間就重新歸零',
        body: '暖氣片、鋼製門框和大型家電都會改變周圍磁場。只要換一面牆，或看到讀數持續漂移，就點「重新歸零」。',
      },
    ],
    checklist: [
      '建立基準時避開大型家電和鋼製牆角護角',
      '掃測過程中不要中途旋轉手機',
      '如果基準剛好鎖在隱藏螺絲上，立刻點「重新歸零」',
    ],
    faqs: [
      {
        q: 'iOS 跳出要校準指南針時怎麼辦？',
        a: '系統校準由 iOS Core Motion 管理。若感測器顯示精度低或受干擾，先離開金屬家具，再拿著手機輕輕畫 8 字。',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: '金屬探測 • 牆體差異',
    shortTitle: '輕鋼龍骨與木龍骨螺絲區別',
    title: '石膏板螺絲、鐵釘與輕鋼龍骨：磁場訊號有何不同',
    excerpt: '怎麼分辨整條連續的輕鋼龍骨，和木龍骨上單顆孤立的石膏板螺絲？磚牆和混凝土牆的反應又為什麼不一樣？',
    steps: [
      {
        title: '木龍骨看的是垂直排列的離散峰值',
        body: '木龍骨上的石膏板大約每 30 cm 鎖一顆螺絲。垂直掃過去，會看到週期性的尖峰，中間夾著安靜的空段。',
      },
      {
        title: '輕鋼龍骨會呈現連續讀數',
        body: '商用或新式隔間常用的鍍鋅輕鋼架 C 型龍骨，會沿著整條龍骨線產生持續的磁場異常，上下掃都不會斷。',
      },
      {
        title: '厚牆面會吃掉訊號',
        body: '磁場強度隨距離快速衰減。厚灰泥、木板條或磁磚後面的扣件訊號，會比標準 12 mm 石膏板後面弱很多。',
      },
    ],
    checklist: [
      '垂直追蹤 40–60 cm，分辨單顆釘子和整條龍骨線',
      '磁磚或厚木板牆面後面，預期訊號會比較弱',
      '連續訊號不要直接認定是輕鋼龍骨，先檢查附近插座',
    ],
    faqs: [
      {
        q: 'StudFinder 能測到鋁或銅這類非鐵金屬嗎？',
        a: '不行。鋁、銅、木頭和 PVC 都不是鐵磁性材料，不會產生明顯的靜態磁場異常。',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: '金屬探測 • 抗干擾',
    shortTitle: '避免 MagSafe 與金屬護角誤報',
    title: '如何避免虛假峰值：MagSafe 手機殼、喇叭與金屬護角',
    excerpt: '家裡哪些東西最容易造成磁場干擾？StudFinder 的暫停、冷卻和複掃流程，又是怎麼把這些假訊號過濾掉的？',
    steps: [
      {
        title: '先把手機上的磁吸配件全部拿掉',
        body: '就算只是手機殼裡一圈薄薄的磁鐵，也可能帶來好幾百 µT 的偏移。掃測前一定要先拆掉。',
      },
      {
        title: '避開金屬護角和插座盒',
        body: '石膏板轉角常有鍍鋅鋼護角條，電器盒也用金屬支架固定。設定基準時，請離這些位置至少 15–20 cm。',
      },
      {
        title: '用暫停加反向複掃來驗證',
        body: '警示響起時，先暫停或完成這一趟，再從反方向掃回來。真正的扣件會在同一個膠帶標記上重複出現。',
      },
    ],
    checklist: [
      '取下磁吸手機殼、磁圈，以及靠近手機的錶帶',
      '注意牆另一側的暖氣片、電視壁掛架和喇叭磁鐵',
      '用鉛筆標記前，至少重複確認兩次',
    ],
    faqs: [
      {
        q: '為什麼我一暫停或切換分頁，警示就停了？',
        a: '這是刻意設計的：StudFinder 在暫停或進入背景時會凍結畫面並取消震動和聲音警示，恢復時必須取得新的資料才會繼續。',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: '水平儀 • 對齊測量',
    shortTitle: '雙軸氣泡水平儀使用指南',
    title: '使用雙軸氣泡水平儀安裝層板、掛畫與家具',
    excerpt: '用 Core Motion 重力向量同時讀 X、Y 兩個軸的傾斜角度，快速抓平懸浮層板、相框和家具。',
    steps: [
      {
        title: '把 iPhone 平放，或用直邊靠著量',
        body: '要量雙軸水平時把手機平放在層板上；量相框時，則用手機筆直的側邊靠住相框邊條。',
      },
      {
        title: '同時看 X/Y 度數和中央氣泡',
        body: '當兩個軸都落在水平容許範圍內，氣泡會置中並亮起鼠尾草綠色提示。',
      },
      {
        title: '層板太短或不平時墊一支直尺',
        body: '如果層板比手機短或表面不平，先把一支硬直尺橫跨支架放好，再把 iPhone 放在直尺上量。',
      },
    ],
    checklist: [
      '平放前先擦掉手機背面的灰塵和碎屑',
      '檢查鏡頭凸起是否讓手機傾斜（可用參考校準修正）',
      '長層板的兩端都要各量一次確認水平',
    ],
    faqs: [
      {
        q: '為什麼我把手機直立拿著，水平儀就顯示錯誤？',
        a: '雙軸氣泡水平儀是為平放或接近平放的姿勢設計的。裝置姿勢不適合時，StudFinder 會提出警告，不會秀出假的零度讀數。',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: '水平儀 • 誤差校準',
    shortTitle: '校準水平儀與鏡頭凸起誤差',
    title: '如何校準 iPhone 水平儀並抵銷鏡頭凸起誤差',
    excerpt: '在 StudFinder 裡設定自訂參考平面，讓 iPhone 鏡頭凸起不再影響你量層板和桌面時的水平判斷。',
    steps: [
      {
        title: '把 iPhone 放在已知水平的平面上',
        body: '找一把可信的傳統水平儀，或一面確認平整的檯面。照平常使用方式，讓手機連同鏡頭凸起一起貼在平面上。',
      },
      {
        title: '點選校準參考平面',
        body: 'StudFinder 會把相對旋轉矩陣／四元數記錄為你的零點參考，補償鏡頭模組造成的微小傾角。',
      },
      {
        title: '換手機殼或換量測平面時恢復預設',
        body: '如果你裝了厚保護殼、已經把鏡頭凸起墊平了，就點重置，回到原廠重力參考。',
      },
    ],
    checklist: [
      '校準時用的手機殼狀態，要和之後量測時一致',
      '換手機殼後要重新檢查校準',
      '隨時可以點重置，回到原廠零點',
    ],
    faqs: [
      {
        q: '關掉 App 後校準還會保留嗎？',
        a: '會，你的參考校準只存在這台裝置本機，直到你主動重置為止。',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: '螢幕尺 • 實體校準',
    shortTitle: '螢幕尺校準（公分與 1/8 英吋）',
    title: '如何用實體尺校準 iPhone 螢幕尺（0–100 cm）',
    excerpt: '用可捲動的雙邊螢幕尺量螺絲、鑽頭和五金零件，再用實體尺校準，量出來的尺寸才準。',
    steps: [
      {
        title: '在公分和英吋之間無縫切換',
        body: 'StudFinder 採用精確的 1 in = 25.4 mm 換算，切換單位時會保留你捲動到的實體位置，不會跑掉。',
      },
      {
        title: '用實體尺或信用卡驗證',
        body: '打開校準，把真正的公制／英吋尺，或標準 85.6 mm 的卡片放在螢幕上，調整比例滑桿直到刻度完全對齊。',
      },
      {
        title: '捲動到最長 100 cm 量長一點的零件',
        body: '上下拖曳螢幕尺，最長可量到 100 cm。移動長物件重新對齊時要特別小心，位移會累積誤差。',
      },
    ],
    checklist: [
      '使用顯示縮放模式時，要重新校準再量',
      '遇到新機型或不支援的螢幕尺寸，請用實體尺校準',
      '螺絲或鑽頭的邊緣要直接對齊 0 刻度',
    ],
    faqs: [
      {
        q: '為什麼不直接用 UIScreen.scale 就好？',
        a: 'iOS 的點對公釐密度會因 iPhone 機型和顯示縮放設定而不同。StudFinder 採用驗證過的裝置規格，再加上手動校準。',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: '角度測量 • 相機與相簿',
    shortTitle: '相機取景與照片三點測角',
    title: '在相機取景或相簿照片中測量平面夾角（0–180°）',
    excerpt: '在即時相機畫面、定格畫面或相簿照片上疊加多組三點角度，座標對應安全處理 EXIF，不怕方向跑掉。',
    steps: [
      {
        title: '相機要正對目標平面',
        body: '透視變形會扭曲 2D 角度。定格畫面前，請站在層板、樓梯扶手或管線接頭的正前方。',
      },
      {
        title: '拖曳頂點 B 和端點 A、C',
        body: '把中央頂點 B 放在轉角處，讓 A、C 兩條邊分別沿著兩側邊線對齊。要比較多個接頭時，可以再新增角度群組。',
      },
      {
        title: '不用開完整相簿權限也能匯入照片',
        body: '就算相機權限關閉，你也能透過系統 PhotosUI 選圖器挑照片，StudFinder 會自動處理 EXIF 方向。',
      },
    ],
    checklist: [
      '相機盡量與量測平面保持平行，減少透視誤差',
      '微調頂點前，先把即時畫面定格',
      '記住這是 2D 影像平面量測，不是 3D LiDAR 測量',
    ],
    faqs: [
      {
        q: '我拒絕了相機權限，還能測量角度嗎？',
        a: '可以。你仍然能用注重隱私的系統選圖器，從相簿裡挑一張照片來量。',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: '浮水印相機 • 施工留檔',
    shortTitle: '用施工浮水印相機拍照留檔',
    title: '用施工浮水印相機記錄牆面標記、時間與專案備註',
    excerpt: '把日期、時間和自訂專案備註直接壓在高解析度檢查照片上，只存在你的 iPhone 裡，不上傳。',
    steps: [
      {
        title: '拍照前先寫好專案或牆面備註',
        body: '先打一句像「客廳西牆 – 龍骨間距 40 cm」這樣的備註，讓脈絡直接燒進照片裡。',
      },
      {
        title: '拍下後看全解析度預覽',
        body: 'StudFinder 透過 AVFoundation 以照片原始解析度拍攝（不是螢幕截圖），並在按下快門那一刻凍結時間戳記。',
      },
      {
        title: '存到相簿，或馬上重拍',
        body: '第一次儲存若需要相簿權限，你的預覽會完整保留，不會因為授權流程而弄丟這張照片。',
      },
    ],
    checklist: [
      '畫面裡放一小段膠帶或一把尺，方便之後比對比例',
      '按快門前先把牆面／房間備註寫清楚',
      '存到相簿前，先檢查一次預覽畫面',
    ],
    faqs: [
      {
        q: 'StudFinder 會在雲端保存我的照片圖庫嗎？',
        a: '不會。照片都在裝置上處理，只有你點儲存時，才會存進 iPhone 的相簿。',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: '浮水印相機 • 隱私控制',
    shortTitle: '可選位置浮水印與本機隱私',
    title: '可選位置浮水印如何運作：預設關閉與隱私保護說明',
    excerpt: '位置浮水印為什麼預設關閉？Apple 反向地理編碼怎麼運作？分享照片前，又該怎麼控管上面出現的資訊？',
    steps: [
      {
        title: '只有需要工地地址時才開啟位置',
        body: '位置功能預設完全關閉。只有想在工地照片上壓地址時，才到浮水印相機裡把它打開。',
      },
      {
        title: '了解地址查詢的運作方式',
        body: '開啟後，iOS 會取得你目前的座標，再透過 Apple 的反向地理編碼服務轉成可讀的地址。',
      },
      {
        title: '公開分享前再檢查一次',
        body: '存下來的照片會帶著你選擇的可見文字浮水印。把照片貼上網前，先檢查一次地址戳記。',
      },
    ],
    checklist: [
      '居家 DIY 專案就讓位置保持關閉',
      '分享前檢查存好的照片有沒有地址戳記',
      '隨時可在 iOS 設定 → StudFinder 管理權限',
    ],
    faqs: [
      {
        q: '我拒絕位置權限，還能拍浮水印照片嗎？',
        a: '可以。拒絕或關閉位置只會省略地址那一行，時間戳記和自訂備註照常運作。',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: '安全與對比 • 原理',
    shortTitle: '手機磁力計 vs 專業牆體探測儀',
    title: 'iPhone 磁力計與專業電容式牆體探測儀對比',
    excerpt: '老實比較：iPhone 內建磁力計能做到什麼，和專用電子牆體掃描儀比起來，差別到底在哪裡。',
    steps: [
      {
        title: '先搞懂兩種技術的原理',
        body: '專用電容式龍骨探測儀感應的是牆體介電密度的變化（木頭 vs. 空氣）。iPhone 磁力計感應的，則是鋼螺絲、鐵釘和金屬龍骨造成的磁通量變化。',
      },
      {
        title: 'StudFinder 最好用的場景',
        body: '因為它就一直在你口袋裡，還附帶氣泡水平儀、校準過的螢幕尺、角度工具和浮水印相機，StudFinder 很適合快速掛層板、檢查扣件和現場留檔。',
      },
      {
        title: '什麼時候該拿專業掃描儀',
        body: '重型錨固、切開看不見內部的牆，或在廚房、浴室和配電盤附近鑽孔前，請用能檢查帶電交流電線和非金屬管路的多感測器專業掃描儀。',
      },
    ],
    checklist: [
      '用 StudFinder 快速找出石膏板螺絲和鋼製骨架',
      '電線和水管安全，不要只靠任何一款手機 App',
      '搭配目視檢查插座、踢腳板和水管配件一起判斷',
    ],
    faqs: [
      {
        q: '付費升級能讓 iPhone 測到木頭或深度嗎？',
        a: '不行。硬體物理限制不是軟體能改變的。StudFinder Plus 是移除廣告、解鎖無限使用次數和浮水印樣式，從不宣稱能感應木頭或測深這類魔法。',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: '安全規範 • 鑽孔前必看',
    shortTitle: '鑽孔前安全檢查清單',
    title: '牆面鑽孔前安全檢查清單：電線、水管與承重牆',
    excerpt: '往石膏板、灰泥牆或磚牆鑽孔前必備的安全習慣——哪些是手機查得到的，哪些一定要靠專業工具。',
    steps: [
      {
        title: '先標出附近的插座、開關和水管位置',
        body: '電線和水管常沿著插座、開關、水槽和暖氣片垂直或水平走線。鑽孔時要避開和它們同一直線的位置。',
      },
      {
        title: '確認龍骨間距是否一致',
        body: '標準骨架的龍骨中心距通常是 16 in（40.6 cm）或 24 in（61 cm）。能在固定間距上確認多條螺絲線，可信度會高很多。',
      },
      {
        title: '先鑽導引孔，並戴好防護裝備',
        body: '只要有任何疑慮，就用專用的交流電／管路掃描儀，戴上護目鏡，再用淺的導引孔小心試探。',
      },
    ],
    checklist: [
      '檢查牆面兩側的插座、配電盤和水管',
      '至少用兩到三個點確認垂直扣件的對齊',
      '關鍵牆面或看不見內部的牆，要用專用的交流電／管路探測設備',
    ],
    faqs: [
      {
        q: 'StudFinder 為什麼要放這段免責說明？',
        a: '因為安全比行銷重要。老實說明智慧型手機磁力計能感應什麼、不能感應什麼，才能避免昂貴又危險的鑽孔失誤。',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: '金屬探測 • 電視壁掛',
    shortTitle: '掛電視前找牆內龍骨',
    title: '沒有牆體探測儀，怎麼找龍骨掛電視',
    excerpt: '家裡沒有牆體探測儀時，用 iPhone 磁力計追蹤石膏板螺絲列、核對龍骨間距，再把電視支架的螺栓孔標在實心龍骨上。',
    steps: [
      {
        title: '先框出支架位置，記下插座',
        body: '用紙膠帶貼出電視支架底板的輪廓，並標出這面牆上的插座和開關。電線常從插座垂直上下走，支架螺栓要避開這些垂直線；同時看看牆另一面有沒有水管衛浴設備。',
      },
      {
        title: '先歸零，再在兩個高度橫掃',
        body: '取下 MagSafe 手機殼，把手機平貼在牆面安靜處停 1–2 秒完成基準歸零，然後在貼好的區域內慢速橫掃。再上下錯開約 30 cm 掃第二遍：真龍骨在兩遍裡出現的磁峰橫向位置應該一致。',
      },
      {
        title: '追蹤螺絲列，量龍骨間距',
        body: '在每個磁峰處垂直掃，確認是一列間距約 20–40 cm 的石膏板螺絲，再用紙膠帶標出這條線。量一下兩條已確認線之間的距離：很多住宅龍骨間距是 16 英吋（406 mm），也有 24 英吋的，量距對得上就是找到真龍骨的有力證據。',
      },
      {
        title: '螺栓孔落在龍骨線上，調平再鑽預孔',
        body: '選底板上正好落在已確認龍骨線上的孔位，用雙軸水平儀把底板調平，再按支架說明書鑽預孔。如果鑽頭沒有咬進木頭的感覺，停下來重新掃測，不要硬鎖螺栓。',
      },
    ],
    checklist: [
      '選螺栓孔之前，至少確認兩條龍骨線',
      '螺栓避開插座正上、正下方的垂直線',
      '磁峰標出的是螺絲位置，不保證是龍骨正中心',
      '說明書要求鎖進龍骨時，不要用石膏板膨脹塞替代',
    ],
    faqs: [
      {
        q: '掛電視能用 iPhone 代替牆體探測儀嗎？',
        a: '它能幫你找到暴露龍骨位置的螺絲列，多數情況下足夠規劃螺栓孔位。但它測不到木頭本身，也測不到帶電電線和水管；電視較重或牆體情況無法確認時，鑽孔前請再用專業探測儀確認，或請專業人員處理。',
      },
      {
        q: '電視位置後面只找到一條龍骨怎麼辦？',
        a: '把電視橫向挪一挪，讓底板跨住兩條龍骨；或者換一塊為單龍骨、偏心安裝設計的加寬底板。單龍骨加石膏板錨栓只適用於支架和錨栓廠家明確標示能承重你的電視重量的情況。',
      },
      {
        q: '訊號是連續的一條，而不是一個個峰值，代表什麼？',
        a: '沿垂直線連續不斷的磁訊號，通常是輕鋼龍骨，而不是木龍骨上的螺絲。輕鋼龍骨要用適用於金屬龍骨的緊固件和錨栓，普通木用拉力螺栓不合適。',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: '浮水印相機 • 租屋驗屋',
    shortTitle: '租屋入住驗屋拍照',
    title: '租屋入住驗屋拍照：每個房間都帶時間戳留檔',
    excerpt: '家具搬進來之前，先把原有破損拍下來。每張照片帶時間戳和房間備註，退租談押金時好說話得多。',
    steps: [
      { title: '趁房間還空著，每面牆先拍一張全景', body: '家具進場前，站在每個角落把每面牆、地板、窗戶和附的家電都拍一遍。全景能證明整體狀況，只拍特寫，幾個月後根本分不清是哪間房的破損。' },
      { title: '發現的每一處痕跡都湊近拍', body: '裂縫、污漬、釘孔、磁磚缺口、地板刮痕都拍特寫，備註裡寫清房間和牆面，例如「客廳靠窗牆，窗框旁裂縫」。備註直接印在照片上，比事後猜檔名靠譜。' },
      { title: '時間戳打開，定位自己決定', body: '時間戳浮水印會把拍攝時間直接記在圖片上。位置地址浮水印是可選的、預設關閉：只有你不介意把地址傳給房東或仲介時才打開。' },
      { title: '當天就傳出去，原圖自己留好', body: '入住當天就把照片用郵件或訊息傳給房東或仲介，這樣手機之外也有一份帶日期的紀錄。未編輯的原圖留在相簿裡並備份，不要給要留檔的照片加濾鏡或裁切。' },
    ],
    checklist: ['家具進場前，每面牆都拍全景', '每處裂縫、污漬、釘孔都拍特寫加房間備註', '時間戳打開；定位只在想顯示地址時才開', '當天把整套照片傳給房東或仲介'],
    faqs: [
      { q: '帶時間戳的照片能保證押金全退嗎？', a: '任何照片都保證不了。入住時帶時間戳的照片只是讓你更容易證明哪些破損原本就有、是什麼時候記錄的；押金怎麼退，還是看合約和當地規定。' },
      { q: '租屋驗屋要打開位置浮水印嗎？', a: '可選，預設關閉。它能把照片和房源地址對應起來，但也會把地址印在你分享的每張圖上，所以很多人不開，只靠時間戳加房間備註。' },
      { q: '入住幾天後才發現破損怎麼辦？', a: '一發現就拍，打開時間戳，備註寫清位置，當天書面通知房東或仲介，讓紀錄時間盡量貼近入住日。' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: '金屬探測 • 舊木找釘',
    shortTitle: '舊木裡找隱藏釘子',
    title: '舊木板砂磨鋸切前，用 iPhone 找隱藏釘子',
    excerpt: '棧板木、老木板加工前先用 iPhone 磁力計掃一遍，標出每顆釘子，也說清哪些金屬它測不到。',
    steps: [
      { title: '先刷乾淨，眼睛看一遍', body: '刷掉浮土，正反面和側邊都看：釘頭、鏽斑、填過的孔。表面看得到的靠眼睛，磁力計負責埋在裡面、斷掉或被油漆蓋住的。' },
      { title: '摘磁吸殼，在木板外歸零', body: '取下 MagSafe 手機殼和磁吸支架，把手機平舉在遠離木板和工具的地方停 1–2 秒，讓 StudFinder 先鎖一個乾淨的基線。' },
      { title: '正反面慢速網格掃', body: '手機平貼板面，一道壓一道慢慢掃，翻面再來一遍。埋著的釘子會讓 ΔµT 出現局部峰值，用粉筆或紙膠帶標出來，並記下哪面讀數更強——通常那面離金屬更近。' },
      { title: '拔掉或沖沉，再複掃', body: '標出的釘子逐個拔掉或沖到表面以下，然後整塊板再掃一遍。複掃能抓到第一遍被掩蓋的斷釘尖，複掃乾淨了再上砂磨機或鋸。' },
    ],
    checklist: ['先目檢：釘頭、鏽斑、填孔、側邊', '摘磁吸殼，遠離木板和工具歸零', '正反面慢速網格掃，峰值全標出', '拔釘或沖沉後複掃，再加工'],
    faqs: [
      { q: '哪些金屬 iPhone 磁力計測不到？', a: '它只感應鐵磁性金屬——鐵釘和大多數鋼製螺絲。鋁、銅、黃銅緊固件不會擾動磁場，有些不鏽鋼螺絲反應也很弱，所以掃著安靜不等於板裡沒金屬。' },
      { q: '斷在裡面的釘尖能測多深？', a: '沒有固定深度，訊號隨距離衰減很快，所以正反面都要掃。靠近背面的釘尖從正面可能幾乎沒反應，翻過來就很明顯。' },
      { q: '掃著乾淨，可以不目檢嗎？', a: '不可以。掃描只是第二層保險，不是保證。砂磨鋸切照樣戴護目鏡，刀片或砂帶碰到異物立刻停。' },
    ],
  },
};

const JA_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: '金属探知 • 壁スキャン',
    shortTitle: 'iPhoneで下地・金属を探す',
    title: 'iPhoneの磁気センサーで壁内のネジ・金属スタッドを探す方法',
    excerpt: 'Core Motionの磁場データを読み、石膏ボードのビスや釘、軽量鉄骨の下地を誤検知なく探す実践手順を紹介します。',
    steps: [
      {
        title: 'MagSafeケースと磁気アクセサリを外す',
        body: 'MagSafeリングやマグネット式ウォレット、金属プレートはiPhoneの磁気センサーのすぐそばにあり、測定値を大きく歪ませます。探知を始める前に、磁気系のケースはすべて取り外してください。',
      },
      {
        title: '何もない壁面に当てて1〜2秒静止する',
        body: '下地のなさそうな場所でiPhoneを石膏ボードに平行に当て、StudFinderが中央値ベースラインとロバストなノイズフロアを算出するまで1〜2秒待ちます。',
      },
      {
        title: 'ゆっくりスキャンしてΔµTと強度バーを見る',
        body: '一定の速さで水平に滑らせます。ΔµTがヒステリシスのしきい値を超えたらマスキングテープで軽く印を付け、縦方向にもスキャンしてビスが下地（間柱）に沿って並んでいるか確認します。',
      },
    ],
    checklist: [
      'MagSafeケース、スマホリング、磁気マウントを外す',
      '1〜2秒の安定化が終わるまで待つ',
      'すべてのピークを逆方向と縦方向の再スキャンで確認する',
      '磁気のピークは木材そのものではなく、金属ビス・釘を示すことを忘れない',
    ],
    faqs: [
      {
        q: 'なぜ縦のライン上に点々とピークが現れるのですか？',
        a: '木下地の石膏ボードでは、磁気センサーは間柱に打たれた鉄製の石膏ボードビスに反応しています。ビスは縦方向に20–40 cm間隔で並びます。',
      },
      {
        q: '磁気のピークが出れば、そのまま穴あけしても安全ですか？',
        a: 'いいえ。電気配管や配管、構造用鋼材の可能性がある場合は、必ず専用の下地センサーで確認してください。',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: '金属探知 • 信号処理',
    shortTitle: 'ベースライン較正とノイズ除去',
    title: '磁場ベースライン較正とノイズフィルタリングの仕組み',
    excerpt: 'iOSのシステム較正と現場ベースラインを分ける理由と、スキャン中に「Re-Zero」を押すべきタイミングを解説します。',
    steps: [
      {
        title: '地磁気とΔµTの違いを理解する',
        body: '地球の背景磁場は場所によって通常25–65 µTです。StudFinderはその背景をbaselineMとして固定し、符号付きΔµT = フィルタ後の値 − baselineM を追跡します。',
      },
      {
        title: 'ベースライン取得中は向きを固定する',
        body: 'iPhoneを回転させると、端末バイアスと周囲の磁場の関係が変わります。安定化の間は、壁に当てた平らな向きのまま保持してください。',
      },
      {
        title: '壁や部屋を変えたらRe-Zeroする',
        body: 'ラジエーターやスチール製のドア枠、大型家電は周囲の磁場を変えます。壁を変えたときやドリフトが続くときは「Re-Zero」をタップしてください。',
      },
    ],
    checklist: [
      '大型家電やスチールのコーナービードから離れて安定化する',
      'スキャン中にiPhoneを回転させない',
      '隠れたビスの真上でベースラインがロックされたら「Re-Zero」をタップする',
    ],
    faqs: [
      {
        q: 'iOSからコンパスの較正を求められたらどうすればいいですか？',
        a: 'システム較正はiOSのCore Motionが管理します。センサーの精度が低い、または干渉が報告された場合は、金属製の家具から離れてiPhoneを8の字にゆっくり動かしてください。',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: '金属探知 • 壁の種類',
    shortTitle: '木下地のネジと軽量鉄骨の違い',
    title: '石膏ボードのネジ・釘・軽量鉄骨（LGS）の磁気反応の違い',
    excerpt: '木下地のビスと軽量鉄骨（LGS）の連続した反応を見分ける方法と、レンガ・コンクリート壁で反応が変わる理由を解説します。',
    steps: [
      {
        title: '木下地では点状のピークの連なりを探す',
        body: '木下地の石膏ボードは約30 cm間隔でビス留めされています。縦方向にスキャンすると、周期的なスパイクと静かな区間が交互に現れます。',
      },
      {
        title: '軽量鉄骨では連続した反応になる',
        body: '商業施設や新しい間仕切りで使われる亜鉛メッキ鋼製のCチャンネルは、下地のライン全体にわたって持続的な磁気異常を示します。',
      },
      {
        title: '左官・タイル・厚い化粧板の影響を考慮する',
        body: '磁場は距離が離れると急激に弱まります。厚い左官仕上げ、ラス、タイルの裏では、標準的な12 mmの石膏ボードよりビスの信号が弱くなります。',
      },
    ],
    checklist: [
      '縦方向に40–60 cmなぞり、1本の釘と下地ラインを見分ける',
      'タイルや厚い木製化粧板の裏では信号が弱くなる前提で探す',
      '連続した信号を軽量鉄骨と決めつけず、近くのコンセント位置も確認する',
    ],
    faqs: [
      {
        q: 'アルミや銅など非鉄金属は検知できますか？',
        a: 'いいえ。アルミ、銅、木材、PVCは強磁性ではないため、強い静磁場の異常は生じません。',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: '金属探知 • 誤検知対策',
    shortTitle: 'MagSafeケース等の誤検知対策',
    title: '誤検知を防ぐ：MagSafeケース・スピーカー・コーナービードの注意点',
    excerpt: '住宅内の磁気干渉の主な原因と、StudFinderの一時停止・クールダウン・再スキャンの流れで誤検知を除外する方法を紹介します。',
    steps: [
      {
        title: 'まず磁気系のスマホ用品を外す',
        body: 'ケース内の薄い磁気リングだけでも数百µTのオフセットを生むことがあります。スキャン前に取り外してください。',
      },
      {
        title: 'コーナービードとコンセントボックスを避ける',
        body: '石膏ボードの角には亜鉛メッキ鋼製のビードが入っていることが多く、電気ボックスは金属ブラケットで固定されています。ベースライン設定時は15–20 cm離れてください。',
      },
      {
        title: '一時停止と逆方向スキャンで検証する',
        body: 'アラートが鳴ったら一時停止するか1往復を終え、反対側から戻るようにスキャンします。本物のビスは同じテープの位置で再現します。',
      },
    ],
    checklist: [
      '磁気ケース、リング、腕時計バンドをiPhoneから離す',
      '壁の裏側のラジエーター、テレビマウント、スピーカーの磁石にも注意する',
      '鉛筆で印を付ける前に、再現性を2回確認する',
    ],
    faqs: [
      {
        q: '一時停止やタブ切り替えでアラームが止まるのはなぜですか？',
        a: '仕様です。StudFinderは一時停止やバックグラウンド移行時に表示を凍結し、触覚・音声アラートをキャンセルします。再開時は新しいデータが必要です。',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: '水準器 • 位置合わせ',
    shortTitle: '2軸水準器で棚や額縁を水平に',
    title: '2軸気泡水準器を使った棚・額縁・家電の水平出しガイド',
    excerpt: 'Core Motionの重力ベクトルからX軸・Y軸の傾きを同時に読み、浮き棚や額縁、家具を水平に設置する方法を紹介します。',
    steps: [
      {
        title: 'iPhoneを平置きするか、まっすぐな側面を当てる',
        body: '棚板の上では平置きして2軸で水平を出し、額縁のレールには側面のまっすぐな縁を当てます。',
      },
      {
        title: 'X/Yの角度と中央の気泡を両方見る',
        body: '両軸が水平の許容範囲に入ると、気泡が中央に寄ってセージグリーンにハイライトされます。',
      },
      {
        title: '短い棚では直定規を併用する',
        body: '棚が反っていたりiPhoneより短い場合は、ブラケット間に硬い直定規を渡し、その上にiPhoneを置いて測ります。',
      },
    ],
    checklist: [
      '平置きする前にiPhone背面のほこりやゴミを拭く',
      'カメラの出っ張りで傾いていないか確認する（基準面較正を使う）',
      '長い棚では両端で水平を確認する',
    ],
    faqs: [
      {
        q: 'iPhoneを立てて持つとエラーになるのはなぜですか？',
        a: '2軸気泡水準器は平ら、またはほぼ平らな面の向きで使う設計です。姿勢が適さない場合、StudFinderは偽のゼロ表示をせず警告を出します。',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: '水準器 • 較正',
    shortTitle: 'カメラ出っ張りの水準器較正',
    title: 'iPhone水準器の較正とカメラ突起による傾きの補正方法',
    excerpt: 'StudFinderで基準面を設定し、iPhoneのカメラの出っ張りが棚やテーブルの測定を狂わせないようにする方法を解説します。',
    steps: [
      {
        title: '水平が確認できた面にiPhoneを置く',
        body: '信頼できる水準器や、水平を確認済みの平らなカウンターを使います。普段どおりカメラの出っ張りが面に触れる状態で置いてください。',
      },
      {
        title: '「基準面を較正」をタップする',
        body: 'StudFinderは相対回転行列（クォータニオン）をゼロ基準として記録し、カメラハウジングによるわずかな傾きを補正します。',
      },
      {
        title: 'ケースや面を変えたら初期値に戻す',
        body: 'カメラの出っ張りを平らにする厚い保護ケースを付けた場合は「リセット」をタップし、工場出荷時の重力基準に戻します。',
      },
    ],
    checklist: [
      '実際に測るときと同じケース状態（またはケースなし）で較正する',
      'ケースを変えたら較正を再確認する',
      '「リセット」でいつでも工場出荷時のゼロに戻せる',
    ],
    faqs: [
      {
        q: 'アプリを閉じても較正は保持されますか？',
        a: 'はい。基準面の較正はリセットするまで端末内に保存されます。',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: '定規 • 実寸スケール',
    shortTitle: '画面定規の物理スケール較正',
    title: '画面定規（0–100 cm / 1/8インチ）を実物定規で較正する方法',
    excerpt: 'スクロールできる両面定規と実物定規による較正で、ビスやドリルビット、金物を正確に測る方法を紹介します。',
    steps: [
      {
        title: 'cmとインチをシームレスに切り替える',
        body: 'StudFinderは1 in = 25.4 mmの正確な換算を使い、単位を切り替えてもスクロールした物理位置がずれないよう維持します。',
      },
      {
        title: '実物定規やカードで検証する',
        body: '較正画面を開き、実物のメートル／インチ定規、または標準85.6 mmのカードを画面に当て、目盛りが合うまでスケールスライダーを調整します。',
      },
      {
        title: '最長100 cmまでスクロールして測る',
        body: '定規を縦にドラッグすれば最長100 cmまで測れます。長い物を測る途中で置き直すと累積誤差が増えるため、位置合わせは慎重に行ってください。',
      },
    ],
    checklist: [
      '画面拡大モードを使う場合は、再較正なしで使わない',
      '新しい画面サイズや未対応の画面サイズでは実物定規で較正する',
      'ビスやドリルビットの端を0の目盛りに正確に合わせる',
    ],
    faqs: [
      {
        q: 'UIScreen.scaleだけではだめなのですか？',
        a: 'iOSのポイントとミリの密度はiPhoneのモデルや画面拡大設定で異なります。StudFinderは検証済みの端末仕様と手動較正を組み合わせています。',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: '角度ツール • カメラと写真',
    shortTitle: 'カメラ・写真で3点角度測定',
    title: 'カメラ映像や保存写真で平面角度（0–180°）を測定する方法',
    excerpt: 'ライブカメラ、静止画、フォトライブラリの写真に3点角度を複数重ねて測る方法を紹介。EXIFに配慮した座標マッピングに対応します。',
    steps: [
      {
        title: 'カメラを対象の面に正対させる',
        body: '遠近の歪みは2D角度を狂わせます。棚、階段の手すり、配管の継手の真正面に立ってからフレームを固定してください。',
      },
      {
        title: '頂点Bと端点A・Cをドラッグする',
        body: '中央の頂点Bを角に置き、脚AとCを2つの辺に沿わせます。複数の継手を比べるときは角度グループを追加します。',
      },
      {
        title: '全ライブラリアクセスなしで写真を取り込む',
        body: 'カメラ許可がオフでも、システムのPhotosUIピッカーで写真を選べます。EXIFの向きはStudFinderが自動処理します。',
      },
    ],
    checklist: [
      '透視誤差を減らすため、カメラを測定面と平行に保つ',
      '頂点の微調整の前にライブ映像を静止させる',
      'これは2D画像平面の測定であり、3DのLiDAR測量ではないことを理解する',
    ],
    faqs: [
      {
        q: 'カメラへのアクセスを拒否しても角度は測れますか？',
        a: 'はい。プライバシーに配慮したシステムピッカーで、フォトライブラリから写真を選べます。',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: '透かしカメラ • 現場記録',
    shortTitle: '透かしカメラで施工記録を保存',
    title: '日時・メモ入り透かしカメラで壁面マーキングを記録する',
    excerpt: '日付・時刻・プロジェクトメモを高解像度の点検写真に直接焼き込み、iPhone内にだけ保存する方法を紹介します。',
    steps: [
      {
        title: '撮影前にプロジェクトや壁のメモを入れる',
        body: '「リビング西壁 – 下地間隔40 cm」のような短いメモを入力しておくと、文脈が写真に焼き込まれます。',
      },
      {
        title: '撮影して原寸プレビューを確認する',
        body: 'StudFinderはAVFoundationで写真本来の解像度で撮影します（スクリーンショットではありません）。タイムスタンプはシャッターを切った瞬間で固定されます。',
      },
      {
        title: '写真に保存するか、その場で撮り直す',
        body: '初回保存時にフォトライブラリの許可が必要でも、プレビューは保持されるため、撮った写真を失うことはありません。',
      },
    ],
    checklist: [
      '視覚的なスケールとしてテープや定規を画面内に入れる',
      'シャッターを切る前に壁・部屋のメモを分かりやすく書く',
      '写真に保存する前にプレビューを確認する',
    ],
    faqs: [
      {
        q: 'StudFinderは写真のクラウドギャラリーを保持しますか？',
        a: 'いいえ。写真は端末内で処理され、「保存」をタップしたときだけiPhoneのフォトライブラリに保存されます。',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: '透かしカメラ • プライバシー',
    shortTitle: '位置情報透かしとプライバシー',
    title: '位置情報透かし（デフォルトOFF）とオンデバイス処理の仕組み',
    excerpt: '位置情報の透かしがデフォルトでオフの理由、Appleの逆ジオコーディングの仕組み、共有写真に何が写るかの管理方法を解説します。',
    steps: [
      {
        title: '現場住所が必要なときだけ位置情報をオンにする',
        body: 'デフォルトでは位置情報は完全にオフです。現場写真に住所を入れたいときだけ、透かしカメラでオンにしてください。',
      },
      {
        title: '住所検索の仕組みを理解する',
        body: '有効にすると、iOSが現在の座標を取得し、Appleの逆ジオコーディングサービスで読みやすい住所に変換します。',
      },
      {
        title: '公開前に必ず再確認する',
        body: '保存した写真には、選んだ透かしの文字がそのまま入ります。オンラインに投稿する前に、住所の透かしを確認してください。',
      },
    ],
    checklist: [
      '自宅のDIYでは位置情報はオフのままにする',
      '共有前に保存済み写真の住所の透かしを確認する',
      '許可はいつでもiOS設定 → StudFinderで管理できる',
    ],
    faqs: [
      {
        q: '位置情報の許可を拒否しても透かし写真は撮れますか？',
        a: 'はい。位置情報を拒否・オフにしても住所の行が省かれるだけで、タイムスタンプとカスタムメモは通常どおり使えます。',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: '安全 • 比較',
    shortTitle: 'iPhone vs 専用下地センサー',
    title: 'iPhone磁気センサーと専用静電容量式下地センサーの比較',
    excerpt: 'iPhone内蔵の磁気センサーでできることと、専用の電子式下地センサーとの違いを正直に比較します。',
    steps: [
      {
        title: 'それぞれの仕組みを知る',
        body: '専用の静電容量式下地センサーは、壁の誘電率（木材と空気）の密度変化を検知します。iPhoneの磁気センサーは、鉄製ビスや釘、軽量鉄骨による磁束の変化を検知します。',
      },
      {
        title: 'StudFinderが得意な場面',
        body: '水準器、較正済み定規、角度ツール、透かしカメラと一緒にいつもポケットに入っているため、ちょっとした棚付けやビスの確認、現場記録に最適です。',
      },
      {
        title: '専用のプロ用スキャナーを使うべき場面',
        body: '重量アンカーの施工、壁の中が見えない切断、キッチン・浴室・分電盤付近の穴あけ前は、活線ACや非金属配管も確認できる専用のマルチセンサースキャナーを使ってください。',
      },
    ],
    checklist: [
      '石膏ボードのビスと鉄骨下地を素早く探すのにStudFinderを使う',
      '電気・配管の安全確認をスマホアプリだけに頼らない',
      'コンセント、巾木、配管器具の目視確認と組み合わせる',
    ],
    faqs: [
      {
        q: '有料アップグレードで木材や深さまで検知できますか？',
        a: 'いいえ。ハードウェアの物理特性はソフトウェアでは変えられません。StudFinder Plusは広告の削除、無制限セッション、透かしスタイルの解放が目的で、木材検知や深さ測定をうたうことは決してありません。',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: '安全 • 穴あけ前',
    shortTitle: '穴あけ前の安全チェックリスト',
    title: '壁への穴あけ前チェックリスト：配線・配管・耐力壁の確認',
    excerpt: '石膏ボード、左官壁、コンクリート壁に穴を開ける前の基本的な安全習慣。スマホで確認できることと、プロ用工具が必要なことを整理します。',
    steps: [
      {
        title: '近くのコンセント・スイッチ・配管の位置を把握する',
        body: '電線や水道管は、コンセント、スイッチ、シンク、ラジエーターから縦・横方向に走ることが多いです。そのライン上への穴あけは避けてください。',
      },
      {
        title: '下地間隔の一貫性を確認する',
        body: '標準的な木造枠組では、下地は芯々16 in（40.6 cm）または24 in（61 cm）間隔です。等間隔で複数のビスのラインが確認できれば信頼度が上がります。',
      },
      {
        title: '下穴と保護具を使う',
        body: '少しでも不安がある場合は、専用のAC／配管スキャナーを使い、保護メガネを着けて、浅い下穴で慎重に試してください。',
      },
    ],
    checklist: [
      '壁の両面でコンセント、分電盤、配管を確認する',
      '縦方向のビスの並びを少なくとも2〜3点で確認する',
      '重要な壁や中が見えない壁では専用のAC／配管検知機器を使う',
    ],
    faqs: [
      {
        q: 'なぜStudFinderにはこの注意書きがあるのですか？',
        a: '安全は宣伝より大切だからです。スマホの磁気センサーで分かること・分からないことを正直に伝えることで、高くつく、あるいは危険な穴あけミスを防げます。',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: '金属探知 • テレビ壁掛け',
    shortTitle: 'テレビ壁掛け前に下地を探す',
    title: '下地センサーがなくてもテレビ壁掛けの下地を探す方法',
    excerpt: '下地センサーが手元にないときは、iPhoneの磁気センサーで石膏ボードのネジ列をたどり、下地の間隔を確認して、テレビ金具のボルト穴を下地の上に合わせましょう。',
    steps: [
      {
        title: 'まず金具の位置を囲み、コンセントを確認',
        body: 'テレビ金具の壁側プレートの輪郭をマスキングテープで囲み、その壁のコンセントやスイッチの位置をメモします。配線はコンセントから上下方向に走ることが多いため、ボルトはその垂直ラインを避け、壁の反対側に給排水設備がないかも確認してください。',
      },
      {
        title: '基準を取って、2つの高さで横にスキャン',
        body: 'MagSafeケースを外し、静かな壁面にiPhoneを平らに当てて1〜2秒止め、ベースラインを取ります。囲んだ範囲をゆっくり横にスキャンし、約30cm上下にずらしてもう一度。本物の下地なら、磁気ピークの横位置が2回とも一致します。',
      },
      {
        title: 'ネジ列をたどり、下地の間隔を測る',
        body: '各ピークで縦にスキャンし、20〜40cm間隔の石膏ボードネジの列であることを確認して、テープでラインを引いてください。確認できた2本のラインの間隔を測ると、多くの住宅では16インチ（406mm）、場合によって24インチで、一致すれば本物の下地を見つけた強い証拠になります。',
      },
      {
        title: 'ボルト穴を下地ラインに合わせ、水平を出して下穴',
        body: '確認済みの下地ラインに重なるプレートの穴を選び、2軸水準器で水平を出し、金具メーカーの指示通りに下穴を開けます。ドリルが木に食い込む感触がなければ、無理にボルトを締めず、スキャンをやり直してください。',
      },
    ],
    checklist: [
      'ボルト穴を決める前に、下地ラインを2本以上確認する',
      'コンセントの真上・真下の垂直ラインにボルトを打たない',
      '磁気ピークはネジの位置で、下地の中心とは限らない',
      '説明書が下地への固定を指定する場合は石膏ボードアンカーで代用しない',
    ],
    faqs: [
      {
        q: 'テレビ壁掛けでiPhoneは下地センサーの代わりになりますか？',
        a: '下地の位置を示すネジ列を見つける手助けになり、ボルト穴の計画には十分なことが多いです。ただし木材そのものや通電中の配線、水道管は検知できません。重いテレビや確認できない壁では、穴あけ前に専用センサーか専門業者で確認してください。',
      },
      {
        q: 'テレビの位置の後ろに下地が1本しか見つからない場合は？',
        a: 'テレビを横にずらしてプレートが2本の下地にまたがるようにするか、シングル下地・オフセンター設置用の幅広プレートを使ってください。下地1本＋石膏ボードアンカーは、金具とアンカーのメーカーがテレビの重量に対応すると明記している場合だけの選択肢です。',
      },
      {
        q: 'ピークが点ではなく連続した信号になるのはなぜですか？',
        a: '垂直ラインに沿って連続する磁気信号は、木下地のネジではなく軽量鉄骨（LGS）であることが多いです。軽量鉄骨には金属下地用のファスナーとアンカーが必要で、木用のラグボルトは適しません。',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: '透かしカメラ • 入居チェック',
    shortTitle: '賃貸の入居時チェック写真',
    title: '賃貸の入居チェック写真：全室にタイムスタンプを',
    excerpt: '家具を入れる前に、もともとの傷を撮っておく。各写真に日時と部屋のメモがあれば、退去時の敷金交渉がずっと楽になります。',
    steps: [
      { title: '空っぽのうちに、各壁を1枚ずつ全景で', body: '家具を入れる前に、部屋の隅から各壁・床・窓・備え付け家電を撮ります。全景が全体の状態を証明します。アップだけでは、数か月後にどの部屋の傷か分からなくなります。' },
      { title: '見つけた跡はすべて寄って撮る', body: 'ひび、汚れ、釘穴、タイルの欠け、床の傷をアップで撮り、メモに部屋と壁を書きます。例：「リビング窓側の壁、窓枠横のひび」。写真上のメモは、後でファイル名を推測するより確実です。' },
      { title: 'タイムスタンプはオン、位置情報は自分で判断', body: 'タイムスタンプ透かしは撮影日時を画像そのものに記録します。住所の位置透かしは任意で初期設定はオフです。大家や管理会社に住所入りの写真を送ってよい場合だけオンにしてください。' },
      { title: '当日に送って、原本を手元に残す', body: '入居当日に写真一式を大家や管理会社へメール等で送れば、スマホの外にも日付入りの記録が残ります。未編集の原本は写真ライブラリにバックアップ付きで保管し、フィルターやトリミングはしないでください。' },
    ],
    checklist: ['家具を入れる前に各壁の全景を撮る', 'ひび・汚れ・釘穴ごとにアップ＋部屋メモ', 'タイムスタンプはオン、位置は住所を出したい時だけ', '当日に一式を大家・管理会社へ送る'],
    faqs: [
      { q: 'タイムスタンプ写真で敷金は必ず戻りますか？', a: 'どんな写真でも保証はできません。入居時のタイムスタンプ写真は、もともとあった傷と記録日時を示しやすくするだけです。敷金は契約と地域のルールで決まります。' },
      { q: '賃貸チェックで位置透かしはオンにすべきですか？', a: '任意で、初期設定はオフです。物件住所と写真を結び付けられますが、共有する全画像に住所が印字されるため、多くの人はオフのまま日時と部屋メモで済ませます。' },
      { q: '入居数日後に傷を見つけたら？', a: '気づいたらすぐ、タイムスタンプをオンにして場所をメモして撮り、その日のうちに大家や管理会社へ書面で知らせてください。記録が入居日に近いほど有効です。' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: '金属探知 • 古材の釘探し',
    shortTitle: '古材の隠れ釘を探す',
    title: '古材を削る・切る前にiPhoneで隠れ釘を探す',
    excerpt: 'パレット材や古材は加工前にiPhoneの磁力計で走査し、釘をマーキング。検知できない金属も明記します。',
    steps: [
      { title: '汚れを落とし、まず目で確認', body: '土やほこりを払い、両面と木口の釘頭・錆・埋めた穴を確認します。表面に見えるものは目で、埋まった釘や折れた先、塗装の下は磁力計の担当です。' },
      { title: '磁気ケースを外し、板の外で基準を取る', body: 'MagSafeケースや磁気マウントを外し、板や工具から離れた場所でiPhoneを水平に1〜2秒静止させ、StudFinderにきれいな基準値を取らせます。' },
      { title: '両面をゆっくり格子状に走査', body: '板面に沿って重ねながらゆっくり滑らせ、裏返して繰り返します。埋まった釘はΔµTの局所的なピークとして現れます。チョークやテープで印を付け、反応が強い面を記録しましょう。その面が金属に近い側です。' },
      { title: '抜くか沈めて、再走査', body: '印を付けた釘を抜くか表面より下に沈め、板全体をもう一度走査します。再走査で最初の走査に隠れていた折れ先が見つかります。きれいになってからサンダーや鋸を使いましょう。' },
    ],
    checklist: ['目視確認：釘頭・錆・埋め穴・木口', '磁気ケースを外し、板と工具から離れて基準取り', '両面をゆっくり格子走査し、ピークを全て印付け', '抜去・沈め込み後に再走査してから加工'],
    faqs: [
      { q: 'iPhoneの磁力計で見つけられない金属は？', a: '反応するのは強磁性金属、つまり鉄釘や大半の鋼製ねじです。アルミ・銅・真鍮の金具は磁場を乱さず、一部のステンレスねじも反応が弱いため、静かな走査結果は金属ゼロの証明にはなりません。' },
      { q: '折れた釘先はどれくらいの深さまで分かりますか？', a: '固定の深さはありません。信号は距離で急速に弱まるため両面の走査が重要です。裏面近くの釘先は表からほぼ反応せず、裏返すと明確に出ることがあります。' },
      { q: '走査がきれいなら目視確認は省略できますか？', a: 'できません。走査は第二の確認層であり保証ではありません。研磨・切断時は保護眼鏡を着け、刃やベルトが異物に当たったらすぐ止めてください。' },
    ],
  },
};

const KO_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: '금속 탐지 • 벽 스캔',
    shortTitle: 'iPhone으로 벽 스터드 찾기',
    title: 'iPhone 지자기 센서로 벽 속 나사와 금속 스터드 찾는 법',
    excerpt: 'Core Motion 지자기 센서로 석고보드 나사, 못, 금속 스터드를 찾는 방법을 단계별로 안내합니다. 가짜 신호 없이 정확히 표시하는 요령을 확인하세요.',
    steps: [
      {
        title: 'MagSafe 케이스와 자석 액세서리부터 빼주세요',
        body: 'MagSafe 링, 자석 지갑, 금속 플레이트는 iPhone 지자기 센서 바로 옆에 붙어 있어 측정값을 왜곡합니다. 탐지를 시작하기 전에 자석 케이스는 반드시 벗겨 주세요.',
      },
      {
        title: '조용한 벽면에 평평하게 대고 1–2초간 가만히 두세요',
        body: '스캔을 시작하기 전에 휴대폰을 석고보드에 평행하게 대고 차분한 위치에서 기다려 주세요. StudFinder가 중앙값 기준선과 노이즈 수준을 계산할 시간을 주는 과정입니다.',
      },
      {
        title: '천천히 쓸며 ΔµT와 강도 막대를 확인하세요',
        body: '일정한 속도로 가로 방향으로 천천히 이동하세요. ΔµT가 히스테리시스 임계값을 넘으면 후보 지점을 마스킹 테이프로 가볍게 표시하고, 세로로 다시 스캔해 나사가 스터드를 따라 정렬되는지 확인하세요.',
      },
    ],
    checklist: [
      'MagSafe 케이스, 그립톡, 자석 거치대를 모두 제거했는지 확인합니다',
      '1–2초 안정화 시간이 끝날 때까지 기다립니다',
      '모든 피크는 반대 방향과 세로 방향으로 다시 스캔해 확인합니다',
      '자기 신호는 목재 자체가 아니라 금속 나사와 못을 알려준다는 점을 기억합니다',
    ],
    faqs: [
      {
        q: '왜 세로줄을 따라 일정한 지점에서만 신호가 튀나요?',
        a: '목재 골조 석고보드에서는 지자기 센서가 목재 스터드를 따라 세로로 20–40 cm 간격으로 박힌 강철 석고보드 나사에 반응하기 때문입니다.',
      },
      {
        q: '자기 신호가 잡히면 바로 드릴 작업을 해도 안전한가요?',
        a: '아닙니다. 전선관, 배관, 구조용 강재가 있을 가능성이 조금이라도 있으면 전용 벽 스캐너로 반드시 다시 확인하세요.',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: '금속 탐지 • 신호 처리',
    shortTitle: '기준선 영점 & 노이즈 필터링',
    title: '자기장 기준선 보정 및 노이즈 필터링 원리',
    excerpt: 'StudFinder가 iOS 시스템 보정과 현장 기준선을 분리하는 이유와, 스캔 중 Re-Zero를 눌러야 하는 시점을 쉽게 설명합니다.',
    steps: [
      {
        title: '지구 자기장과 ΔµT의 차이를 이해하세요',
        body: '지구의 배경 자기장은 위치에 따라 보통 25–65 µT 수준입니다. StudFinder는 이 배경값을 baselineM으로 고정하고, 부호 있는 ΔµT = 필터링된 값(M) − baselineM을 추적합니다.',
      },
      {
        title: '기준선을 잡는 동안 휴대폰 방향을 그대로 유지하세요',
        body: 'iPhone을 돌리면 기기 편향이 주변 자기장과 상호작용하는 방식이 달라집니다. 안정화 중에는 벽에 댄 평평한 방향을 그대로 유지해 주세요.',
      },
      {
        title: '벽이나 방을 바꾸면 Re-Zero를 눌러주세요',
        body: '라디에이터, 강철 문틀, 대형 가전은 주변 자기장을 바꿉니다. 벽을 옮기거나 측정값이 계속 떠다니면 언제든 Re-Zero를 눌러 다시 잡아 주세요.',
      },
    ],
    checklist: [
      '대형 가전이나 강철 코너비드에서 떨어진 곳에서 안정화합니다',
      '스캔 도중에는 휴대폰을 돌리지 않습니다',
      '기준선이 숨은 나사 바로 위에서 고정되면 Re-Zero를 눌러 다시 잡습니다',
    ],
    faqs: [
      {
        q: 'iOS에서 나침반 보정을 요구하면 어떻게 하나요?',
        a: '시스템 보정은 iOS Core Motion이 담당합니다. 센서 정확도가 낮거나 간섭이 보고되면 금속 가구에서 멀어져 휴대폰을 8자 모양으로 천천히 움직여 주세요.',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: '금속 탐지 • 벽 구조 차이',
    shortTitle: '목재 나사 vs 금속 스터드',
    title: '석고보드 나사, 못, 금속 스터드의 자기장 신호 차이',
    excerpt: '목재 스터드의 띄엄띄엄한 나사 신호와 금속 스터드의 연속 신호를 구분하는 법, 벽돌과 콘크리트에서 달라지는 반응을 알려드립니다.',
    steps: [
      {
        title: '목재 스터드에서는 세로로 이어지는 띄엄띄엄한 피크를 찾으세요',
        body: '목재 스터드 위 석고보드는 약 30 cm 간격으로 나사를 박아 고정합니다. 세로로 쓸면 주기적으로 신호가 튀었다가 조용한 구간이 반복되는 패턴이 나타납니다.',
      },
      {
        title: '금속 스터드에서는 끊기지 않는 신호를 확인하세요',
        body: '상업 공간이나 최신 칸막이에 쓰는 아연도금 강철 C형 스터드는 스터드 라인을 따라 위아래로 지속적인 자기 이상 신호를 만듭니다.',
      },
      {
        title: '석고, 타일, 두꺼운 판넬의 영향을 감안하세요',
        body: '자기장 강도는 거리가 멀어질수록 급격히 약해집니다. 두꺼운 석고, 라스, 타일은 일반적인 12 mm 석고보드보다 나사 신호를 약하게 만듭니다.',
      },
    ],
    checklist: [
      '40–60 cm 구간을 세로로 따라가며 단일 못인지 스터드 라인인지 구분합니다',
      '타일이나 두꺼운 목재 판넬 뒤에서는 신호가 약해질 수 있음을 예상합니다',
      '근처 콘센트를 확인하지 않고 연속 신호를 곧바로 금속 스터드로 단정하지 않습니다',
    ],
    faqs: [
      {
        q: '알루미늄이나 구리 같은 비철금속도 탐지할 수 있나요?',
        a: '아닙니다. 알루미늄, 구리, 목재, PVC는 강자성체가 아니라서 강한 정자기 이상 신호를 만들지 않습니다.',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: '금속 탐지 • 간섭 방지',
    shortTitle: 'MagSafe 등 오탐지 피하기',
    title: '오탐지 방지: MagSafe 케이스, 스피커 및 금속 코너비드',
    excerpt: '집 안에서 자기 간섭을 일으키는 흔한 원인과, 일시정지와 재스캔으로 가짜 신호를 걸러내는 StudFinder 사용법을 정리했습니다.',
    steps: [
      {
        title: '자석이 붙는 휴대폰 용품부터 모두 빼주세요',
        body: '케이스 안의 얇은 자석 링 하나만으로도 수백 µT의 오프셋이 생길 수 있습니다. 스캔 전에 반드시 제거해 주세요.',
      },
      {
        title: '금속 코너비드와 콘센트 박스를 피하세요',
        body: '석고보드 모서리에는 아연도금 강철 비드가 들어가는 경우가 많고, 전기 박스는 금속 브래킷으로 고정됩니다. 기준선을 잡을 때는 15–20 cm 이상 떨어져 주세요.',
      },
      {
        title: '일시정지 후 반대 방향으로 다시 쓸어 확인하세요',
        body: '알림이 울리면 일시정지하거나 한 번의 스캔을 마친 뒤 반대쪽에서 다시 쓸어 보세요. 진짜 나사와 못은 테이프로 표시한 바로 그 지점에서 반복해서 잡힙니다.',
      },
    ],
    checklist: [
      '휴대폰 근처의 자석 케이스, 링, 시계 밴드를 제거합니다',
      '벽 반대편의 라디에이터, TV 거치대, 스피커 자석을 주의합니다',
      '연필로 표시하기 전에 반복성을 두 번 확인합니다',
    ],
    faqs: [
      {
        q: '일시정지하거나 탭을 바꾸면 왜 알림이 멈추나요?',
        a: '설계상 StudFinder는 일시정지하거나 앱이 백그라운드로 가면 화면을 고정하고 진동과 소리 알림을 취소하며, 다시 시작할 때는 새 데이터를 요구합니다.',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: '수평계 • 정렬 측정',
    shortTitle: '듀얼 축 수평계 사용법',
    title: '선반과 액자 설치를 위한 듀얼 축 수평계 가이드',
    excerpt: 'Core Motion 중력 벡터로 X축과 Y축 기울기를 동시에 읽어 선반, 액자, 가구를 정확하게 수평으로 맞추는 방법을 소개합니다.',
    steps: [
      {
        title: 'iPhone을 평평하게 눕히거나 곧은 모서리를 대세요',
        body: '듀얼 축 수평을 잴 때는 휴대폰을 선반 면에 눕히고, 액자 레일에 맞출 때는 곧은 옆 모서리를 대어 주세요.',
      },
      {
        title: 'X/Y 각도와 가운데 버블을 함께 보세요',
        body: '두 축이 모두 수평 허용 범위 안에 들어가면 버블이 가운데로 오고 세이지 그린으로 강조 표시됩니다.',
      },
      {
        title: '짧은 선반에서는 직선 자를 함께 쓰세요',
        body: '선반이 고르지 않거나 휴대폰보다 짧으면 브래킷 위에 단단한 직선 자를 걸치고 그 위에 iPhone을 올려 측정하세요.',
      },
    ],
    checklist: [
      '평평하게 놓기 전에 휴대폰 뒷면의 먼지와 이물질을 닦아 냅니다',
      '카메라 돌출 때문에 휴대폰이 기울어지는지 확인합니다(기준 보정 활용)',
      '긴 선반은 양쪽 끝에서 모두 수평을 확인합니다',
    ],
    faqs: [
      {
        q: '휴대폰을 세워 들면 왜 수평계에 오류가 표시되나요?',
        a: '듀얼 축 버블 수평계는 평평하거나 거의 평평한 면을 기준으로 설계됐습니다. 기기 자세가 적합하지 않으면 StudFinder가 가짜 0도 값을 보여주지 않고 경고합니다.',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: '수평계 • 오차 보정',
    shortTitle: '카메라 섬 수평계 보정',
    title: 'iPhone 수평계 기준면 보정 및 카메라 돌출 오차 해결',
    excerpt: '기준면을 설정해 iPhone 카메라 돌출로 생기는 기울기 오차를 없애고, 선반과 테이블을 정확히 측정하는 방법을 안내합니다.',
    steps: [
      {
        title: '수평이 확실한 면에 iPhone을 올려놓으세요',
        body: '믿을 수 있는 수평계나 평평함이 검증된 조리대를 사용하세요. 평소 쓰듯 카메라 돌출이 면에 닿은 상태로 휴대폰을 올려놓습니다.',
      },
      {
        title: '기준면 보정을 눌러주세요',
        body: 'StudFinder는 상대 회전 행렬과 쿼터니언을 0점 기준으로 기록해, 카메라 하우징 때문에 생기는 미세한 기울기를 보정합니다.',
      },
      {
        title: '케이스나 측정면을 바꾸면 기본값으로 되돌리세요',
        body: '카메라 돌출을 이미 평평하게 만들어 주는 두꺼운 보호 케이스를 끼웠다면 초기화를 눌러 공장 중력 기준으로 되돌리세요.',
      },
    ],
    checklist: [
      '실제로 측정할 때와 같은 케이스 상태(또는 케이스 없음)로 보정합니다',
      '휴대폰 케이스를 바꾸면 보정을 다시 확인합니다',
      '언제든 초기화를 눌러 공장 0점으로 되돌릴 수 있습니다',
    ],
    faqs: [
      {
        q: '앱을 닫아도 보정값이 유지되나요?',
        a: '네. 기준 보정값은 기기에 로컬로 저장되며, 직접 초기화하기 전까지 그대로 유지됩니다.',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: '화면 자 • 물리 보정',
    shortTitle: '화면 자 물리적 보정하기',
    title: '화면 자(0–100 cm / 1/8 인치) 실물 자로 보정하는 법',
    excerpt: '스크롤 가능한 양면 자로 나사와 드릴 비트를 정확히 재는 법과, 실물 자를 이용한 물리 보정 방법을 단계별로 설명합니다.',
    steps: [
      {
        title: 'cm와 인치를 매끄럽게 오가며 쓰세요',
        body: 'StudFinder는 1 in = 25.4 mm라는 정확한 변환을 사용하며, 단위를 바꿔도 스크롤한 물리적 위치가 그대로 유지됩니다.',
      },
      {
        title: '실물 자나 신용카드로 직접 맞춰 보세요',
        body: '보정 화면을 열고 실제 미터/인치 자나 표준 85.6 mm 카드를 화면에 올린 뒤, 눈금이 일치할 때까지 배율 슬라이더를 조정하세요.',
      },
      {
        title: '긴 물건은 최대 100 cm까지 스크롤해 재세요',
        body: '자를 세로로 드래그하면 0–100 cm 범위까지 측정할 수 있습니다. 긴 물건의 위치를 옮길 때는 누적 오차가 생길 수 있으니 정렬을 다시 꼼꼼히 확인하세요.',
      },
    ],
    checklist: [
      '디스플레이 확대 모드를 쓴 뒤에는 다시 보정하지 않은 채 사용하지 않습니다',
      '새 기종이나 지원되지 않는 화면 크기에서는 실물 자 보정을 합니다',
      '나사나 드릴 비트의 가장자리를 0 눈금에 정확히 맞춥니다',
    ],
    faqs: [
      {
        q: '그냥 UIScreen.scale을 쓰면 안 되나요?',
        a: 'iOS의 포인트당 밀리미터 밀도는 iPhone 기종과 디스플레이 확대 설정에 따라 달라집니다. StudFinder는 검증된 기기 사양에 수동 보정을 더해 사용합니다.',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: '각도 측정 • 카메라와 사진',
    shortTitle: '카메라/사진 3점 각도 측정',
    title: '카메라 화면 및 앨범 사진에서 각도(0–180°) 측정하기',
    excerpt: '실시간 카메라, 정지 화면, 사진첩 이미지에 0–180° 범위의 3점 각도를 겹쳐 표시하고 EXIF 방향까지 안전하게 처리하는 방법을 안내합니다.',
    steps: [
      {
        title: '카메라를 측정면과 정면으로 마주 보게 하세요',
        body: '원근 왜곡은 2차원 각도를 틀어지게 만듭니다. 화면을 멈추기 전에 선반, 계단 난간, 배관 이음새 정면에 똑바로 서 주세요.',
      },
      {
        title: '꼭짓점 B와 끝점 A, C를 드래그해 맞추세요',
        body: '가운데 꼭짓점 B를 모서리에 놓고, 두 변 A와 C를 양쪽 가장자리에 맞추세요. 여러 이음새를 비교할 때는 각도 그룹을 추가하면 됩니다.',
      },
      {
        title: '전체 사진첩 권한 없이도 사진을 불러오세요',
        body: '카메라 권한이 꺼져 있어도 시스템 PhotosUI 선택기로 사진을 고를 수 있습니다. StudFinder가 EXIF 방향을 자동으로 처리합니다.',
      },
    ],
    checklist: [
      '원근 오차를 줄이려면 카메라를 측정면과 평행하게 유지합니다',
      '꼭짓점을 세밀히 조정하기 전에 실시간 화면을 먼저 멈춥니다',
      '이 측정은 2차원 이미지 평면 각도이며 3차원 LiDAR 측량이 아님을 기억합니다',
    ],
    faqs: [
      {
        q: '카메라 접근을 거부했는데도 각도를 잴 수 있나요?',
        a: '네. 개인정보를 보호하는 시스템 선택기를 이용해 사진첩에서 사진을 골라 측정할 수 있습니다.',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: '워터마크 카메라 • 작업 기록',
    shortTitle: '워터마크 카메라 작업 기록',
    title: '워터마크 카메라로 벽면 표시와 작업 메모 남기기',
    excerpt: '날짜와 시간, 프로젝트 메모를 고해상도 점검 사진에 직접 찍어 iPhone에만 저장하는 워터마크 카메라 활용법을 소개합니다.',
    steps: [
      {
        title: '촬영 전에 프로젝트나 벽면 메모를 적어 두세요',
        body: '예를 들어 거실 서쪽 벽 – 스터드 간격 40 cm처럼 짧은 메모를 적어 두면, 맥락이 사진에 그대로 박혀 남습니다.',
      },
      {
        title: '찍고 전체 해상도 미리보기를 확인하세요',
        body: 'StudFinder는 화면 캡처가 아니라 AVFoundation으로 원본 사진 해상도로 촬영하며, 셔터를 누른 순간 타임스탬프를 고정합니다.',
      },
      {
        title: '사진에 저장하거나 바로 다시 찍으세요',
        body: '처음 저장할 때 사진첩 권한이 필요해도 미리보기가 그대로 남아 있어 촬영본을 잃을 일이 없습니다.',
      },
    ],
    checklist: [
      '시각적 기준이 되도록 테이프나 자를 프레임 안에 함께 넣습니다',
      '셔터를 누르기 전에 벽과 방을 알아볼 수 있게 메모를 명확히 적습니다',
      '사진에 저장하기 전에 미리보기를 확인합니다',
    ],
    faqs: [
      {
        q: 'StudFinder가 제 사진을 클라우드에 따로 보관하나요?',
        a: '아닙니다. 사진은 기기에서만 처리되며, 저장을 눌렀을 때만 iPhone 사진첩에 저장됩니다.',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: '워터마크 카메라 • 개인정보 보호',
    shortTitle: '위치 워터마크 및 개인정보',
    title: '선택적 위치 워터마크(기본 꺼짐)와 온디바이스 개인정보 보호',
    excerpt: '위치 워터마크가 기본으로 꺼져 있는 이유와 Apple 역지오코딩 방식, 공유 사진에 남는 정보를 관리하는 법을 설명합니다.',
    steps: [
      {
        title: '현장 주소가 필요할 때만 위치를 켜세요',
        body: '기본적으로 위치는 완전히 꺼져 있습니다. 작업 현장 주소를 사진에 찍고 싶을 때만 워터마크 카메라에서 켜 주세요.',
      },
      {
        title: '주소 조회가 어떻게 이뤄지는지 알아 두세요',
        body: '위치를 켜면 iOS가 현재 좌표를 요청하고 Apple의 역지오코딩 서비스를 이용해 읽기 쉬운 주소로 바꿉니다.',
      },
      {
        title: '공개 공유 전에 한 번 더 확인하세요',
        body: '저장된 사진에는 직접 선택한 워터마크 문구가 그대로 보입니다. 온라인에 올리기 전에 주소 표시가 있는지 꼭 확인하세요.',
      },
    ],
    checklist: [
      '집에서 하는 DIY 작업에서는 위치를 꺼 둔 채로 둡니다',
      '공유 전에 저장된 사진에 주소가 찍혀 있지 않은지 확인합니다',
      '권한은 언제든 iOS 설정 → StudFinder에서 관리할 수 있습니다',
    ],
    faqs: [
      {
        q: '위치 권한을 거부해도 워터마크 사진을 찍을 수 있나요?',
        a: '네. 위치를 거부하거나 끄면 주소 줄만 빠질 뿐, 타임스탬프와 직접 적은 메모는 정상적으로 작동합니다.',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: '안전과 비교 • 원리',
    shortTitle: 'iPhone vs 전용 스터드 탐지기',
    title: 'iPhone 지자기 센서와 전용 정전용량 스터드 탐지기 비교',
    excerpt: 'iPhone 내장 지자기 센서로 할 수 있는 일과 전용 전자식 벽 스캐너가 필요한 경우를 솔직하게 비교해 드립니다.',
    steps: [
      {
        title: '두 기술의 원리부터 구분하세요',
        body: '전용 정전용량 스터드 탐지기는 벽의 유전 밀도 변화(목재와 빈 공간)를 감지합니다. iPhone 지자기 센서는 강철 나사, 못, 금속 스터드에서 생기는 자기 선속 변화를 감지합니다.',
      },
      {
        title: 'StudFinder가 빛나는 상황을 알아 두세요',
        body: '수평계, 보정된 자, 각도 도구, 워터마크 카메라와 함께 늘 주머니에 들어 있어, 선반을 빠르게 걸거나 나사 위치를 확인하고 현장을 기록할 때 제격입니다.',
      },
      {
        title: '전용 전문가용 스캐너가 필요한 때를 구분하세요',
        body: '무거운 앵커 작업, 보이지 않는 벽을 절개하거나, 주방, 욕실, 분전반 근처에 드릴 작업을 하기 전에는 활선 전선과 비금속 배관까지 확인하는 전용 멀티센서 스캐너를 쓰세요.',
      },
    ],
    checklist: [
      '석고보드 나사와 강철 골조를 빠르게 찾을 때는 StudFinder를 활용합니다',
      '전기나 배관 안전을 휴대폰 앱 하나에만 맡기지 않습니다',
      '콘센트, 걸레받이, 배관 설비를 눈으로 확인하는 작업을 함께 합니다',
    ],
    faqs: [
      {
        q: '유료로 업그레이드하면 iPhone이 목재나 깊이까지 탐지하나요?',
        a: '아닙니다. 하드웨어의 물리적 한계는 소프트웨어로 바꿀 수 없습니다. StudFinder Plus는 광고를 없애고 무제한 세션과 워터마크 스타일을 열어줄 뿐, 더 깊이 탐지하거나 목재를 감지한다고 주장하지 않습니다.',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: '안전 수칙 • 드릴 작업 전 필수',
    shortTitle: '드릴 작업 전 안전 체크리스트',
    title: '벽면 드릴 작업 전 안전 체크리스트: 전선, 배관 및 내력벽',
    excerpt: '석고보드, 석고벽, 조적벽에 드릴 작업을 하기 전 꼭 확인해야 할 안전 습관과, 휴대폰으로 가능한 점검 범위를 정리했습니다.',
    steps: [
      {
        title: '근처 콘센트, 스위치, 배관 위치를 먼저 그려 보세요',
        body: '전선과 수도관은 콘센트, 스위치, 싱크대, 라디에이터에서 세로나 가로로 이어지는 경우가 많습니다. 그 직선 라인 위에는 드릴 작업을 피하세요.',
      },
      {
        title: '스터드 간격이 일정한지 확인하세요',
        body: '일반 골조에서는 스터드가 중심 간격 16 in(40.6 cm) 또는 24 in(61 cm)마다 들어갑니다. 일정한 간격으로 여러 나사 라인이 확인되면 신뢰도가 높아집니다.',
      },
      {
        title: '파일럿 홀을 뚫고 보호 장비를 갖추세요',
        body: '조금이라도 의심스러우면 전용 전선/배관 스캐너를 쓰고 보안경을 착용한 뒤, 얕은 파일럿 홀로 조심스럽게 확인하세요.',
      },
    ],
    checklist: [
      '벽 양쪽에서 콘센트, 분전반, 배관이 있는지 확인합니다',
      '세로 나사 정렬을 최소 두세 지점으로 확인합니다',
      '중요하거나 보이지 않는 벽에서는 전용 전선/배관 탐지 장비를 사용합니다',
    ],
    faqs: [
      {
        q: 'StudFinder에 왜 이런 주의 문구가 들어 있나요?',
        a: '안전이 홍보보다 중요하기 때문입니다. 스마트폰 지자기 센서가 감지할 수 있는 것과 없는 것을 투명하게 알려야 비싸거나 위험한 드릴 작업 실수를 막을 수 있습니다.',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: '금속 탐지 • TV 벽걸이',
    shortTitle: 'TV 걸기 전 스터드 찾기',
    title: '스터드 탐지기 없이 TV 벽걸이용 스터드 찾는 법',
    excerpt: '스터드 탐지기가 없을 때는 iPhone 지자기 센서로 석고보드 나사 열을 추적하고 스터드 간격을 확인한 뒤, TV 거치대 볼트 구멍을 단단한 스터드 위에 표시하세요.',
    steps: [
      {
        title: '먼저 거치대 위치를 표시하고 콘센트 확인',
        body: 'TV 거치대 벽판의 윤곽을 마스킹테이프로 표시하고, 그 벽의 콘센트와 스위치 위치를 적어 두세요. 배선은 콘센트에서 수직으로 이어지는 경우가 많으므로 볼트는 그 수직선을 피하고, 벽 반대편에 배관 설비가 있는지도 확인하세요.',
      },
      {
        title: '기준선을 잡고 두 높이에서 가로 스캔',
        body: 'MagSafe 케이스를 벗기고, 조용한 벽면에 iPhone을 평평하게 대고 1~2초 멈춰 기준선을 잡으세요. 표시한 범위를 천천히 가로로 스캔한 뒤, 약 30cm 위나 아래에서 한 번 더 스캔하세요. 실제 스터드는 두 번 모두 같은 가로 위치에서 자기 피크가 나타납니다.',
      },
      {
        title: '나사 열을 추적하고 스터드 간격 측정',
        body: '각 피크에서 세로로 스캔해 20~40cm 간격의 석고보드 나사 열인지 확인하고, 테이프로 선을 표시하세요. 확인된 두 선 사이 거리를 재면 많은 주택은 16인치(406mm), 일부는 24인치 간격이라, 수치가 맞으면 실제 스터드를 찾았다는 강한 증거가 됩니다.',
      },
      {
        title: '볼트 구멍을 스터드 선에 맞추고 수평 후 예비 구멍',
        body: '확인된 스터드 선에 겹치는 벽판 구멍을 고르고, 듀얼 축 수평계로 수평을 맞춘 뒤 거치대 제조사의 지시대로 예비 구멍을 뚫으세요. 드릴이 목재에 파고드는 느낌이 없으면 볼트를 억지로 조이지 말고 다시 스캔하세요.',
      },
    ],
    checklist: [
      '볼트 구멍을 정하기 전에 스터드 선을 최소 두 개 확인하기',
      '콘센트 바로 위·아래 수직선에는 볼트를 박지 않기',
      '자기 피크는 나사 위치일 뿐, 스터드 정중앙을 보장하지 않음',
      '설명서가 스터드 고정을 요구하면 석고보드 앵커로 대체하지 않기',
    ],
    faqs: [
      {
        q: 'TV 벽걸이에 iPhone이 스터드 탐지기를 대신할 수 있나요?',
        a: '스터드 위치를 드러내는 나사 열을 찾는 데 도움이 되어 볼트 구멍 계획에는 충분한 경우가 많습니다. 다만 목재 자체나 전기가 흐르는 배선, 수도관은 감지하지 못합니다. 무거운 TV이거나 확인할 수 없는 벽이라면 구멍을 뚫기 전에 전용 탐지기나 전문가로 확인하세요.',
      },
      {
        q: 'TV 위치 뒤에서 스터드가 하나만 발견되면 어떻게 하나요?',
        a: 'TV를 옆으로 옮겨 벽판이 스터드 두 개에 걸치게 하거나, 단일 스터드·오프센터 설치용 넓은 벽판을 사용하세요. 스터드 하나와 석고보드 앵커 조합은 거치대와 앵커 제조사가 TV 무게를 지탱한다고 명시한 경우에만 선택할 수 있습니다.',
      },
      {
        q: '피크가 점이 아니라 연속 신호로 나타나는 이유는 무엇인가요?',
        a: '수직선을 따라 연속되는 자기 신호는 목재 스터드의 나사가 아니라 금속 스터드일 가능성이 큽니다. 금속 스터드에는 금속 골조용 패스너와 앵커가 필요하며, 목재용 래그 볼트는 적합하지 않습니다.',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: '워터마크 카메라 • 입주 점검',
    shortTitle: '임대 입주 점검 사진',
    title: '임대 입주 점검 사진: 모든 방에 타임스탬프 남기기',
    excerpt: '가구를 들이기 전에 기존 파손을 찍어 두세요. 사진마다 날짜와 방 메모가 있으면 퇴거 시 보증금 논의가 훨씬 쉬워집니다.',
    steps: [
      { title: '빈 방일 때 벽마다 전체 샷 한 장씩', body: '가구가 들어오기 전에 각 모서리에서 모든 벽, 바닥, 창문, 빌트인 가전을 찍으세요. 전체 샷이 전반적인 상태를 증명합니다. 클로즈업만으로는 몇 달 뒤 어느 방의 파손인지 알 수 없습니다.' },
      { title: '발견한 흔적은 모두 가까이서 찍기', body: '균열, 얼룩, 못 구멍, 타일 깨짐, 바닥 긁힘을 클로즈업으로 찍고 메모에 방과 벽을 적으세요. 예: “거실 창가 벽, 창틀 옆 균열”. 사진 위 메모가 나중에 파일명을 추측하는 것보다 확실합니다.' },
      { title: '타임스탬프는 켜고, 위치는 스스로 결정', body: '타임스탬프 워터마크는 촬영 시점을 이미지 자체에 기록합니다. 주소 위치 워터마크는 선택 사항이며 기본값은 꺼짐입니다. 집주인이나 중개인에게 주소가 찍힌 사진을 보내도 괜찮을 때만 켜세요.' },
      { title: '당일에 보내고 원본은 보관하기', body: '입주 당일에 사진 세트를 집주인이나 중개인에게 이메일 등으로 보내면 휴대폰 밖에도 날짜가 있는 기록이 남습니다. 편집하지 않은 원본은 사진 보관함에 백업과 함께 두고, 필터나 자르기를 하지 마세요.' },
    ],
    checklist: ['가구 들이기 전에 모든 벽 전체 샷', '균열·얼룩·못 구멍마다 클로즈업 + 방 메모', '타임스탬프 켜기, 위치는 주소를 보여줄 때만', '당일에 세트를 집주인·중개인에게 전송'],
    faqs: [
      { q: '타임스탬프 사진이면 보증금을 꼭 돌려받나요?', a: '어떤 사진도 보장하지는 못합니다. 입주 시 타임스탬프 사진은 기존 파손과 기록 시점을 보여주기 쉽게 할 뿐이며, 보증금은 계약과 현지 규정이 결정합니다.' },
      { q: '임대 점검 때 위치 워터마크를 켜야 하나요?', a: '선택 사항이며 기본값은 꺼짐입니다. 사진을 매물 주소와 연결할 수 있지만 공유하는 모든 이미지에 주소가 찍히므로, 많은 세입자는 끄고 타임스탬프와 방 메모만 씁니다.' },
      { q: '입주 며칠 뒤 파손을 발견하면요?', a: '알아차리는 즉시 타임스탬프를 켜고 위치를 메모해 찍은 뒤, 그날 집주인이나 중개인에게 서면으로 알리세요. 기록이 입주일에 가까울수록 좋습니다.' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: '금속 탐지 • 고재 못 찾기',
    shortTitle: '고재 속 숨은 못 찾기',
    title: '고재 샌딩·절단 전 iPhone으로 숨은 못 찾기',
    excerpt: '파렛트 목재와 고재는 가공 전에 iPhone 자력계로 스캔해 못을 표시하세요. 탐지 못 하는 금속도 알려드립니다.',
    steps: [
      { title: '먼지를 털고 먼저 눈으로 확인', body: '흙먼지를 털어내고 양면과 마구리의 못 머리, 녹 자국, 메운 구멍을 확인하세요. 표면에 보이는 것은 눈으로, 묻힌 못·부러진 끝·페인트 아래는 자력계 담당입니다.' },
      { title: '자석 케이스를 빼고 판 밖에서 기준 잡기', body: 'MagSafe 케이스와 자석 거치대를 제거하고, 판과 공구에서 떨어진 곳에서 iPhone을 평평하게 1–2초 멈춰 StudFinder가 깨끗한 기준값을 잡게 하세요.' },
      { title: '양면을 천천히 격자로 스캔', body: '판면을 따라 겹치게 천천히 미끄러뜨리고, 뒤집어 반복하세요. 묻힌 못은 ΔµT의 국소 피크로 나타납니다. 분필이나 테이프로 표시하고 반응이 강한 면을 기록하세요. 그쪽이 금속에 가까운 면입니다.' },
      { title: '빼거나 가라앉힌 뒤 다시 스캔', body: '표시한 못을 빼거나 표면 아래로 가라앉힌 뒤 판 전체를 다시 스캔하세요. 재스캔에서 첫 스캔에 가려졌던 부러진 끝이 드러납니다. 깨끗해진 뒤에 샌더나 톱을 쓰세요.' },
    ],
    checklist: ['육안 확인: 못 머리·녹·메운 구멍·마구리', '자석 케이스 제거, 판·공구에서 떨어져 기준 잡기', '양면 천천히 격자 스캔, 피크 전부 표시', '제거·침하 후 재스캔하고 가공'],
    faqs: [
      { q: 'iPhone 자력계가 못 찾는 금속은?', a: '반응하는 것은 강자성 금속, 즉 철못과 대부분의 강철 나사입니다. 알루미늄·구리·황동 체결구는 자기장을 흔들지 않고 일부 스테인리스 나사는 반응이 약해, 조용한 스캔이 금속 없음을 보장하지 않습니다.' },
      { q: '부러진 못 끝은 얼마나 깊이까지 알 수 있나요?', a: '고정된 깊이는 없습니다. 신호는 거리 따라 빠르게 약해지므로 양면 스캔이 중요합니다. 뒷면 가까운 못 끝은 앞면에서 거의 반응이 없다가 뒤집으면 뚜렷해질 수 있습니다.' },
      { q: '스캔이 깨끗하면 육안 확인을 건너뛰어도 되나요?', a: '안 됩니다. 스캔은 두 번째 확인층일 뿐 보장이 아닙니다. 샌딩·절단 시 보안경을 쓰고, 날이나 벨트가 이물에 닿으면 즉시 멈추세요.' },
    ],
  },
};

const ES_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: 'Detector • Escaneo de paredes',
    shortTitle: 'Busca montantes con el iPhone',
    title: 'Busca montantes con el magnetómetro del iPhone',
    excerpt: 'Técnica paso a paso para localizar tornillos de pladur, clavos y montantes de acero con las lecturas magnéticas de Core Motion, sin picos falsos.',
    steps: [
      {
        title: 'Quita fundas MagSafe y accesorios magnéticos',
        body: 'Los anillos MagSafe, las carteras magnéticas y las placas metálicas quedan a milímetros del magnetómetro del iPhone y distorsionan la lectura. Quita cualquier funda magnética antes de abrir el detector.',
      },
      {
        title: 'Apoya el móvil plano 1–2 segundos en una zona tranquila',
        body: 'Mantén el teléfono paralelo a la placa de yeso en una zona sin metal para que StudFinder calcule una base mediana y un nivel de ruido fiable antes de empezar a barrer.',
      },
      {
        title: 'Barre despacio y vigila ΔµT y la barra de intensidad',
        body: 'Deslízalo en horizontal a ritmo constante. Cuando ΔµT supere el umbral de histéresis, marca el punto con cinta de carrocero y barre en vertical para ver si los tornillos se alinean sobre un montante.',
      },
    ],
    checklist: [
      'Quita fundas MagSafe, soportes tipo pop y anclajes magnéticos',
      'Espera a que termine la ventana de estabilización de 1–2 segundos',
      'Confirma cada pico barriendo en sentido contrario y en vertical',
      'Recuerda: los picos magnéticos indican tornillos metálicos, no la madera',
    ],
    faqs: [
      {
        q: '¿Por qué la lectura marca picos en puntos sueltos de una misma vertical?',
        a: 'En un tabique de pladur con estructura de madera, el magnetómetro reacciona a los tornillos de acero colocados cada 20–40 cm en vertical a lo largo del montante de madera.',
      },
      {
        q: '¿Un pico magnético garantiza que puedo taladrar sin riesgo?',
        a: 'No. Si puede haber tubos eléctricos, fontanería o acero estructural, verifícalo siempre con un detector de paredes específico.',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: 'Detector • Procesado de señal',
    shortTitle: 'Calibración de base y ruido',
    title: 'Calibración de base magnética y filtrado',
    excerpt: 'Por qué StudFinder separa la calibración del magnetómetro del sistema de la base medida in situ, y cuándo tocar «Re-Zero» durante un escaneo.',
    steps: [
      {
        title: 'Distingue el campo terrestre ambiental de ΔµT',
        body: 'El campo magnético de fondo de la Tierra suele estar entre 25–65 µT según el lugar. StudFinder congela ese fondo como baselineM y sigue ΔµT con signo = filtrado(M) − baselineM.',
      },
      {
        title: 'Mantén la orientación durante la base',
        body: 'Girar el iPhone cambia cómo el sesgo del dispositivo interactúa con el campo ambiental. Mantén la misma posición plana contra la pared mientras se estabiliza.',
      },
      {
        title: 'Restablece a cero al cambiar de pared o de habitación',
        body: 'Radiadores, marcos de puerta de acero y electrodomésticos grandes desplazan el campo ambiental. Toca «Re-Zero» cada vez que cambies de pared o veas una deriva persistente.',
      },
    ],
    checklist: [
      'Estabiliza lejos de electrodomésticos grandes o guardacantos de acero',
      'No gires el teléfono a mitad de barrido',
      'Toca «Re-Zero» si la base se fija justo encima de un tornillo oculto',
    ],
    faqs: [
      {
        q: '¿Qué pasa si iOS pide calibrar la brújula?',
        a: 'La calibración del sistema la gestiona iOS con Core Motion. Si el sensor indica poca precisión o interferencias, aléjate de muebles metálicos y mueve el teléfono suavemente dibujando un ocho.',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: 'Detector • Tipos de pared',
    shortTitle: 'Montantes metálicos frente a tornillos',
    title: 'Tornillos, clavos y montantes metálicos',
    excerpt: 'Cómo distinguir un montante continuo de acero de los tornillos sueltos en estructura de madera, y por qué ladrillo y hormigón se comportan distinto.',
    steps: [
      {
        title: 'Busca una cadena vertical de picos sueltos en madera',
        body: 'El pladur sobre montantes de madera se atornilla cada 30 cm aproximadamente. Al barrer en vertical verás picos periódicos seguidos de tramos en silencio.',
      },
      {
        title: 'Reconoce la lectura continua en montantes de acero',
        body: 'Los tabiques comerciales o modernos con perfiles en C de acero galvanizado producen una anomalía magnética sostenida a lo largo de toda la línea del montante.',
      },
      {
        title: 'Ten en cuenta yeso, azulejo y paneles gruesos',
        body: 'La intensidad magnética cae rápido con la distancia. El yeso grueso, el rastrelado o el azulejo debilitan la señal de los tornillos frente a una placa de yeso estándar de 12 mm.',
      },
    ],
    checklist: [
      'Recorre 40–60 cm en vertical para distinguir un clavo suelto de una línea de montante',
      'Espera señales más débiles tras azulejo o panelado grueso de madera',
      'Nunca des por hecho que una señal continua es un montante de acero sin revisar los enchufes cercanos',
    ],
    faqs: [
      {
        q: '¿Puede StudFinder detectar aluminio o cobre no ferrosos?',
        a: 'No. El aluminio, el cobre, la madera y el PVC no son ferromagnéticos y no crean anomalías magnéticas estáticas fuertes.',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: 'Detector • Precisión',
    shortTitle: 'Evita falsos positivos',
    title: 'Falsos positivos: MagSafe y guardacantos',
    excerpt: 'Fuentes habituales de interferencia magnética en casa y cómo el flujo de pausa, enfriamiento y reescaneo de StudFinder las filtra.',
    steps: [
      {
        title: 'Retira primero todo el equipo magnético del móvil',
        body: 'Incluso un anillo magnético fino dentro de una funda puede generar cientos de µT de desviación. Quítalo antes de escanear.',
      },
      {
        title: 'Aléjate de guardacantos metálicos y cajas de enchufes',
        body: 'Las esquinas de pladur suelen llevar cantoneras de acero galvanizado y las cajas eléctricas se fijan con soportes metálicos. Mantén 15–20 cm de distancia al fijar la base.',
      },
      {
        title: 'Verifica con pausa y barrido inverso',
        body: 'Si salta una alerta, pausa o termina la pasada y barre de vuelta desde el lado contrario. Los tornillos reales se repiten justo en la misma marca de cinta.',
      },
    ],
    checklist: [
      'Quita fundas, anillos magnéticos y correas de reloj cercanas al teléfono',
      'Cuidado con radiadores, soportes de TV e imanes de altavoces al otro lado de la pared',
      'Comprueba dos veces que se repite antes de marcar con lápiz',
    ],
    faqs: [
      {
        q: '¿Por qué se paró la alarma al pausar o cambiar de pestaña?',
        a: 'Está hecho así: StudFinder congela la pantalla y cancela avisos hápticos y sonoros al pausar o pasar a segundo plano, y exige datos nuevos al reanudar.',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: 'Nivel de burbuja • Alineación',
    shortTitle: 'Nivel de burbuja de dos ejes',
    title: 'Nivel de dos ejes: baldas, marcos y muebles',
    excerpt: 'Lee a la vez los ángulos X e Y a partir de los vectores de gravedad de Core Motion para nivelar baldas flotantes, cuadros y muebles.',
    steps: [
      {
        title: 'Coloca el iPhone plano o apoyado en su canto recto',
        body: 'Deja el teléfono sobre la superficie de la balda para nivelar en dos ejes, o apoya el canto lateral recto contra el listón de un cuadro.',
      },
      {
        title: 'Vigila los grados X/Y y la burbuja central',
        body: 'La burbuja se centra y se ilumina en verde salvia cuando ambos ejes quedan dentro de la tolerancia de nivel.',
      },
      {
        title: 'Usa una regla recta en baldas cortas',
        body: 'Si una balda es irregular o más corta que el teléfono, coloca una regla rígida sobre los soportes y apoya el iPhone encima.',
      },
    ],
    checklist: [
      'Limpia el polvo o la suciedad de la trasera antes de apoyarlo plano',
      'Comprueba si el saliente de la cámara inclina el teléfono (usa la calibración de referencia)',
      'Verifica el nivel en ambos extremos de las baldas largas',
    ],
    faqs: [
      {
        q: '¿Por qué el nivel da error si sostengo el teléfono en vertical?',
        a: 'El nivel de burbuja de dos ejes está pensado para superficies planas o casi planas. Si la orientación no es adecuada, StudFinder avisa en vez de mostrar un cero falso.',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: 'Nivel de burbuja • Calibración',
    shortTitle: 'Calibra para el saliente de cámara',
    title: 'Calibra el nivel y el saliente de la cámara',
    excerpt: 'Cómo fijar una superficie de referencia personalizada en StudFinder para que el saliente de la cámara no falsee tus medidas en baldas o mesas.',
    steps: [
      {
        title: 'Coloca el iPhone en una superficie nivelada de confianza',
        body: 'Usa un nivel de burbuja fiable o una encimera plana y comprobada. Deja el teléfono apoyado con el saliente de la cámara tocando la superficie, como lo usarías normalmente.',
      },
      {
        title: 'Toca Calibrar superficie de referencia',
        body: 'StudFinder guarda la matriz de rotación relativa o cuaternión como tu cero de referencia, compensando el leve ángulo que introduce la carcasa de la cámara.',
      },
      {
        title: 'Restaura el valor de fábrica al cambiar de funda o superficie',
        body: 'Si te pones una funda gruesa que ya aplana el saliente de la cámara, toca Restablecer para volver a la referencia de gravedad de fábrica.',
      },
    ],
    checklist: [
      'Calibra siempre con la misma funda (o sin funda) con la que vayas a medir',
      'Revisa la calibración si cambias de funda',
      'Toca Restablecer para recuperar el cero de fábrica cuando quieras',
    ],
    faqs: [
      {
        q: '¿La calibración se mantiene al cerrar la app?',
        a: 'Sí, tu calibración de referencia se guarda localmente en el dispositivo hasta que la restablezcas.',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: 'Regla • Escala física',
    shortTitle: 'Calibra la regla en pantalla',
    title: 'Calibra la regla en pantalla en cm y 1/8 in',
    excerpt: 'Mide tornillos, brocas y herrajes con precisión usando la regla desplazable de doble cara y la calibración con una regla física.',
    steps: [
      {
        title: 'Cambia entre cm y pulgadas sin perder la posición',
        body: 'StudFinder usa la conversión exacta 1 in = 25,4 mm y mantiene alineada tu posición física desplazada al cambiar de unidad.',
      },
      {
        title: 'Comprueba con una regla física o una tarjeta',
        body: 'Abre Calibración, coloca una regla real métrica o en pulgadas, o una tarjeta estándar de 85,6 mm, sobre la pantalla y ajusta el control de escala hasta que coincidan las marcas.',
      },
      {
        title: 'Desplázate hasta 100 cm para piezas más largas',
        body: 'Arrastra la regla en vertical para medir hasta 100 cm. Si recolocas un objeto largo, vuelve a alinearlo con cuidado, porque moverlo puede acumular error.',
      },
    ],
    checklist: [
      'Evita usar modos de zoom de pantalla sin recalibrar',
      'Usa la calibración con regla física en pantallas nuevas o no compatibles',
      'Alinea el borde de tornillos o brocas justo con la marca 0',
    ],
    faqs: [
      {
        q: '¿Por qué no usar simplemente UIScreen.scale?',
        a: 'La densidad de puntos por milímetro de iOS varía según el modelo de iPhone y el ajuste de zoom de pantalla. StudFinder usa especificaciones verificadas del dispositivo más calibración manual.',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: 'Ángulos • Cámara y fotos',
    shortTitle: 'Mide ángulos en fotos',
    title: 'Mide ángulos en cámara y fotos (0–180°)',
    excerpt: 'Superpone varios ángulos de 3 puntos sobre la cámara en directo, fotogramas congelados o fotos de la biblioteca, con mapeo seguro para EXIF.',
    steps: [
      {
        title: 'Coloca la cámara de frente al plano a medir',
        body: 'La distorsión por perspectiva falsea los ángulos 2D. Ponte justo delante de la balda, la barandilla o la unión de tubos antes de congelar la imagen.',
      },
      {
        title: 'Arrastra el vértice B y los extremos A y C',
        body: 'Coloca el vértice central B en la esquina y alinea los lados A y C con los dos bordes. Añade más grupos de ángulos cuando compares varias uniones.',
      },
      {
        title: 'Importa fotos sin dar acceso total a la biblioteca',
        body: 'Aunque el permiso de cámara esté desactivado, puedes elegir una foto con el selector del sistema PhotosUI: StudFinder gestiona automáticamente la orientación EXIF.',
      },
    ],
    checklist: [
      'Mantén la cámara paralela a la superficie medida para reducir el error de perspectiva',
      'Congela la imagen en directo antes de ajustar fino los vértices',
      'Recuerda que es una medida 2D sobre el plano de la imagen, no un levantamiento 3D con LiDAR',
    ],
    faqs: [
      {
        q: '¿Puedo medir un ángulo si denegué el acceso a la cámara?',
        a: 'Sí. Puedes elegir una foto de tu biblioteca con el selector del sistema, que protege tu privacidad.',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: 'Cámara con marca • Notas de obra',
    shortTitle: 'Registros con cámara con marca',
    title: 'Documenta paredes con la cámara con marca',
    excerpt: 'Estampa fecha, hora y notas personalizadas del proyecto directamente en fotos de inspección en alta resolución guardadas en tu iPhone.',
    steps: [
      {
        title: 'Añade la nota del proyecto o de la pared antes de disparar',
        body: 'Escribe una nota rápida como «Pared oeste del salón – montantes cada 40 cm» para que el contexto quede integrado en la foto.',
      },
      {
        title: 'Dispara y revisa la vista previa a resolución completa',
        body: 'StudFinder captura con AVFoundation a la resolución nativa de foto (no es una captura de pantalla) y congela la marca de tiempo al pulsar el obturador.',
      },
      {
        title: 'Guarda en Fotos o repite al instante',
        body: 'Si al guardar por primera vez hace falta permiso para la biblioteca, tu vista previa se mantiene intacta para que nunca pierdas la foto.',
      },
    ],
    checklist: [
      'Incluye un trozo de cinta o una regla en el encuadre como escala visual',
      'Escribe notas claras de pared y habitación antes de disparar',
      'Revisa la vista previa antes de guardar en Fotos',
    ],
    faqs: [
      {
        q: '¿Guarda StudFinder una galería en la nube con mis fotos?',
        a: 'No. Las fotos se procesan en el dispositivo y solo se guardan en la biblioteca de tu iPhone cuando tocas Guardar.',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: 'Cámara con marca • Privacidad',
    shortTitle: 'Privacidad de la marca de ubicación',
    title: 'Marcas de ubicación opcionales y privacidad',
    excerpt: 'Por qué las marcas de ubicación vienen desactivadas, cómo funciona la geocodificación inversa de Apple y cómo controlar qué sale en fotos compartidas.',
    steps: [
      {
        title: 'Activa la ubicación solo cuando necesites la dirección de la obra',
        body: 'Por defecto, la ubicación está totalmente desactivada. Actívala en la cámara con marca solo cuando quieras estampar una dirección en las fotos de obra.',
      },
      {
        title: 'Entiende cómo funciona la búsqueda de dirección',
        body: 'Al activarla, iOS pide tus coordenadas actuales y usa el servicio de geocodificación inversa de Apple para convertirlas en una dirección legible.',
      },
      {
        title: 'Revisa bien antes de compartir en público',
        body: 'Las fotos guardadas llevan la marca de texto visible que elegiste. Revisa cualquier dirección estampada antes de publicar fotos en internet.',
      },
    ],
    checklist: [
      'Deja la ubicación desactivada en proyectos de bricolaje en casa',
      'Revisa las fotos guardadas por si llevan dirección antes de compartirlas',
      'Gestiona los permisos cuando quieras en Ajustes de iOS → StudFinder',
    ],
    faqs: [
      {
        q: '¿Puedo hacer fotos con marca si deniego el permiso de ubicación?',
        a: 'Sí. Denegar o desactivar la ubicación solo omite la línea de dirección; las marcas de tiempo y las notas personalizadas siguen funcionando con normalidad.',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: 'Seguridad • Comparativa',
    shortTitle: 'iPhone frente a detector profesional',
    title: 'iPhone frente a un detector de montantes pro',
    excerpt: 'Comparativa honesta de lo que puede hacer el magnetómetro integrado del iPhone frente a los detectores electrónicos de paredes específicos.',
    steps: [
      {
        title: 'Entiende cómo funciona cada tecnología',
        body: 'Los detectores capacitivos específicos notan cambios en la densidad dieléctrica de la pared (madera frente a aire). El magnetómetro del iPhone nota cambios de flujo magnético por tornillos de acero, clavos y montantes metálicos.',
      },
      {
        title: 'Dónde brilla StudFinder',
        body: 'Como siempre lo llevas en el bolsillo junto a un nivel de burbuja, una regla calibrada, una herramienta de ángulos y una cámara con marca, StudFinder es ideal para colgar baldas rápido, comprobar tornillos y documentar en obra.',
      },
      {
        title: 'Cuándo recurrir a un escáner profesional específico',
        body: 'Antes de anclajes pesados, de cortar paredes ciegas o de taladrar cerca de cocinas, baños y cuadros eléctricos, usa un escáner multisensor específico que detecte cables con corriente y tuberías no metálicas.',
      },
    ],
    checklist: [
      'Usa StudFinder para localizar rápido tornillos de pladur y estructura de acero',
      'No te fíes solo de una app de móvil para la seguridad eléctrica o de fontanería',
      'Combínalo con una revisión visual de enchufes, rodapiés y aparatos de fontanería',
    ],
    faqs: [
      {
        q: '¿Puede una mejora de pago hacer que el iPhone detecte madera o profundidad?',
        a: 'No. La física del hardware no la cambia el software. StudFinder Plus quita los anuncios y desbloquea sesiones ilimitadas y estilos de marca: nunca promete detectar madera ni mayor profundidad por arte de magia.',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: 'Seguridad • Antes de taladrar',
    shortTitle: 'Seguridad antes de taladrar',
    title: 'Antes de taladrar: cables, tuberías y paredes',
    excerpt: 'Hábitos de seguridad esenciales antes de taladrar en pladur, yeso o mampostería: qué puede comprobar un móvil y qué exige herramientas profesionales.',
    steps: [
      {
        title: 'Localiza enchufes, interruptores y fontanería cercanos',
        body: 'Los cables eléctricos y las tuberías de agua suelen ir en vertical u horizontal desde enchufes, interruptores, lavabos y radiadores. Evita taladrar justo en su línea.',
      },
      {
        title: 'Comprueba que la separación entre montantes es regular',
        body: 'En la estructura estándar, los montantes van cada 16 in (40,6 cm) o 24 in (61 cm) entre centros. Confirmar varias líneas de tornillos a intervalos regulares da más confianza.',
      },
      {
        title: 'Usa un taladro piloto y el EPI adecuado',
        body: 'Ante cualquier duda, usa un detector específico de corriente y tuberías, ponte protección ocular y prueba con cuidado con un agujero piloto poco profundo.',
      },
    ],
    checklist: [
      'Revisa ambos lados de la pared en busca de enchufes, cuadros y fontanería',
      'Verifica la alineación vertical de los tornillos con al menos dos o tres puntos',
      'Usa equipos específicos de detección de corriente y tuberías en paredes críticas o ciegas',
    ],
    faqs: [
      {
        q: '¿Por qué incluye StudFinder este aviso?',
        a: 'Porque la seguridad importa más que el marketing. Ser transparentes sobre lo que el magnetómetro de un móvil puede y no puede detectar ayuda a evitar errores de taladrado caros o peligrosos.',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: 'Detector • Soporte de TV',
    shortTitle: 'Montantes para colgar la TV',
    title: 'Montantes para TV sin detector de montantes',
    excerpt:
      '¿Sin detector en casa? Usa el magnetómetro del iPhone para seguir los tornillos, confirmar la separación y marcar los agujeros del soporte de TV.',
    steps: [
      {
        title: 'Marca el soporte y localiza los enchufes',
        body: 'Delimita con cinta de pintor el contorno de la placa de pared y anota cada enchufe o interruptor. El cableado suele subir y bajar en vertical desde los enchufes, así que aleja los pernos de esas líneas y revisa si al otro lado de la pared hay fontanería.',
      },
      {
        title: 'Calibra y escanea en horizontal a dos alturas',
        body: 'Quita la funda MagSafe, apoya el teléfono plano en una zona tranquila durante 1–2 segundos para fijar la base y deslízalo despacio por el área marcada. Repite unos 30 cm más arriba o más abajo: en un montante real, los picos magnéticos aparecen en las mismas posiciones horizontales en ambas pasadas.',
      },
      {
        title: 'Sigue cada columna de tornillos y mide la separación',
        body: 'En cada pico, escanea en vertical para confirmar una columna de tornillos separados unos 20–40 cm y marca la línea con cinta. Mide entre dos líneas confirmadas: muchas viviendas separan los montantes 16 in (406 mm) y algunas 24 in, así que una medida coincidente es una prueba sólida de que hallaste estructura real.',
      },
      {
        title: 'Alinea los agujeros, nivela y taladra pilotos',
        body: 'Elige los agujeros de la placa que caigan sobre tus líneas confirmadas, nivela la placa con el nivel de dos ejes y taladra los agujeros piloto como indica el fabricante del soporte. Si la broca no muerde madera, detente y vuelve a escanear en lugar de forzar el perno.',
      },
    ],
    checklist: [
      'Confirma al menos dos líneas de montante antes de elegir agujeros',
      'Mantén los pernos fuera de las verticales de los enchufes',
      'Un pico magnético marca un tornillo, no garantiza el centro del montante',
      'Si el soporte exige montantes, no sustituyas con tacos para yeso',
    ],
    faqs: [
      {
        q: '¿Puede un iPhone sustituir a un detector de montantes para la TV?',
        a: 'Puede ayudarte a encontrar las columnas de tornillos que revelan los montantes, lo que a menudo basta para planificar los pernos. No detecta directamente madera, cables con corriente ni tuberías, así que con una TV pesada o una pared dudosa, confirma con un detector dedicado o un profesional antes de taladrar.',
      },
      {
        q: '¿Y si solo encuentro un montante tras la posición de la TV?',
        a: 'Desplaza la TV de lado para que la placa abarque dos montantes, o usa una placa ancha pensada para un solo montante o montaje descentrado. Un montante más tacos de yeso solo es opción si los fabricantes del soporte y de los tacos garantizan ese montaje para el peso de tu TV.',
      },
      {
        q: 'La señal es continua en vez de picos separados. ¿Qué significa?',
        a: 'Una señal magnética continua a lo largo de una vertical suele indicar un montante de acero, no tornillos en madera. Los montantes metálicos necesitan fijaciones y tacos aptos para estructura metálica; los tirafondos para madera no son el herraje adecuado.',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: 'Cámara con marca • Inspección de alquiler',
    shortTitle: 'Fotos de inspección al mudarte',
    title: "Fotos de alquiler: fecha y hora por cuarto",
    excerpt: 'Fotografía los daños existentes antes de meter los muebles. La fecha y una nota por cuarto en cada foto facilitan mucho la charla sobre la fianza al salir.',
    steps: [
      { title: 'Empieza con los cuartos vacíos, una foto general por pared', body: 'Antes de meter muebles, fotografía desde cada esquina todas las paredes, el suelo, las ventanas y los electrodomésticos fijos. Las fotos generales prueban el estado global; solo con primeros planos no sabrás de qué cuarto era cada daño meses después.' },
      { title: 'Acércate a cada marca que encuentres', body: 'Fotografía de cerca grietas, manchas, agujeros de clavos, azulejos rotos y suelos rayados, y anota el cuarto y la pared, por ejemplo «Sala, pared de la ventana, grieta junto al marco». Una nota en la foto vale más que adivinar el nombre del archivo meses después.' },
      { title: 'Fecha y hora activadas; la ubicación, tú decides', body: 'La marca de fecha y hora registra cuándo se tomó cada foto, sobre la propia imagen. La marca con la dirección es opcional y viene desactivada: actívala solo si te conviene compartir la dirección en fotos que puedas enviar al propietario o la agencia.' },
      { title: 'Envía el set el mismo día y guarda los originales', body: 'Envía las fotos por correo o mensaje al propietario o la agencia el día de la mudanza, para que exista una copia fechada fuera de tu teléfono. Guarda los originales sin editar en tu fototeca con copia de seguridad, sin filtros ni recortes.' },
    ],
    checklist: ['Foto general de cada pared antes de los muebles', 'Primer plano y nota de cuarto por cada grieta, mancha o agujero', 'Fecha y hora activadas; ubicación solo si quieres mostrar la dirección', 'Envía el set al propietario o la agencia el mismo día'],
    faqs: [
      { q: '¿Las fotos con fecha garantizan recuperar la fianza?', a: 'Ninguna foto lo garantiza. Las fotos fechadas de la entrada solo hacen mucho más fácil mostrar qué daños ya existían y cuándo los registraste; el contrato y las normas locales deciden la fianza.' },
      { q: '¿Debo activar la marca de ubicación en un alquiler?', a: 'Es opcional y viene desactivada. Puede vincular las fotos a la dirección, pero también imprime esa dirección en cada imagen que compartas, así que muchos inquilinos la dejan apagada y usan la fecha con notas por cuarto.' },
      { q: '¿Y si encuentro un daño días después de mudarme?', a: 'Fotografíalo en cuanto lo notes, con la fecha activada y una nota de dónde está, y avisa por escrito al propietario o la agencia ese mismo día para que el registro quede cerca de la mudanza.' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: 'Detector • Madera recuperada',
    shortTitle: 'Clavos ocultos en madera vieja',
    title: 'Encuentra clavos ocultos en madera recuperada',
    excerpt: 'Escanea madera de palés y vigas viejas con el magnetómetro del iPhone antes de lijar o serrar, y marca cada clavo.',
    steps: [
      { title: 'Limpia la tabla y mira primero', body: 'Cepilla la suciedad y revisa ambas caras y los cantos: cabezas de clavo, manchas de óxido y agujeros tapados. Lo visible lo caza el ojo; el magnetómetro es para lo enterrado, roto o bajo la pintura.' },
      { title: 'Quita la funda magnética y calibra fuera de la tabla', body: 'Retira la funda MagSafe o el soporte magnético y mantén el iPhone plano, lejos de la tabla y las herramientas, durante 1–2 segundos para que StudFinder fije una base limpia.' },
      { title: 'Barre en rejilla lenta por ambas caras', body: 'Desliza el teléfono plano sobre la tabla en pasadas solapadas, dale la vuelta y repite. Un clavo enterrado aparece como un pico local de ΔµT; márcalo con tiza o cinta y anota qué cara leyó más fuerte: suele ser la más cercana al metal.' },
      { title: 'Extrae o hunde cada marca y reescanea', body: 'Saca cada clavo marcado o húndelo bajo la superficie y escanea la tabla entera otra vez. La segunda pasada caza puntas rotas que la primera enmascaró; solo un reescaneo limpio deja la tabla lista para lijar o serrar.' },
    ],
    checklist: ['Revisión visual: cabezas, óxido, agujeros, cantos', 'Sin funda MagSafe; base lejos de tabla y herramientas', 'Rejilla lenta en ambas caras, marca cada pico', 'Extrae o hunde, reescanea y luego trabaja'],
    faqs: [
      { q: '¿Qué metales no detecta el magnetómetro del iPhone?', a: 'Reacciona al metal ferromagnético: clavos de hierro y la mayoría de tornillos de acero. El aluminio, el cobre y el latón no alteran el campo, y algunos tornillos inoxidables apenas registran, así que un escaneo tranquilo no prueba que no haya metal.' },
      { q: '¿A qué profundidad encuentra una punta rota?', a: 'No hay una profundidad fija: la señal cae rápido con la distancia, por eso importa escanear ambas caras. Una punta cerca de la cara trasera puede apenas registrarse desde el frente y verse clara por detrás.' },
      { q: 'Si el escaneo sale limpio, ¿puedo saltarme la revisión visual?', a: 'No. El escaneo es una segunda capa, no una garantía. Usa gafas de protección al lijar y serrar, y para si la hoja o la banda toca algo inesperado.' },
    ],
  },
};

const DE_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: 'Detektor • Wand-Scan',
    shortTitle: 'Ständer mit iPhone finden',
    title: 'Ständer mit iPhone-Magnetometer finden',
    excerpt: 'Schritt für Schritt Trockenbau-Schrauben, Nägel und Metallständer per Core Motion Magnetfeld finden – ohne Fehlspitzen.',
    steps: [
      {
        title: 'MagSafe-Hüllen und Magnet-Zubehör abnehmen',
        body: 'MagSafe-Ringe, Magnet-Wallets und Metallplatten sitzen wenige Millimeter neben dem iPhone-Magnetometer und verfälschen die Werte. Nimm jede magnetische Hülle ab, bevor du den Detektor öffnest.',
      },
      {
        title: 'Flach an ruhiger Wandstelle 1–2 Sekunden halten',
        body: 'Halte das iPhone parallel zum Gipskarton an einer ruhigen Stelle, damit StudFinder bei rund 50 Hz eine stabile Median-Baseline und eine robuste Rauschgrenze berechnen kann, bevor du losziehst.',
      },
      {
        title: 'Langsam wischen und ΔµT plus Balken beobachten',
        body: 'Gleite gleichmäßig waagerecht über die Wand. Steigt ΔµT über die Hysterese-Schwelle, markiere die Stelle leicht mit Malerkrepp und scanne danach senkrecht, ob Schrauben entlang eines Ständers liegen.',
      },
    ],
    checklist: [
      'MagSafe-Hüllen, Pop-Sockets und Magnet-Halterungen entfernen',
      'Das Stabilisierungsfenster von 1–2 Sekunden abwarten',
      'Jeden Peak aus Gegenrichtung und senkrecht gegenprüfen',
      'Merke: Magnet-Peaks zeigen Metall-Befestiger, nicht das Holz selbst',
    ],
    faqs: [
      {
        q: 'Warum liegen die Peaks als einzelne Punkte auf einer senkrechten Linie?',
        a: 'Bei Holz-Ständerwerk im Trockenbau reagiert das Magnetometer auf die Stahlschrauben im Gipskarton, die alle 20–40 cm senkrecht entlang des Holzständers sitzen.',
      },
      {
        q: 'Ist Bohren an einem Magnet-Peak automatisch sicher?',
        a: 'Nein. Prüfe immer mit einem eigenen Leitungssucher nach, wenn Stromleitungen, Rohre oder Baustahl in der Wand sein könnten.',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: 'Detektor • Signalverarbeitung',
    shortTitle: 'Baseline und Rauschen kalibrieren',
    title: 'Magnetfeld-Baseline richtig kalibrieren',
    excerpt: 'Warum StudFinder iOS-Systemkalibrierung und Vor-Ort-Baseline trennt – und wann du beim Scannen auf „Re-Zero“ tippen solltest.',
    steps: [
      {
        title: 'Erdmagnetfeld und ΔµT verstehen',
        body: 'Das Erdmagnetfeld liegt je nach Ort typischerweise bei 25–65 µT. StudFinder friert diesen Hintergrund als baselineM ein und verfolgt das vorzeichenbehaftete ΔµT = gefiltert(M) − baselineM.',
      },
      {
        title: 'Ausrichtung beim Baseline-Setzen ruhig halten',
        body: 'Drehst du das iPhone, ändert sich, wie Geräte-Bias und Umgebungsfeld zusammenwirken. Halte es beim Stabilisieren flach und in gleicher Ausrichtung an der Wand.',
      },
      {
        title: '„Re-Zero“ bei neuer Wand oder neuem Raum',
        body: 'Heizkörper, Stahlzargen und große Geräte verschieben das Umgebungsfeld. Tippe auf „Re-Zero“, sobald du die Wand wechselst oder anhaltenden Drift siehst.',
      },
    ],
    checklist: [
      'Abseits von Großgeräten und Metall-Eckschienen stabilisieren',
      'Das iPhone während des Wischens nicht drehen',
      'Auf „Re-Zero“ tippen, wenn die Baseline direkt auf einer versteckten Schraube landet',
    ],
    faqs: [
      {
        q: 'Was tun, wenn iOS eine Kompass-Kalibrierung verlangt?',
        a: 'Die Systemkalibrierung steuert iOS Core Motion. Meldet der Sensor geringe Genauigkeit oder Störungen, tritt von Metallmöbeln weg und bewege das iPhone sanft in einer Acht.',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: 'Detektor • Wandtypen',
    shortTitle: 'Metallständer oder nur Schrauben?',
    title: 'Schrauben, Nägel, Metallständer erkennen',
    excerpt: 'So unterscheidest du ein durchgehendes Metallständer-Profil von einzelnen Gipskarton-Schrauben im Holzständerwerk – und warum Mauerwerk anders reagiert.',
    steps: [
      {
        title: 'Bei Holzständern: Kette einzelner Peaks suchen',
        body: 'Gipskarton auf Holzständern wird etwa alle 30 cm verschraubt. Beim senkrechten Scannen siehst du periodische Spitzen, dazwischen ruhige Abschnitte.',
      },
      {
        title: 'Bei Metallständern: durchgehendes Signal erkennen',
        body: 'Gewerbliche oder moderne Trennwände mit verzinkten C-Profilen aus Stahl erzeugen eine anhaltende Magnetfeld-Anomalie entlang der gesamten Ständerlinie, rauf und runter.',
      },
      {
        title: 'Putz, Fliesen und dicke Beplankung einrechnen',
        body: 'Die Magnetfeldstärke fällt mit dem Abstand schnell ab. Dicker Putz, Latten oder Fliesen schwächen das Schraubensignal im Vergleich zu normalem 12 mm Gipskarton deutlich.',
      },
    ],
    checklist: [
      'Senkrecht 40–60 cm nachziehen, um einzelnen Nagel von Ständerlinie zu trennen',
      'Hinter Fliesen oder dicker Holzbeplankung schwächere Signale erwarten',
      'Durchgehendes Signal nie ohne Blick auf nahe Steckdosen als Metallständer werten',
    ],
    faqs: [
      {
        q: 'Erkennt StudFinder auch Aluminium oder Kupfer ohne Eisenanteil?',
        a: 'Nein. Aluminium, Kupfer, Holz und PVC sind nicht ferromagnetisch und erzeugen keine starken statischen Magnetfeld-Anomalien.',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: 'Detektor • Genauigkeit',
    shortTitle: 'Fehlalarme vermeiden',
    title: 'Fehlalarme: MagSafe und Eckschutzschienen',
    excerpt: 'Typische Magnet-Störquellen zu Hause und wie Pause, Cooldown und Gegen-Scan im StudFinder-Workflow sie herausfiltern.',
    steps: [
      {
        title: 'Magnetisches Handy-Zubehör zuerst abnehmen',
        body: 'Schon ein dünner Magnetring in der Hülle kann hunderte µT Offset erzeugen. Nimm ihn vor dem Scannen ab.',
      },
      {
        title: 'Abstand zu Eckschutzschienen und Dosen halten',
        body: 'Trockenbau-Ecken haben oft verzinkte Eckschutzschienen aus Stahl, Gerätedosen sitzen auf Metallbügeln. Halte beim Setzen der Baseline 15–20 cm Abstand.',
      },
      {
        title: 'Mit Pause und Gegen-Scan verifizieren',
        body: 'Löst ein Alarm aus, pausiere oder beende den Durchgang und wische dann von der Gegenseite zurück. Echte Befestiger wiederholen sich exakt an derselben Krepp-Markierung.',
      },
    ],
    checklist: [
      'Magnetische Hüllen, Ringe und Uhrenarmbänder nahe am iPhone entfernen',
      'Auf Heizkörper, TV-Halterungen und Lautsprecher-Magnete hinter der Wand achten',
      'Wiederholbarkeit zweimal prüfen, bevor du mit Bleistift markierst',
    ],
    faqs: [
      {
        q: 'Warum stoppte der Alarm beim Pausieren oder Tab-Wechsel?',
        a: 'So gewollt: StudFinder friert die Anzeige ein und bricht Vibrations- und Ton-Alarme bei Pause oder Hintergrund ab – beim Fortsetzen sind frische Daten nötig.',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: 'Wasserwaage • Ausrichtung',
    shortTitle: 'Zweiachs-Wasserwaage',
    title: 'Zweiachs-Wasserwaage: Regale und Bilder',
    excerpt: 'X- und Y-Neigung gleichzeitig aus den Core Motion Schwerkraft-Vektoren ablesen – für schwebende Regale, Bilderrahmen und Möbel.',
    steps: [
      {
        title: 'iPhone flach oder an gerader Kante anlegen',
        body: 'Lege das iPhone für die Zweiachs-Messung flach auf das Regalbrett oder mit der geraden Seitenkante an die Bilderrahmen-Schiene.',
      },
      {
        title: 'X/Y-Grad und mittlere Blase im Blick behalten',
        body: 'Die Blase zentriert sich und leuchtet salbeigrün, sobald beide Achsen innerhalb der Level-Toleranz liegen.',
      },
      {
        title: 'Bei kurzen Regalen ein Richtscheit nutzen',
        body: 'Ist ein Regal uneben oder kürzer als das iPhone, lege ein steifes Richtscheit über die Halterungen und setze das iPhone darauf ab.',
      },
    ],
    checklist: [
      'Staub und Krümel vor dem flachen Auflegen von der Rückseite wischen',
      'Prüfen, ob die Kamera-Erhebung das iPhone kippt (Referenz-Kalibrierung nutzen)',
      'Bei langen Regalen an beiden Enden das Level kontrollieren',
    ],
    faqs: [
      {
        q: 'Warum zeigt die Wasserwaage einen Fehler, wenn ich das iPhone aufrecht halte?',
        a: 'Die Zweiachs-Blase ist für flache oder fast flache Auflage gedacht. Passt die Gerätehaltung nicht, warnt StudFinder, statt falsche Nullwerte zu zeigen.',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: 'Wasserwaage • Kalibrierung',
    shortTitle: 'Trotz Kamera-Erhebung kalibrieren',
    title: 'iPhone-Wasserwaage trotz Kamera kalibrieren',
    excerpt: 'So legst du in StudFinder eine eigene Referenzfläche fest, damit die Kamera-Erhebung Regal- und Tischmessungen nie mehr verfälscht.',
    steps: [
      {
        title: 'iPhone auf bekanntermaßen ebene Fläche legen',
        body: 'Nutze eine geprüfte Wasserwaage oder eine flache, verifizierte Arbeitsplatte. Lass das iPhone so aufliegen, dass die Kamera-Erhebung die Fläche wie üblich berührt.',
      },
      {
        title: 'Auf „Referenzfläche kalibrieren“ tippen',
        body: 'StudFinder speichert die relative Rotationsmatrix bzw. das Quaternion als deine Null-Referenz und gleicht den kleinen Winkel durch das Kamera-Gehäuse aus.',
      },
      {
        title: 'Bei Hüllen- oder Flächenwechsel zurücksetzen',
        body: 'Trägst du eine dicke Schutzhülle, die die Kamera-Erhebung schon ausgleicht, tippe auf Zurücksetzen, um zur werkseitigen Schwerkraft-Referenz zurückzukehren.',
      },
    ],
    checklist: [
      'Immer in dem Hüllen-Zustand kalibrieren, in dem du auch misst (mit oder ohne Hülle)',
      'Kalibrierung nach Hüllenwechsel erneut prüfen',
      'Mit Zurücksetzen jederzeit die Werks-Null wiederherstellen',
    ],
    faqs: [
      {
        q: 'Bleibt die Kalibrierung nach dem Schließen der App erhalten?',
        a: 'Ja, deine Referenz-Kalibrierung bleibt lokal auf dem Gerät gespeichert, bis du sie zurücksetzt.',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: 'Lineal • Maßstab',
    shortTitle: 'Bildschirm-Lineal kalibrieren',
    title: 'Bildschirm-Lineal kalibrieren (cm, Zoll)',
    excerpt: 'Schrauben, Bohrer und Kleinteile exakt messen – mit scrollbar beidseitigem Lineal, mm- und 1/8-in-Teilung und physischer Kalibrierung.',
    steps: [
      {
        title: 'Nahtlos zwischen cm und Zoll wechseln',
        body: 'StudFinder rechnet exakt mit 1 in = 25,4 mm und hält deine gescrollte physische Position beim Umschalten der Einheit ausgerichtet.',
      },
      {
        title: 'Mit echtem Lineal oder Karte gegenprüfen',
        body: 'Öffne die Kalibrierung, lege ein echtes metrisches oder Zoll-Lineal oder eine Standardkarte mit 85,6 mm auf den Bildschirm und stelle den Skalen-Regler nach, bis die Striche decken.',
      },
      {
        title: 'Für längere Teile bis 100 cm scrollen',
        body: 'Ziehe das Lineal senkrecht, um bis zu 0–100 cm zu messen. Richte lange Objekte nach dem Verschieben sorgfältig neu aus, sonst summiert sich der Fehler.',
      },
    ],
    checklist: [
      'Anzeige-Zoom-Modi ohne Neukalibrierung vermeiden',
      'Bei neuen oder nicht unterstützten Bildschirmgrößen die physische Kalibrierung nutzen',
      'Kante von Schrauben oder Bohrern direkt an der 0-Marke anlegen',
    ],
    faqs: [
      {
        q: 'Warum nicht einfach UIScreen.scale nutzen?',
        a: 'Die Punkt-zu-Millimeter-Dichte von iOS variiert je nach iPhone-Modell und Anzeige-Zoom. StudFinder nutzt verifizierte Gerätewerte plus manuelle Kalibrierung.',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: 'Winkelmesser • Kamera und Fotos',
    shortTitle: 'Winkel in Fotos messen',
    title: 'Winkel in Kamera und Fotos messen (0–180°)',
    excerpt: 'Mehrere 3-Punkt-Winkel über Live-Kamera, Standbild oder Fotos legen – mit EXIF-sicherer Koordinaten-Zuordnung.',
    steps: [
      {
        title: 'Kamera rechtwinklig zur Zielebene halten',
        body: 'Perspektiv-Verzerrung verfälscht 2D-Winkel. Stelle dich direkt vor Regal, Treppengeländer oder Rohrverbindung, bevor du das Bild einfrierst.',
      },
      {
        title: 'Scheitel B und Endpunkte A und C ziehen',
        body: 'Setze den mittleren Scheitel B an die Ecke und richte die Schenkel A und C an den beiden Kanten aus. Lege weitere Winkelgruppen an, um mehrere Verbindungen zu vergleichen.',
      },
      {
        title: 'Fotos ohne vollen Bibliotheks-Zugriff laden',
        body: 'Auch bei ausgeschalteter Kamera-Erlaubnis wählst du ein Foto über den systemeigenen PhotosUI-Picker – StudFinder behandelt die EXIF-Ausrichtung automatisch.',
      },
    ],
    checklist: [
      'Kamera parallel zur Messfläche halten, um Perspektiv-Fehler klein zu halten',
      'Live-Bild einfrieren, bevor du Scheitelpunkte fein justierst',
      'Merke: Das ist eine 2D-Messung in der Bildebene, keine 3D-LiDAR-Vermessung',
    ],
    faqs: [
      {
        q: 'Kann ich messen, wenn ich den Kamera-Zugriff verweigert habe?',
        a: 'Ja. Du kannst weiterhin ein Foto aus deiner Fotobibliothek über den datenschutzfreundlichen System-Picker wählen.',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: 'Wasserzeichen-Kamera • Einsatznotizen',
    shortTitle: 'Wasserzeichen-Kamera für Logs',
    title: 'Wand-Scans mit Wasserzeichen dokumentieren',
    excerpt: 'Datum, Uhrzeit und eigene Projekt-Notizen direkt auf hochauflösende Prüf-Fotos stempeln – lokal auf dem iPhone gespeichert.',
    steps: [
      {
        title: 'Projekt- oder Wand-Notiz vor dem Foto eintragen',
        body: 'Tippe eine kurze Notiz wie „Wohnzimmer Westwand – 40 cm Ständerabstand“, damit der Kontext fest im Foto eingebrannt ist.',
      },
      {
        title: 'Auslösen und Vorschau in voller Auflösung prüfen',
        body: 'StudFinder nimmt per AVFoundation in nativer Foto-Auflösung auf (kein Screenshot) und friert den Zeitstempel beim Auslösen ein.',
      },
      {
        title: 'In Fotos sichern oder sofort neu aufnehmen',
        body: 'Wird beim ersten Speichern die Fotobibliothek-Erlaubnis gebraucht, bleibt deine Vorschau erhalten – du verlierst den Schuss nicht.',
      },
    ],
    checklist: [
      'Ein Stück Krepp oder Lineal als Maßstab mit ins Bild legen',
      'Klare Wand- und Raum-Notizen vor dem Auslösen schreiben',
      'Vorschau vor dem Speichern in Fotos prüfen',
    ],
    faqs: [
      {
        q: 'Führt StudFinder eine Cloud-Galerie meiner Fotos?',
        a: 'Nein. Fotos werden auf dem Gerät verarbeitet und nur in deine iPhone-Fotobibliothek gespeichert, wenn du auf Speichern tippst.',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: 'Wasserzeichen-Kamera • Datenschutz',
    shortTitle: 'Standort-Wasserzeichen und Privatsphäre',
    title: 'Standort-Wasserzeichen und Datenschutz',
    excerpt: 'Warum Standort-Wasserzeichen standardmäßig aus sind, wie Apples Rückwärts-Geocodierung läuft und was auf geteilten Fotos landet.',
    steps: [
      {
        title: 'Standort nur aktivieren, wenn die Adresse aufs Foto soll',
        body: 'Standardmäßig ist der Standort komplett aus. Schalte ihn in der Wasserzeichen-Kamera nur ein, wenn eine Adresse auf Baustellen-Fotos gestempelt werden soll.',
      },
      {
        title: 'Verstehen, wie die Adress-Suche läuft',
        body: 'Ist sie aktiv, fragt iOS deine aktuellen Koordinaten ab und wandelt sie per Apple Rückwärts-Geocodierung in eine lesbare Adresse um.',
      },
      {
        title: 'Vor dem öffentlichen Teilen doppelt prüfen',
        body: 'Gespeicherte Fotos tragen das sichtbare Text-Wasserzeichen, das du gewählt hast. Prüfe jeden Adress-Stempel, bevor du Fotos online postest.',
      },
    ],
    checklist: [
      'Standort bei privaten DIY-Projekten aus lassen',
      'Gespeicherte Fotos vor dem Teilen auf Adress-Stempel prüfen',
      'Berechtigungen jederzeit unter iOS Einstellungen → StudFinder verwalten',
    ],
    faqs: [
      {
        q: 'Kann ich Wasserzeichen-Fotos auch ohne Standort-Erlaubnis machen?',
        a: 'Ja. Verweigerter oder ausgeschalteter Standort lässt nur die Adresszeile weg; Zeitstempel und eigene Notizen funktionieren normal weiter.',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: 'Sicherheit • Vergleich',
    shortTitle: 'iPhone oder Profi-Leitungssucher?',
    title: 'iPhone-Magnetometer vs. Leitungssucher',
    excerpt: 'Ehrlicher Vergleich: Was das eingebaute iPhone-Magnetometer kann – und was ein eigener elektronischer Leitungssucher leistet.',
    steps: [
      {
        title: 'Wissen, wie jede Technik arbeitet',
        body: 'Eigene kapazitive Ständer-Sucher spüren Dichte-Änderungen der Wand (Holz gegenüber Luft). Ein iPhone-Magnetometer spürt Magnetfluss-Änderungen durch Stahlschrauben, Nägel und Metallständer.',
      },
      {
        title: 'Wo StudFinder seine Stärken hat',
        body: 'Weil es immer in der Tasche steckt – samt Wasserwaage, kalibriertem Lineal, Winkel-Werkzeug und Wasserzeichen-Kamera – eignet sich StudFinder ideal für schnelles Regal-Aufhängen, Befestiger-Checks und Dokumentation vor Ort.',
      },
      {
        title: 'Wann der Profi-Scanner dran ist',
        body: 'Vor schweren Verankerungen, Schnitten in unbekannte Wände oder Bohren nahe Küchen, Bädern und Verteilerkästen nutze einen eigenen Multi-Sensor-Scanner, der stromführende Leitungen und nicht-metallische Rohre prüft.',
      },
    ],
    checklist: [
      'Mit StudFinder Gipskarton-Schrauben und Stahl-Ständerwerk schnell orten',
      'Sich für Strom- und Rohr-Sicherheit nie allein auf eine Handy-App verlassen',
      'Mit Sichtprüfung von Steckdosen, Fußleisten und Sanitär-Anschlüssen kombinieren',
    ],
    faqs: [
      {
        q: 'Kann ein Kauf-Upgrade Holz- oder Tiefen-Erkennung freischalten?',
        a: 'Nein. Hardware-Physik lässt sich per Software nicht ändern. StudFinder Plus entfernt Werbung und schaltet unbegrenzte Sitzungen und Wasserzeichen-Stile frei – verspricht aber nie Tiefen- oder Holz-Erkennungs-Zauber.',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: 'Sicherheit • Vor dem Bohren',
    shortTitle: 'Checkliste vor dem Bohren',
    title: 'Vor dem Bohren: Leitungen und Rohre prüfen',
    excerpt: 'Wichtige Sicherheits-Gewohnheiten vor dem Bohren in Gipskarton, Putz oder Mauerwerk – was ein Handy prüfen kann und was Profi-Geräte braucht.',
    steps: [
      {
        title: 'Nahe Steckdosen, Schalter und Sanitär einplanen',
        body: 'Stromkabel und Wasserrohre laufen oft senkrecht oder waagerecht von Steckdosen, Schaltern, Waschbecken und Heizkörpern aus. Bohre nicht direkt in ihrer Linie.',
      },
      {
        title: 'Ständerabstände auf Stimmigkeit prüfen',
        body: 'Im Standard-Ständerwerk sitzen die Ständer alle 16 in (40,6 cm) oder 24 in (61 cm) Mitte zu Mitte. Mehrere Schraubenlinien in regelmäßigem Abstand erhöhen die Sicherheit.',
      },
      {
        title: 'Pilotloch und Schutzausrüstung nutzen',
        body: 'Bei jedem Zweifel: eigenen AC- und Rohr-Scanner nutzen, Schutzbrille tragen und vorsichtig mit flachem Pilotloch testen.',
      },
    ],
    checklist: [
      'Beide Wandseiten auf Steckdosen, Verteiler und Sanitär prüfen',
      'Senkrechte Befestiger-Linie mit mindestens zwei bis drei Punkten verifizieren',
      'Für kritische oder unbekannte Wände eigene AC- und Rohr-Ortungsgeräte nutzen',
    ],
    faqs: [
      {
        q: 'Warum enthält StudFinder diesen Hinweis?',
        a: 'Weil Sicherheit wichtiger ist als Marketing. Offen zu sagen, was ein Smartphone-Magnetometer spüren kann und was nicht, hilft, teure oder gefährliche Bohrfehler zu vermeiden.',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: 'Detektor • TV-Wandhalterung',
    shortTitle: 'Ständer für die TV-Halterung finden',
    title: 'Ständer für TV-Halterung ohne Sucher finden',
    excerpt:
      'Kein Leitungssucher da? Mit dem iPhone-Magnetometer Schraubenreihen verfolgen, Ständerabstand prüfen und TV-Halterungslöcher sicher markieren.',
    steps: [
      {
        title: 'Halterungsfläche abkleben und Steckdosen notieren',
        body: 'Kleben Sie den Umriss der Wandplatte mit Malerkrepp ab und notieren Sie jede Steckdose und jeden Schalter an dieser Wand. Leitungen verlaufen oft senkrecht von Steckdosen, halten Sie Schrauben also von diesen Linien fern und prüfen Sie die Wandrückseite auf Sanitärinstallationen.',
      },
      {
        title: 'Baseline setzen und auf zwei Höhen waagerecht scannen',
        body: 'MagSafe-Hülle abnehmen, das Telefon 1–2 Sekunden flach an einer ruhigen Stelle halten, um die Baseline zu setzen, dann langsam über die markierte Fläche gleiten. Etwa 30 cm höher oder tiefer wiederholen: Echte Ständer zeigen die Magnetspitzen bei beiden Durchgängen an denselben waagerechten Positionen.',
      },
      {
        title: 'Jede Schraubenreihe verfolgen und Abstand messen',
        body: 'Scannen Sie an jeder Spitze senkrecht, um eine Reihe von Gipskartonschrauben im Abstand von etwa 20–40 cm zu bestätigen, und markieren Sie die Linie mit Kreppband. Messen Sie zwischen zwei bestätigten Linien: Viele Häuser haben 16 in (406 mm) Ständerabstand, manche 24 in – ein passendes Maß ist ein starkes Zeichen für echtes Ständerwerk.',
      },
      {
        title: 'Löcher auf die Linien legen, ausrichten, vorbohren',
        body: 'Wählen Sie Plattenlöcher, die auf Ihren bestätigten Ständerlinien liegen, richten Sie die Platte mit der Zweiachs-Wasserwaage aus und bohren Sie die Pilotlöcher genau nach Herstellerangabe. Beißt der Bohrer nicht ins Holz, stoppen und erneut scannen statt die Schraube zu erzwingen.',
      },
    ],
    checklist: [
      'Mindestens zwei Ständerlinien bestätigen, bevor Löcher gewählt werden',
      'Schrauben nicht auf die Senkrechten über und unter Steckdosen setzen',
      'Eine Magnetspitze markiert eine Schraube, nicht garantiert die Ständermitte',
      'Verlangt die Anleitung Ständer, keine Gipskartondübel als Ersatz nehmen',
    ],
    faqs: [
      {
        q: 'Kann ein iPhone einen Leitungssucher bei der TV-Montage ersetzen?',
        a: 'Es hilft, die Schraubenreihen zu finden, die Ständerpositionen verraten – oft genug, um Bohrlöcher zu planen. Holz, stromführende Leitungen und Rohre erkennt es nicht direkt. Bei schwerem Fernseher oder unsicherer Wand vor dem Bohren mit einem dedizierten Suchgerät oder einem Profi bestätigen.',
      },
      {
        q: 'Was, wenn hinter der TV-Position nur ein Ständer zu finden ist?',
        a: 'Verschieben Sie den Fernseher seitlich, sodass die Platte zwei Ständer überspannt, oder nutzen Sie eine breite Platte für Einzelständer- bzw. außermittige Montage. Ein Ständer plus Gipskartonanker ist nur eine Option, wenn Halterungs- und Ankerhersteller diese Montage für Ihr TV-Gewicht ausdrücklich freigeben.',
      },
      {
        q: 'Das Signal ist durchgehend statt einzelner Spitzen. Was heißt das?',
        a: 'Ein durchgehendes Magnetsignal entlang einer Senkrechten bedeutet meist einen Stahlständer statt Schrauben in Holz. Stahlständer brauchen Befestiger und Anker für Metallständerwerk; Holzschrauben mit Sechskantkopf sind nicht die richtige Hardware.',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: 'Wasserzeichen-Kamera • Wohnungsübergabe',
    shortTitle: 'Fotos zur Wohnungsübergabe',
    title: "Fotos zur Wohnungsübergabe mit Zeitstempel",
    excerpt: 'Fotografiere vorhandene Schäden, bevor Möbel hineinkommen. Zeitstempel und Raumnotiz auf jedem Foto machen die Kautionsfrage beim Auszug viel einfacher.',
    steps: [
      { title: 'Mit leeren Räumen beginnen, eine Übersicht pro Wand', body: 'Bevor Möbel hineinkommen, fotografiere aus jeder Ecke alle Wände, den Boden, Fenster und eingebaute Geräte. Übersichten belegen den Gesamtzustand; nur Nahaufnahmen zeigen Monate später nicht mehr, welcher Raum gemeint war.' },
      { title: 'Jede gefundene Spur aus der Nähe aufnehmen', body: 'Fotografiere Risse, Flecken, Nagellöcher, angeschlagene Fliesen und Kratzer im Boden aus der Nähe und notiere Raum und Wand, zum Beispiel „Wohnzimmer, Fensterwand, Riss am Rahmen“. Eine Notiz auf dem Foto schlägt Rätselraten über Dateinamen.' },
      { title: 'Zeitstempel an, Standort entscheidest du', body: 'Das Zeitstempel-Wasserzeichen hält direkt auf dem Bild fest, wann es aufgenommen wurde. Das Adress-Wasserzeichen ist optional und standardmäßig aus: Schalte es nur ein, wenn die Adresse auf Fotos für Vermieter oder Makler stehen darf.' },
      { title: 'Am selben Tag senden, Originale behalten', body: 'Sende die Fotos am Einzugstag per E-Mail oder Nachricht an Vermieter oder Makler, damit eine datierte Kopie außerhalb deines Handys existiert. Behalte die unbearbeiteten Originale mit Backup in deiner Fotomediathek, ohne Filter oder Zuschnitt.' },
    ],
    checklist: ['Übersicht jeder Wand vor den Möbeln', 'Nahaufnahme plus Raumnotiz für jeden Riss, Fleck oder jedes Loch', 'Zeitstempel an; Standort nur, wenn die Adresse sichtbar sein soll', 'Set am selben Tag an Vermieter oder Makler senden'],
    faqs: [
      { q: 'Garantieren Zeitstempel-Fotos die Kaution zurück?', a: 'Kein Foto garantiert das. Zeitgestempelte Einzugsfotos machen es nur deutlich leichter zu zeigen, welche Schäden schon da waren und wann du sie festgehalten hast; über die Kaution entscheiden Mietvertrag und örtliche Regeln.' },
      { q: 'Soll ich das Standort-Wasserzeichen für die Mietwohnung einschalten?', a: 'Es ist optional und standardmäßig aus. Es kann Fotos mit der Adresse verknüpfen, druckt diese Adresse aber auch auf jedes geteilte Bild, deshalb lassen viele Mieter es aus und nutzen Zeitstempel plus Raumnotizen.' },
      { q: 'Was, wenn ich Schäden erst Tage nach dem Einzug finde?', a: 'Fotografiere sie, sobald du sie bemerkst, mit Zeitstempel und Ortsnotiz, und melde sie Vermieter oder Makler noch am selben Tag schriftlich, damit der Nachweis nah am Einzug liegt.' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: 'Detektor • Altholz',
    shortTitle: 'Versteckte Nägel im Altholz',
    title: 'Versteckte Nägel in Altholz mit dem iPhone finden',
    excerpt: 'Paletten- und Balkenholz vor dem Schleifen oder Sägen mit dem iPhone-Magnetometer scannen und jeden Nagel markieren.',
    steps: [
      { title: 'Brett reinigen und zuerst ansehen', body: 'Schmutz abbürsten und beide Seiten plus Kanten prüfen: Nagelköpfe, Rostflecken, gefüllte Löcher. Sichtbares findet das Auge; das Magnetometer ist für Eingebettetes, Abgebrochenes oder Überlackiertes da.' },
      { title: 'Magnetische Hülle ab, Basis abseits des Bretts', body: 'MagSafe-Hülle oder Magnethalter entfernen und das iPhone 1–2 Sekunden flach und fern von Brett und Werkzeug halten, damit StudFinder eine saubere Basis setzt.' },
      { title: 'Beide Seiten langsam im Raster abfahren', body: 'Das Telefon flach in überlappenden Bahnen über das Brett gleiten lassen, wenden und wiederholen. Ein verborgener Nagel zeigt sich als lokaler ΔµT-Peak; mit Kreide oder Tape markieren und notieren, welche Seite stärker las — sie liegt meist näher am Metall.' },
      { title: 'Jede Markierung ziehen oder versenken, erneut scannen', body: 'Markierte Nägel ziehen oder unter die Oberfläche treiben, dann das ganze Brett erneut scannen. Der zweite Durchgang findet abgebrochene Spitzen, die der erste verdeckte; erst ein sauberer Rescan macht das Brett bereit für Schleifer oder Säge.' },
    ],
    checklist: ['Sichtprüfung: Köpfe, Rost, Löcher, Kanten', 'MagSafe-Hülle ab; Basis fern von Brett und Werkzeug', 'Langsames Raster auf beiden Seiten, jeden Peak markieren', 'Ziehen oder versenken, rescannen, dann arbeiten'],
    faqs: [
      { q: 'Welche Metalle übersieht das iPhone-Magnetometer?', a: 'Es reagiert auf ferromagnetisches Metall: Eisennägel und die meisten Stahlschrauben. Aluminium, Kupfer und Messing stören das Feld nicht, und manche Edelstahlschrauben registrieren nur schwach — ein ruhiger Scan beweist also kein metallfreies Brett.' },
      { q: 'Wie tief findet es eine abgebrochene Nagelspitze?', a: 'Es gibt keine feste Tiefe: Das Signal fällt mit der Entfernung schnell ab, deshalb zählen beide Seiten. Eine Spitze nahe der Rückseite meldet sich von vorn kaum und von hinten deutlich.' },
      { q: 'Kann ich die Sichtprüfung bei sauberem Scan auslassen?', a: 'Nein. Der Scan ist eine zweite Schicht, keine Garantie. Beim Schleifen und Sägen Schutzbrille tragen und stoppen, wenn Blatt oder Band auf Unerwartetes trifft.' },
    ],
  },
};

const FR_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: 'Détecteur • Scan mural',
    shortTitle: 'Trouver les montants à l\'iPhone',
    title: 'Trouver les montants avec le magnétomètre',
    excerpt: 'Technique pas à pas pour repérer vis, clous et montants métalliques grâce au champ magnétique Core Motion, sans faux pics.',
    steps: [
      {
        title: 'Retirer coques MagSafe et accessoires magnétiques',
        body: 'Anneaux MagSafe, portefeuilles magnétiques et plaques métalliques sont à quelques millimètres du magnétomètre de l\'iPhone et faussent les mesures. Enlevez toute coque magnétique avant d\'ouvrir le détecteur.',
      },
      {
        title: 'Poser à plat 1 à 2 secondes sur un coin de mur calme',
        body: 'Gardez le téléphone bien parallèle à la plaque de plâtre, dans une zone sans perturbation, pour que StudFinder calcule une base médiane et un seuil de bruit fiable avant le balayage.',
      },
      {
        title: 'Balayer lentement en surveillant ΔµT et la barre d\'intensité',
        body: 'Glissez à l\'horizontale, à vitesse régulière. Quand ΔµT dépasse le seuil d\'hystérésis, marquez le point au ruban de masquage, puis scannez à la verticale pour voir si les vis s\'alignent le long d\'un montant.',
      },
    ],
    checklist: [
      'Retirer coques MagSafe, supports magnétiques et grips collés',
      'Attendre la fin de la fenêtre de stabilisation de 1 à 2 secondes',
      'Confirmer chaque pic en rescannant en sens inverse et à la verticale',
      'Rappel : les pics magnétiques signalent des fixations métalliques, pas le bois lui-même',
    ],
    faqs: [
      {
        q: 'Pourquoi la mesure culmine-t-elle en points isolés le long d\'une verticale ?',
        a: 'Sur une cloison en plaque de plâtre sur ossature bois, le magnétomètre réagit aux vis en acier, espacées de 20–40 cm à la verticale le long du montant en bois.',
      },
      {
        q: 'Un pic magnétique garantit-il que l\'on peut percer sans risque ?',
        a: 'Non. Vérifiez toujours avec un détecteur mural dédié s\'il peut y avoir un conduit électrique, une canalisation ou un élément en acier de structure.',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: 'Détecteur • Traitement du signal',
    shortTitle: 'Base et bruit : calibration',
    title: 'Calibrer la base magnétique et le filtrage',
    excerpt: 'Pourquoi StudFinder sépare la calibration iOS de la base sur place, et quand toucher « Re-Zero » pendant un scan.',
    steps: [
      {
        title: 'Comprendre le champ terrestre ambiant et ΔµT',
        body: 'Le champ magnétique de fond de la Terre vaut en général 25–65 µT selon l\'endroit. StudFinder fige ce fond comme base (baselineM) et suit ΔµT signé = valeur filtrée (M) − baselineM.',
      },
      {
        title: 'Garder la même orientation pendant la prise de base',
        body: 'Tourner l\'iPhone modifie la façon dont le biais de l\'appareil interagit avec le champ ambiant. Gardez la même position à plat contre le mur pendant la stabilisation.',
      },
      {
        title: 'Refaire le zéro à chaque nouveau mur ou nouvelle pièce',
        body: 'Radiateurs, huisseries en acier et gros appareils électroménagers déplacent le champ ambiant. Touchez « Re-Zero » dès que vous changez de mur ou que la mesure dérive en continu.',
      },
    ],
    checklist: [
      'Se stabiliser loin des gros appareils et des cornières métalliques d\'angle',
      'Ne pas faire pivoter le téléphone en plein balayage',
      'Toucher « Re-Zero » si la base se cale juste sur une vis cachée',
    ],
    faqs: [
      {
        q: 'Que faire si iOS demande une calibration de la boussole ?',
        a: 'La calibration système est gérée par iOS Core Motion. Si le capteur signale une précision faible ou une interférence, éloignez-vous des meubles métalliques et décrivez doucement un huit avec le téléphone.',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: 'Détecteur • Types de murs',
    shortTitle: 'Montants métal ou vis isolées',
    title: 'Vis, clous et montants métalliques expliqués',
    excerpt: 'Distinguer un montant en acier continu de vis isolées sur ossature bois, et comprendre le cas du béton et de la brique.',
    steps: [
      {
        title: 'Sur bois, chercher une chaîne verticale de pics isolés',
        body: 'La plaque de plâtre sur montants bois est fixée par des vis tous les 30 cm environ. En balayant à la verticale, vous verrez des pics réguliers séparés par des zones calmes.',
      },
      {
        title: 'Sur acier, reconnaître un signal continu',
        body: 'Les cloisons modernes ou tertiaires en rails et montants C en acier galvanisé produisent une anomalie magnétique soutenue, tout le long de la ligne du montant, de haut en bas.',
      },
      {
        title: 'Tenir compte du plâtre, du carrelage et des panneaux épais',
        body: 'L\'intensité du champ magnétique chute vite avec la distance. Plâtre épais, lattis ou carrelage affaiblissent le signal des fixations, par rapport à une plaque de plâtre standard de 12 mm.',
      },
    ],
    checklist: [
      'Tracer à la verticale sur 40–60 cm pour distinguer un clou isolé d\'une ligne de montant',
      'Attendre des signaux plus faibles derrière du carrelage ou un lambris épais',
      'Ne jamais conclure à un montant en acier sur un signal continu sans vérifier les prises proches',
    ],
    faqs: [
      {
        q: 'StudFinder peut-il détecter l\'aluminium ou le cuivre non ferreux ?',
        a: 'Non. Aluminium, cuivre, bois et PVC ne sont pas ferromagnétiques et ne créent pas d\'anomalie magnétique statique nette.',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: 'Détecteur • Précision',
    shortTitle: 'Éviter les faux positifs',
    title: 'Éviter les faux pics : MagSafe et angles',
    excerpt: 'Sources fréquentes d\'interférences à la maison et méthode pause, Re-Zero et double scan pour les écarter.',
    steps: [
      {
        title: 'D\'abord, retirer tout accessoire magnétique du téléphone',
        body: 'Même un fin anneau magnétique dans une coque peut créer un décalage de plusieurs centaines de µT. Retirez-le avant de scanner.',
      },
      {
        title: 'S\'éloigner des cornières d\'angle et des boîtiers électriques',
        body: 'Les angles de plaque de plâtre cachent souvent des cornières en acier galvanisé, et les boîtiers électriques sont fixés par des pattes métalliques. Restez à 15–20 cm au moment de prendre la base.',
      },
      {
        title: 'Vérifier en pause et par un balayage retour',
        body: 'Si une alerte se déclenche, mettez en pause ou finissez le passage, puis balayez en sens inverse. Une vraie fixation se répète exactement au même repère de ruban adhésif.',
      },
    ],
    checklist: [
      'Retirer coques, anneaux magnétiques et bracelets de montre près du téléphone',
      'Attention aux radiateurs, supports TV et aimants de haut-parleurs de l\'autre côté du mur',
      'Vérifier la répétabilité deux fois avant de marquer au crayon',
    ],
    faqs: [
      {
        q: 'Pourquoi l\'alarme s\'est-elle arrêtée en pause ou en changeant d\'onglet ?',
        a: 'C\'est voulu : StudFinder fige l\'affichage et coupe les alertes haptiques et sonores en pause ou en arrière-plan, puis exige des données fraîches à la reprise.',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: 'Niveau à bulle • Alignement',
    shortTitle: 'Niveau à bulle double axe',
    title: 'Niveau double axe : étagères et cadres',
    excerpt: 'Lire les angles X et Y issus de la gravité Core Motion pour mettre de niveau étagères flottantes, cadres et meubles.',
    steps: [
      {
        title: 'Poser l\'iPhone à plat ou sur sa tranche droite',
        body: 'Posez le téléphone sur la surface de l\'étagère pour un nivellement double axe, ou appuyez sa tranche droite contre le montant d\'un cadre.',
      },
      {
        title: 'Surveiller les degrés X et Y et la bulle centrale',
        body: 'La bulle se centre et passe au vert sauge quand les deux axes entrent dans la tolérance de niveau.',
      },
      {
        title: 'Utiliser une règle rigide sur les petites étagères',
        body: 'Si l\'étagère est irrégulière ou plus courte que le téléphone, posez une règle rigide sur les équerres et placez l\'iPhone dessus.',
      },
    ],
    checklist: [
      'Essuyer poussière et débris au dos du téléphone avant de le poser à plat',
      'Vérifier si la bosse de l\'appareil photo incline le téléphone (utiliser la calibration de référence)',
      'Contrôler le niveau aux deux extrémités des longues étagères',
    ],
    faqs: [
      {
        q: 'Pourquoi le niveau affiche-t-il une erreur téléphone debout ?',
        a: 'Le niveau à bulle double axe est conçu pour une position à plat ou quasi à plat. Si l\'orientation de l\'appareil ne convient pas, StudFinder vous prévient au lieu d\'afficher un faux zéro.',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: 'Niveau à bulle • Calibration',
    shortTitle: 'Calibrer malgré la bosse photo',
    title: 'Calibrer le niveau malgré la bosse photo',
    excerpt: 'Définir une surface de référence dans StudFinder pour que la bosse de l\'appareil photo ne fausse plus vos mesures.',
    steps: [
      {
        title: 'Poser l\'iPhone sur une surface connue de niveau',
        body: 'Utilisez un niveau à bulle de confiance ou un plan de travail plat et vérifié. Laissez le téléphone reposer, bosse de l\'appareil photo contre la surface, comme d\'habitude.',
      },
      {
        title: 'Toucher Calibrer la surface de référence',
        body: 'StudFinder enregistre la matrice de rotation relative, le quaternion, comme votre zéro de référence, ce qui compense le léger angle créé par le bloc photo.',
      },
      {
        title: 'Revenir au réglage d\'usine en changeant de coque ou de surface',
        body: 'Si vous mettez une coque épaisse qui aplatit déjà la bosse photo, touchez Réinitialiser pour revenir à la référence de gravité d\'usine.',
      },
    ],
    checklist: [
      'Toujours calibrer dans la configuration, avec ou sans coque, où vous allez mesurer',
      'Revérifier la calibration si vous changez de coque',
      'Toucher Réinitialiser à tout moment pour revenir au zéro d\'usine',
    ],
    faqs: [
      {
        q: 'La calibration reste-t-elle après fermeture de l\'app ?',
        a: 'Oui, votre calibration de référence est stockée localement sur l\'appareil jusqu\'à ce que vous la réinitialisiez.',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: 'Règle • Échelle réelle',
    shortTitle: 'Calibrer la règle écran',
    title: 'Calibrer la règle à l\'écran en cm et pouces',
    excerpt: 'Mesurer vis, forets et quincaillerie avec la règle double face défilante, calibrée sur une vraie règle.',
    steps: [
      {
        title: 'Basculer sans rupture entre cm et pouces',
        body: 'StudFinder applique la conversion exacte 1 in = 25,4 mm et conserve votre position physique de défilement quand vous changez d\'unité.',
      },
      {
        title: 'Vérifier avec une vraie règle ou une carte bancaire',
        body: 'Ouvrez Calibration, posez une vraie règle métrique ou en pouces, ou une carte standard de 85,6 mm, sur l\'écran, puis ajustez le curseur d\'échelle jusqu\'à faire coïncider les graduations.',
      },
      {
        title: 'Défiler jusqu\'à 100 cm pour les pièces longues',
        body: 'Faites glisser la règle à la verticale pour mesurer jusqu\'à 100 cm. Réalignez soigneusement si vous repositionnez un objet long : les décalages peuvent cumuler de l\'erreur.',
      },
    ],
    checklist: [
      'Éviter les modes Zoom d\'affichage sans recalibrer',
      'Utiliser la calibration sur vraie règle pour les écrans nouveaux ou non reconnus',
      'Aligner le bord des vis ou des forets exactement sur le repère 0',
    ],
    faqs: [
      {
        q: 'Pourquoi ne pas simplement utiliser UIScreen.scale ?',
        a: 'La densité point-millimètre d\'iOS varie selon les modèles d\'iPhone et les réglages de Zoom d\'affichage. StudFinder utilise les caractéristiques vérifiées de l\'appareil, plus une calibration manuelle.',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: 'Angles • Caméra et photos',
    shortTitle: 'Mesurer des angles en photo',
    title: 'Mesurer un angle (0–180°) sur photo',
    excerpt: 'Superposer des angles à 3 points sur l\'aperçu caméra, une image figée ou une photo, avec repères adaptés à l\'EXIF.',
    steps: [
      {
        title: 'Placer la caméra bien en face du plan visé',
        body: 'La distorsion de perspective fausse les angles en 2D. Placez-vous juste en face de l\'étagère, de la main courante ou du raccord de tuyau avant de figer l\'image.',
      },
      {
        title: 'Faire glisser le sommet B et les extrémités A et C',
        body: 'Placez le sommet central B dans l\'angle et alignez les branches A et C le long des deux bords. Ajoutez d\'autres groupes d\'angles pour comparer plusieurs raccords.',
      },
      {
        title: 'Importer des photos sans accès complet à la photothèque',
        body: 'Même sans autorisation caméra, choisissez une photo via le sélecteur système PhotosUI : StudFinder gère automatiquement l\'orientation EXIF.',
      },
    ],
    checklist: [
      'Garder la caméra parallèle à la surface mesurée pour limiter l\'erreur de perspective',
      'Figer l\'image en direct avant d\'ajuster finement les points',
      'Rappel : c\'est une mesure d\'angle dans le plan de l\'image en 2D, pas un relevé 3D LiDAR',
    ],
    faqs: [
      {
        q: 'Puis-je mesurer un angle si j\'ai refusé l\'accès à la caméra ?',
        a: 'Oui. Vous pouvez toujours choisir une photo dans votre photothèque avec le sélecteur système, qui protège la vie privée.',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: 'Caméra filigrane • Journal terrain',
    shortTitle: 'Journal photo filigrané',
    title: 'Documenter vos scans avec la caméra filigrane',
    excerpt: 'Incruster date, heure et note de projet sur des photos haute résolution, enregistrées localement sur l\'iPhone.',
    steps: [
      {
        title: 'Saisir la note de projet ou de mur avant de photographier',
        body: 'Tapez une note courte, par exemple « Mur ouest du séjour – entraxe des montants 40 cm », pour que le contexte soit incrusté dans la photo.',
      },
      {
        title: 'Photographier puis vérifier l\'aperçu pleine résolution',
        body: 'StudFinder capture via AVFoundation à la résolution photo native, pas une capture d\'écran, et fige l\'horodatage au moment du déclenchement.',
      },
      {
        title: 'Enregistrer dans Photos ou reprendre aussitôt',
        body: 'Si l\'autorisation d\'accès à la photothèque est demandée au premier enregistrement, votre aperçu reste intact : vous ne perdez jamais la prise de vue.',
      },
    ],
    checklist: [
      'Inclure un bout de ruban adhésif ou une règle dans le cadre comme échelle visuelle',
      'Écrire des notes de mur et de pièce claires avant de déclencher',
      'Vérifier l\'aperçu avant d\'enregistrer dans Photos',
    ],
    faqs: [
      {
        q: 'StudFinder conserve-t-il une galerie cloud de mes photos ?',
        a: 'Non. Les photos sont traitées sur l\'appareil et enregistrées uniquement dans la photothèque de votre iPhone quand vous touchez Enregistrer.',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: 'Caméra filigrane • Vie privée',
    shortTitle: 'Lieu en filigrane et vie privée',
    title: 'Filigrane de lieu optionnel et vie privée',
    excerpt: 'Pourquoi le lieu est coupé par défaut, comment marche la géocodification Apple et quoi vérifier avant de partager.',
    steps: [
      {
        title: 'N\'activer le lieu que si l\'adresse du chantier est utile',
        body: 'Par défaut, le lieu est complètement désactivé. Activez-le dans Caméra filigrane uniquement quand vous voulez incruster une adresse sur les photos de chantier.',
      },
      {
        title: 'Comprendre comment l\'adresse est retrouvée',
        body: 'Une fois activé, iOS demande vos coordonnées actuelles et utilise le service de géocodification inverse d\'Apple pour les transformer en adresse lisible.',
      },
      {
        title: 'Tout revérifier avant un partage public',
        body: 'Les photos enregistrées portent le filigrane texte visible que vous avez choisi. Relisez tout tampon d\'adresse avant de publier des photos en ligne.',
      },
    ],
    checklist: [
      'Laisser le lieu désactivé pour les bricolages à la maison',
      'Vérifier les tampons d\'adresse sur les photos avant de les partager',
      'Gérer les autorisations à tout moment dans Réglages iOS → StudFinder',
    ],
    faqs: [
      {
        q: 'Puis-je prendre des photos filigranées en refusant le lieu ?',
        a: 'Oui. Refuser ou couper le lieu supprime seulement la ligne d\'adresse ; horodatages et notes personnalisées continuent de fonctionner normalement.',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: 'Sécurité • Comparatif',
    shortTitle: 'iPhone ou détecteur dédié',
    title: 'Magnétomètre iPhone ou détecteur dédié ?',
    excerpt: 'Comparaison honnête entre le magnétomètre intégré de l\'iPhone et les détecteurs électroniques de montants dédiés.',
    steps: [
      {
        title: 'Comprendre le principe de chaque technologie',
        body: 'Les détecteurs capacitifs dédiés sentent les variations de densité diélectrique du mur, bois contre vide. Le magnétomètre d\'un iPhone sent les variations de flux magnétique des vis en acier, des clous et des montants métalliques.',
      },
      {
        title: 'Là où StudFinder fait la différence',
        body: 'Toujours dans votre poche, avec un niveau à bulle, une règle calibrée, un outil d\'angles et une caméra filigrane, StudFinder est idéal pour accrocher vite une étagère, contrôler des fixations et documenter un chantier.',
      },
      {
        title: 'Quand sortir un scanner pro dédié',
        body: 'Avant un ancrage lourd, une découpe dans un mur aveugle ou un perçage près d\'une cuisine, d\'une salle de bain ou d\'un tableau électrique, utilisez un scanner multi-capteurs dédié, qui contrôle les câbles sous tension et les tuyaux non métalliques.',
      },
    ],
    checklist: [
      'Utiliser StudFinder pour repérer vite vis de plaque de plâtre et ossatures en acier',
      'Ne jamais se fier à une app de téléphone seule pour la sécurité électrique ou plomberie',
      'Croiser avec un contrôle visuel des prises, plinthes et appareils sanitaires',
    ],
    faqs: [
      {
        q: 'Un achat payant peut-il faire détecter le bois ou la profondeur à l\'iPhone ?',
        a: 'Non. Un logiciel ne change pas la physique du capteur. StudFinder Plus supprime la publicité et débloque sessions illimitées et styles de filigrane ; il ne promet jamais de détection du bois ou de profondeur magique.',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: 'Sécurité • Avant perçage',
    shortTitle: 'Checklist avant de percer',
    title: 'Avant de percer : câbles, tuyaux et murs',
    excerpt: 'Réflexes sécurité avant de percer plaque de plâtre, plâtre ou maçonnerie : ce que le téléphone vérifie, et le reste.',
    steps: [
      {
        title: 'Cartographier prises, interrupteurs et plomberie proches',
        body: 'Câbles électriques et tuyaux d\'eau courent souvent à la verticale ou à l\'horizontale depuis les prises, interrupteurs, éviers et radiateurs. Évitez de percer juste dans leur alignement.',
      },
      {
        title: 'Vérifier la régularité de l\'entraxe des montants',
        body: 'En ossature standard, les montants sont espacés de 16 in (40,6 cm) ou 24 in (61 cm) d\'axe en axe. Confirmer plusieurs lignes de vis à intervalles réguliers renforce la confiance.',
      },
      {
        title: 'Avant-trou et équipements de protection adaptés',
        body: 'Au moindre doute, utilisez un détecteur dédié de courant alternatif et de tuyaux, portez des lunettes de protection et testez prudemment avec un avant-trou peu profond.',
      },
    ],
    checklist: [
      'Vérifier les deux faces du mur : prises, tableaux et plomberie',
      'Confirmer l\'alignement vertical des fixations sur au moins deux ou trois points',
      'Utiliser un équipement dédié de détection courant et tuyaux pour les murs critiques ou aveugles',
    ],
    faqs: [
      {
        q: 'Pourquoi StudFinder inclut-il cet avertissement ?',
        a: 'Parce que la sécurité compte plus que le marketing. Être transparent sur ce qu\'un magnétomètre de smartphone peut et ne peut pas sentir aide à éviter des erreurs de perçage coûteuses ou dangereuses.',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: 'Détecteur • Support TV',
    shortTitle: 'Montants pour fixer la TV',
    title: 'Montants TV sans détecteur de montants',
    excerpt:
      'Pas de détecteur à la maison ? Le magnétomètre de l’iPhone suit les vis, confirme l’entraxe et aide à marquer les trous du support TV.',
    steps: [
      {
        title: 'Délimitez le support et repérez les prises',
        body: 'Tracez au ruban de masquage le contour de la plaque murale et notez chaque prise ou interrupteur du mur. Le câblage monte et descend souvent à la verticale des prises : éloignez les boulons de ces lignes et vérifiez si l’autre côté du mur comporte de la plomberie.',
      },
      {
        title: 'Calibrez, puis balayez à deux hauteurs',
        body: 'Retirez la coque MagSafe, posez le téléphone à plat sur une zone calme pendant 1–2 secondes pour fixer la référence, puis glissez lentement sur la zone marquée. Recommencez environ 30 cm plus haut ou plus bas : sur un vrai montant, les pics magnétiques reviennent aux mêmes positions horizontales.',
      },
      {
        title: 'Suivez chaque colonne de vis et mesurez l’entraxe',
        body: 'À chaque pic, balayez à la verticale pour confirmer une colonne de vis espacées d’environ 20–40 cm, puis marquez la ligne au ruban. Mesurez entre deux lignes confirmées : beaucoup de maisons ont des montants à 16 in (406 mm), certaines à 24 in ; une mesure qui correspond est un indice fort d’une vraie ossature.',
      },
      {
        title: 'Alignez les trous, mettez de niveau, percez les avant-trous',
        body: 'Choisissez les trous de la plaque qui tombent sur vos lignes confirmées, mettez la plaque de niveau avec le niveau double axe et percez les avant-trous selon les instructions du fabricant du support. Si le foret ne mord pas le bois, arrêtez et rebalayez au lieu de forcer le boulon.',
      },
    ],
    checklist: [
      'Confirmer au moins deux lignes de montants avant de choisir les trous',
      'Garder les boulons hors des verticales des prises',
      'Un pic magnétique marque une vis, pas forcément le centre du montant',
      'Si le support exige des montants, ne pas remplacer par des chevilles placo',
    ],
    faqs: [
      {
        q: 'Un iPhone peut-il remplacer un détecteur de montants pour la TV ?',
        a: 'Il aide à trouver les colonnes de vis qui révèlent les montants, ce qui suffit souvent à planifier les boulons. Il ne détecte pas directement le bois, les câbles sous tension ni les tuyaux : avec une TV lourde ou un mur incertain, confirmez avec un détecteur dédié ou un professionnel avant de percer.',
      },
      {
        q: 'Et si je ne trouve qu’un montant derrière l’emplacement TV ?',
        a: 'Décalez la TV latéralement pour que la plaque enjambe deux montants, ou utilisez une plaque large prévue pour un seul montant ou un montage décentré. Un montant plus chevilles placo n’est envisageable que si les fabricants du support et des chevilles valident ce montage pour le poids de votre TV.',
      },
      {
        q: 'Le signal est continu au lieu de pics séparés. Qu’est-ce que cela signifie ?',
        a: 'Un signal magnétique continu le long d’une verticale indique le plus souvent un montant en acier plutôt que des vis dans du bois. Les montants métalliques exigent des fixations et chevilles prévues pour ossature métallique ; les tire-fonds pour bois ne conviennent pas.',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: 'Appareil filigrane • État des lieux',
    shortTitle: 'Photos d’état des lieux d’entrée',
    title: "État des lieux : horodatage dans chaque pièce",
    excerpt: "Photographiez les dégâts existants avant les meubles. Date et note de pièce sur chaque photo simplifient la discussion sur la caution au départ.",
    steps: [
      { title: 'Commencez pièces vides, une vue large par mur', body: 'Avant tout meuble, photographiez depuis chaque coin tous les murs, le sol, les fenêtres et l’électroménager intégré. Les vues larges prouvent l’état général ; les gros plans seuls ne diront plus, des mois plus tard, de quelle pièce il s’agissait.' },
      { title: 'Approchez-vous de chaque trace trouvée', body: 'Photographiez de près fissures, taches, trous de clous, carreaux ébréchés et sols rayés, en notant pièce et mur, par exemple « Salon, mur de la fenêtre, fissure près du cadre ». Une note sur la photo vaut mieux que deviner un nom de fichier des mois plus tard.' },
      { title: 'Horodatage activé, localisation à vous de décider', body: 'Le filigrane d’horodatage inscrit le moment de la prise directement sur l’image. Le filigrane d’adresse est facultatif et désactivé par défaut : ne l’activez que si partager l’adresse sur des photos pour le propriétaire ou l’agence vous convient.' },
      { title: 'Envoyez l’ensemble le jour même, gardez les originaux', body: 'Envoyez les photos par e-mail ou message au propriétaire ou à l’agence le jour de l’emménagement, pour qu’une copie datée existe hors de votre téléphone. Gardez les originaux non modifiés dans votre photothèque avec une sauvegarde, sans filtre ni recadrage.' },
    ],
    checklist: ['Vue large de chaque mur avant les meubles', 'Gros plan et note de pièce pour chaque fissure, tache ou trou', 'Horodatage activé ; localisation seulement si l’adresse doit apparaître', 'Envoyer l’ensemble au propriétaire ou à l’agence le jour même'],
    faqs: [
      { q: 'Les photos horodatées garantissent-elles la caution ?', a: 'Aucune photo ne le garantit. Les photos d’entrée horodatées rendent seulement bien plus facile de montrer quels dégâts existaient déjà et quand vous les avez notés ; le bail et les règles locales décident de la caution.' },
      { q: 'Faut-il activer le filigrane de localisation pour une location ?', a: 'Il est facultatif et désactivé par défaut. Il peut lier les photos à l’adresse, mais il imprime aussi cette adresse sur chaque image partagée, donc beaucoup de locataires le laissent éteint et s’en tiennent à l’horodatage et aux notes de pièce.' },
      { q: 'Et si je trouve un dégât quelques jours après l’emménagement ?', a: 'Photographiez-le dès que vous le remarquez, horodatage activé et note de l’endroit, puis prévenez le propriétaire ou l’agence par écrit le jour même pour que la trace reste proche de l’emménagement.' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: 'Détecteur • Bois de récupération',
    shortTitle: 'Clous cachés dans le vieux bois',
    title: 'Trouver les clous cachés dans le bois ancien',
    excerpt: 'Scannez palettes et vieilles poutres au magnétomètre de l’iPhone avant ponçage ou sciage, et marquez chaque clou.',
    steps: [
      { title: 'Nettoyez la planche et regardez d’abord', body: 'Brossez la saleté et inspectez les deux faces et les chants : têtes de clou, traces de rouille, trous rebouchés. L’œil attrape le visible ; le magnétomètre sert pour l’enfoui, le cassé ou le caché sous la peinture.' },
      { title: 'Retirez la coque magnétique, base hors planche', body: 'Enlevez la coque MagSafe ou le support magnétique, puis tenez l’iPhone à plat, loin de la planche et des outils, pendant 1–2 secondes pour que StudFinder fixe une base propre.' },
      { title: 'Balayez lentement en grille, des deux côtés', body: 'Faites glisser le téléphone à plat en passes qui se chevauchent, retournez la planche et recommencez. Un clou enfoui donne un pic local de ΔµT ; marquez-le à la craie ou au ruban et notez la face qui lit le plus fort : c’est souvent la plus proche du métal.' },
      { title: 'Arrachez ou enfoncez, puis rescanez', body: 'Retirez chaque clou marqué ou enfoncez-le sous la surface, puis rescanez toute la planche. La deuxième passe attrape les pointes cassées masquées par la première ; seul un rescan propre rend la planche prête à poncer ou scier.' },
    ],
    checklist: ['Contrôle visuel : têtes, rouille, trous, chants', 'Coque MagSafe retirée ; base loin de la planche', 'Grille lente des deux côtés, chaque pic marqué', 'Arracher ou enfoncer, rescanner, puis travailler'],
    faqs: [
      { q: 'Quels métaux le magnétomètre de l’iPhone ne voit-il pas ?', a: 'Il réagit au métal ferromagnétique : clous en fer et la plupart des vis en acier. L’aluminium, le cuivre et le laiton ne perturbent pas le champ, et certaines vis inox réagissent à peine ; un scan calme ne prouve donc pas l’absence de métal.' },
      { q: 'À quelle profondeur trouve-t-il une pointe cassée ?', a: 'Aucune profondeur fixe : le signal chute vite avec la distance, d’où l’intérêt des deux faces. Une pointe près de la face arrière peut à peine réagir de face et nettement de dos.' },
      { q: 'Scan propre : puis-je sauter le contrôle visuel ?', a: 'Non. Le scan est une deuxième couche, pas une garantie. Portez des lunettes de protection pour poncer et scier, et arrêtez si la lame ou la bande touche un obstacle.' },
    ],
  },
};

const PT_BR_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: 'Detector • Escaneamento de parede',
    shortTitle: 'Ache montantes com o iPhone',
    title: 'Ache montantes na parede com o iPhone',
    excerpt: 'Técnica passo a passo para localizar parafusos de drywall, pregos e montantes de aço com as leituras de campo magnético do Core Motion, sem picos falsos.',
    steps: [
      {
        title: 'Tire capas MagSafe e acessórios magnéticos',
        body: 'Anéis MagSafe, carteiras magnéticas e placas de metal ficam a milímetros do magnetômetro do iPhone e distorcem as leituras. Tire qualquer capa magnética antes de abrir o detector.',
      },
      {
        title: 'Encoste o celular num ponto calmo da parede por 1–2 segundos',
        body: 'Mantenha o celular paralelo ao drywall numa área tranquila para o StudFinder calcular uma linha de base mediana e um piso de ruído confiável antes de você começar a varrer.',
      },
      {
        title: 'Varra devagar e acompanhe o ΔµT e a barra de intensidade',
        body: 'Deslize na horizontal num ritmo constante. Quando o ΔµT passar do limiar de histerese, marque o ponto candidato de leve com fita crepe e depois varra na vertical para ver se os parafusos se alinham ao longo de um montante.',
      },
    ],
    checklist: [
      'Tire capas MagSafe, suportes pop e fixadores magnéticos',
      'Espere a janela de estabilização de 1–2 segundos terminar',
      'Confirme cada pico varrendo do lado oposto e na vertical',
      'Lembre: picos magnéticos indicam fixadores de metal, não a madeira em si',
    ],
    faqs: [
      {
        q: 'Por que a leitura sobe em pontos isolados ao longo de uma linha vertical?',
        a: 'No drywall com estrutura de madeira, o magnetômetro reage aos parafusos de aço do drywall, espaçados a cada 20–40 cm na vertical ao longo do montante de madeira.',
      },
      {
        q: 'Um pico magnético garante que é seguro furar ali?',
        a: 'Não. Se houver qualquer chance de conduíte elétrico, encanamento ou aço estrutural, confirme sempre com um detector de parede dedicado.',
      },
    ],
  },
  'magnetic-field-baseline-calibration': {
    badge: 'Detector • Processamento de sinal',
    shortTitle: 'Calibração de base e ruído',
    title: 'Calibração da linha de base magnética',
    excerpt: 'Por que o StudFinder separa a calibração do magnetômetro do sistema da linha de base local, e quando tocar em “Re-Zero” durante uma varredura.',
    steps: [
      {
        title: 'Entenda o campo da Terra x o ΔµT',
        body: 'O campo magnético de fundo da Terra costuma ficar entre 25–65 µT, conforme o local. O StudFinder congela esse fundo como baselineM e acompanha o ΔµT com sinal = filtrado(M) − baselineM.',
      },
      {
        title: 'Mantenha a orientação do celular durante a linha de base',
        body: 'Girar o iPhone muda como o viés do aparelho interage com o campo ambiente. Segure o celular na mesma posição plana contra a parede enquanto estabiliza.',
      },
      {
        title: 'Zere de novo ao trocar de parede ou de cômodo',
        body: 'Radiadores, batentes de aço e eletrodomésticos grandes deslocam o campo ambiente. Toque em “Re-Zero” sempre que trocar de parede ou notar desvio persistente.',
      },
    ],
    checklist: [
      'Estabilize longe de eletrodomésticos grandes e cantoneiras de aço',
      'Não gire o celular no meio da varredura',
      'Toque em “Re-Zero” se a linha de base travar bem em cima de um parafuso escondido',
    ],
    faqs: [
      {
        q: 'E se o iOS pedir calibração da bússola?',
        a: 'A calibração do sistema é gerenciada pelo Core Motion do iOS. Se o sensor indicar baixa precisão ou interferência, afaste-se de móveis de metal e mova o celular devagar desenhando um 8 no ar.',
      },
    ],
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: 'Detector • Tipos de parede',
    shortTitle: 'Montantes de metal x fixadores',
    title: 'Parafusos, pregos e montantes de metal',
    excerpt: 'Como distinguir um montante de aço contínuo de parafusos isolados de drywall em estrutura de madeira, e por que tijolo e concreto se comportam diferente.',
    steps: [
      {
        title: 'Em montantes de madeira, procure uma fileira vertical de picos isolados',
        body: 'O drywall sobre montantes de madeira é fixado com parafusos a cada 30 cm, mais ou menos. Ao varrer na vertical, você verá picos periódicos seguidos de trechos silenciosos.',
      },
      {
        title: 'Reconheça leituras contínuas em montantes de aço',
        body: 'Divisórias comerciais ou modernas com montantes C de aço galvanizado geram uma anomalia magnética contínua ao longo de toda a linha do montante, de cima a baixo.',
      },
      {
        title: 'Leve em conta reboco, azulejo e painéis grossos',
        body: 'A força do campo magnético cai rápido com a distância. Reboco grosso, ripas ou azulejo enfraquecem o sinal dos fixadores em comparação com o drywall padrão de 12 mm.',
      },
    ],
    checklist: [
      'Percorra 40–60 cm na vertical para distinguir um prego isolado de uma linha de montante',
      'Espere sinais mais fracos atrás de azulejo ou painel de madeira grosso',
      'Nunca presuma que um sinal contínuo é um montante de aço sem checar as tomadas próximas',
    ],
    faqs: [
      {
        q: 'O StudFinder detecta alumínio ou cobre, que não são ferrosos?',
        a: 'Não. Alumínio, cobre, madeira e PVC não são ferromagnéticos e não criam anomalias magnéticas estáticas fortes.',
      },
    ],
  },
  'avoid-false-positives-wall-scanning': {
    badge: 'Detector • Precisão',
    shortTitle: 'Evite falsos positivos',
    title: 'Falsos positivos: MagSafe e cantoneiras',
    excerpt: 'Fontes comuns de interferência magnética dentro de casa e como o fluxo de pausar, esfriar e revarrer do StudFinder filtra tudo isso.',
    steps: [
      {
        title: 'Tire primeiro os acessórios magnéticos do celular',
        body: 'Até um anel magnético fino dentro da capa pode gerar centenas de µT de desvio. Tire tudo antes de escanear.',
      },
      {
        title: 'Fique longe de cantoneiras de metal e caixas de tomada',
        body: 'Os cantos do drywall costumam ter cantoneiras de aço galvanizado, e as caixas elétricas são presas com suportes de metal. Fique a 15–20 cm de distância ao definir a linha de base.',
      },
      {
        title: 'Use a pausa e a varredura reversa para confirmar',
        body: 'Se um alerta disparar, pause ou termine a passada e depois varra de volta pelo lado oposto. Fixadores de verdade se repetem exatamente na mesma marca de fita.',
      },
    ],
    checklist: [
      'Tire capas magnéticas, anéis e pulseiras de relógio perto do celular',
      'Cuidado com radiadores, suportes de TV e ímãs de alto-falante do outro lado da parede',
      'Confirme a repetição duas vezes antes de marcar com lápis',
    ],
    faqs: [
      {
        q: 'Por que o alarme parou quando pausei ou troquei de aba?',
        a: 'É por design: o StudFinder congela a tela e cancela alertas táteis e sonoros ao pausar ou ir para segundo plano, e exige dados novos ao retomar.',
      },
    ],
  },
  'dual-axis-bubble-level-guide': {
    badge: 'Nível de Bolha • Alinhamento',
    shortTitle: 'Nível de bolha de dois eixos',
    title: 'Nível de dois eixos: prateleiras e quadros',
    excerpt: 'Leia os ângulos de inclinação X e Y ao mesmo tempo a partir dos vetores de gravidade do Core Motion para nivelar prateleiras flutuantes, quadros e móveis.',
    steps: [
      {
        title: 'Apoie o iPhone deitado ou pela borda reta',
        body: 'Deite o celular sobre a superfície da prateleira para nivelar nos dois eixos, ou encoste a borda lateral reta na moldura de um quadro.',
      },
      {
        title: 'Acompanhe os graus X/Y e a bolha central',
        body: 'A bolha se centraliza e acende em verde-sálvia quando os dois eixos ficam dentro da tolerância de nível.',
      },
      {
        title: 'Use uma régua de apoio em prateleiras curtas',
        body: 'Se a prateleira for irregular ou mais curta que o celular, apoie uma régua rígida sobre os suportes e coloque o iPhone por cima.',
      },
    ],
    checklist: [
      'Limpe poeira e sujeira das costas do celular antes de deitá-lo',
      'Veja se o relevo da câmera inclina o celular (use a calibração de referência)',
      'Confira o nível nas duas pontas de prateleiras longas',
    ],
    faqs: [
      {
        q: 'Por que o nível mostra erro quando seguro o celular em pé?',
        a: 'O nível de bolha de dois eixos foi feito para superfícies planas ou quase planas. Se a posição do aparelho não for adequada, o StudFinder avisa em vez de mostrar leituras zeradas falsas.',
      },
    ],
  },
  'calibrate-iphone-level-camera-bump': {
    badge: 'Nível de Bolha • Calibração',
    shortTitle: 'Calibre o relevo da câmera',
    title: 'Calibre o nível do iPhone e a câmera',
    excerpt: 'Como definir uma superfície de referência personalizada no StudFinder para o relevo da câmera do iPhone nunca distorcer suas medições de prateleira ou mesa.',
    steps: [
      {
        title: 'Coloque o iPhone numa superfície sabidamente nivelada',
        body: 'Use um nível de bolha confiável ou uma bancada plana e verificada. Deixe o celular apoiado com o relevo da câmera tocando a superfície, como você faria normalmente.',
      },
      {
        title: 'Toque em Calibrar Superfície de Referência',
        body: 'O StudFinder registra a matriz de rotação relativa/quaternion como sua referência zero, compensando o leve ângulo criado pelo módulo da câmera.',
      },
      {
        title: 'Restaure o padrão ao trocar de capa ou superfície',
        body: 'Se você colocar uma capa grossa de proteção que já nivela o relevo da câmera, toque em Redefinir para voltar à referência de gravidade de fábrica.',
      },
    ],
    checklist: [
      'Calibre sempre no mesmo estado (com ou sem capa) em que você vai medir',
      'Recalibre se trocar a capa do celular',
      'Toque em Redefinir para restaurar o zero de fábrica a qualquer momento',
    ],
    faqs: [
      {
        q: 'A calibração continua salva depois de fechar o app?',
        a: 'Sim, sua calibração de referência fica salva localmente no aparelho até você redefini-la.',
      },
    ],
  },
  'calibrate-iphone-screen-ruler': {
    badge: 'Régua • Escala física',
    shortTitle: 'Calibre a régua de tela',
    title: 'Calibre a régua de tela (cm e polegadas)',
    excerpt: 'Meça parafusos, brocas e ferragens com precisão usando a régua rolável de dois lados e a calibração com régua física.',
    steps: [
      {
        title: 'Alterne entre cm e polegadas sem perder a posição',
        body: 'O StudFinder usa a conversão exata de 1 in = 25,4 mm e mantém sua posição física de rolagem alinhada ao trocar de unidade.',
      },
      {
        title: 'Confira com uma régua física ou um cartão',
        body: 'Abra a Calibração, coloque uma régua real em cm/polegadas ou um cartão padrão de 85,6 mm sobre a tela e ajuste o controle de escala até as marcações coincidirem.',
      },
      {
        title: 'Role até 100 cm para ferragens mais longas',
        body: 'Arraste a régua na vertical para medir até 100 cm. Se reposicionar um objeto longo, realinhe com cuidado, pois deslocamentos podem acumular erro.',
      },
    ],
    checklist: [
      'Evite usar modos de zoom de tela sem recalibrar',
      'Use a calibração com régua física em telas novas ou sem suporte',
      'Alinhe a borda de parafusos ou brocas direto na marca do 0',
    ],
    faqs: [
      {
        q: 'Por que não usar só o UIScreen.scale?',
        a: 'A densidade de pontos por milímetro do iOS varia entre modelos de iPhone e configurações de zoom de tela. O StudFinder usa especificações verificadas do aparelho mais a calibração manual.',
      },
    ],
  },
  'measure-angles-camera-photos': {
    badge: 'Ferramenta de Ângulo • Câmera e Fotos',
    shortTitle: 'Meça ângulos em fotos',
    title: 'Meça ângulos em fotos e na câmera (0–180°)',
    excerpt: 'Sobreponha vários ângulos de 3 pontos na câmera ao vivo, em quadros congelados ou em fotos da biblioteca, com coordenadas seguras para EXIF.',
    steps: [
      {
        title: 'Posicione a câmera de frente para o plano alvo',
        body: 'A distorção de perspectiva desvia os ângulos 2D. Fique bem em frente à prateleira, ao corrimão da escada ou à junta do cano antes de congelar o quadro.',
      },
      {
        title: 'Arraste o vértice B e as pontas A e C',
        body: 'Coloque o vértice central B no canto e alinhe os lados A e C ao longo das duas bordas. Adicione mais grupos de ângulos ao comparar várias juntas.',
      },
      {
        title: 'Importe fotos sem dar acesso total à biblioteca',
        body: 'Mesmo com a permissão de câmera desligada, você pode escolher uma foto pelo seletor PhotosUI do sistema — o StudFinder trata a orientação EXIF automaticamente.',
      },
    ],
    checklist: [
      'Mantenha a câmera paralela à superfície medida para reduzir o erro de perspectiva',
      'Congele o quadro ao vivo antes de ajustar os pontos do vértice',
      'Lembre: é uma medição 2D no plano da imagem, não um levantamento 3D com LiDAR',
    ],
    faqs: [
      {
        q: 'Posso medir um ângulo se neguei o acesso à câmera?',
        a: 'Sim. Você ainda pode escolher uma foto da sua biblioteca pelo seletor do sistema, que preserva a privacidade.',
      },
    ],
  },
  'watermark-camera-inspection-logs': {
    badge: 'Câmera com Marca • Registro de campo',
    shortTitle: 'Registros da câmera com marca',
    title: 'Registre varreduras com fotos carimbadas',
    excerpt: 'Carimbe data, hora e notas personalizadas do projeto direto em fotos de inspeção em alta resolução, salvas localmente no seu iPhone.',
    steps: [
      {
        title: 'Escreva a nota do projeto ou da parede antes de fotografar',
        body: 'Digite uma nota rápida como “Parede oeste da sala – montantes a cada 40 cm” para o contexto ficar gravado na foto.',
      },
      {
        title: 'Fotografe e revise a prévia em resolução total',
        body: 'O StudFinder captura via AVFoundation na resolução nativa da foto (não é captura de tela) e congela o carimbo de tempo no momento do clique.',
      },
      {
        title: 'Salve em Fotos ou refaça na hora',
        body: 'Se a permissão da biblioteca de fotos for necessária no primeiro salvamento, sua prévia fica intacta para você nunca perder a foto.',
      },
    ],
    checklist: [
      'Inclua um pedaço de fita ou uma régua no quadro como escala visual',
      'Escreva notas claras de parede/cômodo antes de clicar',
      'Revise a prévia antes de salvar em Fotos',
    ],
    faqs: [
      {
        q: 'O StudFinder guarda uma galeria na nuvem das minhas fotos?',
        a: 'Não. As fotos são processadas no aparelho e salvas só na biblioteca de fotos do seu iPhone quando você toca em Salvar.',
      },
    ],
  },
  'location-watermark-privacy': {
    badge: 'Câmera com Marca • Privacidade',
    shortTitle: 'Privacidade da marca de local',
    title: 'Marca de localização opcional e privacidade',
    excerpt: 'Por que a marca de localização vem desligada, como funciona a geocodificação reversa da Apple e como controlar o que sai nas fotos compartilhadas.',
    steps: [
      {
        title: 'Ative a localização só quando precisar do endereço da obra',
        body: 'Por padrão, a localização fica totalmente desligada. Ative na Câmera com Marca só quando quiser o endereço carimbado nas fotos da obra.',
      },
      {
        title: 'Entenda como a busca de endereço funciona',
        body: 'Quando ativado, o iOS pede suas coordenadas atuais e usa o serviço de geocodificação reversa da Apple para transformá-las num endereço legível.',
      },
      {
        title: 'Confira bem antes de compartilhar publicamente',
        body: 'As fotos salvas carregam a marca de texto visível que você escolheu. Revise qualquer carimbo de endereço antes de postar fotos online.',
      },
    ],
    checklist: [
      'Deixe a localização desligada nos seus projetos caseiros',
      'Confira se há carimbo de endereço nas fotos salvas antes de compartilhar',
      'Gerencie as permissões a qualquer momento em Ajustes do iOS → StudFinder',
    ],
    faqs: [
      {
        q: 'Posso tirar fotos com marca se negar a permissão de localização?',
        a: 'Sim. Negar ou desligar a localização só omite a linha do endereço; carimbos de tempo e notas personalizadas continuam funcionando normalmente.',
      },
    ],
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: 'Segurança • Comparativo',
    shortTitle: 'iPhone x detector dedicado',
    title: 'Magnetômetro do iPhone x detector dedicado',
    excerpt: 'Um comparativo honesto do que o magnetômetro embutido do seu iPhone faz em comparação com detectores eletrônicos de parede dedicados.',
    steps: [
      {
        title: 'Saiba como cada tecnologia funciona',
        body: 'Detectores de montante capacitivos dedicados percebem mudanças na densidade dielétrica da parede (madeira x ar). O magnetômetro do iPhone percebe mudanças de fluxo magnético de parafusos de aço, pregos e montantes de metal.',
      },
      {
        title: 'Onde o StudFinder brilha',
        body: 'Como está sempre no seu bolso, junto de um nível de bolha, régua calibrada, ferramenta de ângulo e câmera com marca, o StudFinder é ideal para pendurar prateleiras rapidinho, conferir fixadores e documentar a obra.',
      },
      {
        title: 'Quando recorrer a um detector profissional dedicado',
        body: 'Antes de ancoragens pesadas, cortes em paredes cegas ou furos perto de cozinhas, banheiros e quadros de disjuntores, use um detector multissensor dedicado que verifica fios elétricos energizados e canos não metálicos.',
      },
    ],
    checklist: [
      'Use o StudFinder para localizar parafusos de drywall e estruturas de aço rapidinho',
      'Não confie só num app de celular para segurança elétrica ou hidráulica',
      'Combine com uma inspeção visual de tomadas, rodapés e instalações hidráulicas',
    ],
    faqs: [
      {
        q: 'Uma assinatura paga faz o iPhone detectar madeira ou profundidade?',
        a: 'Não. A física do hardware não muda com software. O StudFinder Plus remove anúncios e libera sessões ilimitadas e estilos de marca — nunca promete mágica de detectar madeira ou profundidade.',
      },
    ],
  },
  'safe-drilling-checklist': {
    badge: 'Segurança • Antes de furar',
    shortTitle: 'Checklist de segurança pré-furo',
    title: 'Antes de furar: fios, canos e paredes',
    excerpt: 'Hábitos essenciais de segurança antes de furar drywall, reboco ou alvenaria — o que um celular verifica e o que exige ferramentas profissionais.',
    steps: [
      {
        title: 'Mapeie tomadas, interruptores e encanamento próximos',
        body: 'Cabos elétricos e canos de água costumam correr na vertical ou na horizontal a partir de tomadas, interruptores, pias e radiadores. Evite furar bem na linha deles.',
      },
      {
        title: 'Confira a regularidade do espaçamento dos montantes',
        body: 'Na estrutura padrão, os montantes ficam a cada 16 in (40,6 cm) ou 24 in (61 cm) de centro a centro. Confirmar várias linhas de parafusos em intervalos regulares aumenta a confiança.',
      },
      {
        title: 'Use furo piloto e EPI adequado',
        body: 'Na dúvida, use um detector dedicado de fios e canos, coloque proteção para os olhos e teste com cuidado com um furo piloto raso.',
      },
    ],
    checklist: [
      'Confira os dois lados da parede: tomadas, quadros e encanamento',
      'Confirme o alinhamento vertical dos fixadores com pelo menos dois ou três pontos',
      'Use equipamento dedicado de detecção de fios e canos em paredes críticas ou cegas',
    ],
    faqs: [
      {
        q: 'Por que o StudFinder inclui esse aviso?',
        a: 'Porque segurança importa mais que marketing. Ser transparente sobre o que o magnetômetro de um smartphone detecta — e o que não detecta — ajuda a evitar erros de furação caros ou perigosos.',
      },
    ],
  },
  'find-studs-tv-mount-without-stud-finder': {
    badge: 'Detector • Suporte de TV',
    shortTitle: 'Montantes para pendurar a TV',
    title: 'Montantes p/ TV sem detector de montantes',
    excerpt:
      'Sem detector em casa? Use o magnetômetro do iPhone para seguir os parafusos, confirmar o espaçamento e marcar os furos do suporte da TV.',
    steps: [
      {
        title: 'Marque o suporte e localize as tomadas',
        body: 'Delimite com fita crepe o contorno da placa de parede e anote cada tomada ou interruptor. A fiação costuma subir e descer na vertical a partir das tomadas, então mantenha os parafusos longe dessas linhas e verifique se há encanamento do outro lado da parede.',
      },
      {
        title: 'Calibre e varra na horizontal em duas alturas',
        body: 'Retire a capa MagSafe, apoie o telefone plano em um ponto tranquilo por 1–2 segundos para fixar a linha de base e deslize devagar pela área marcada. Repita cerca de 30 cm acima ou abaixo: em um montante real, os picos magnéticos aparecem nas mesmas posições horizontais nas duas passagens.',
      },
      {
        title: 'Siga cada coluna de parafusos e meça o espaçamento',
        body: 'Em cada pico, varra na vertical para confirmar uma coluna de parafusos de drywall espaçados de 20–40 cm e marque a linha com fita. Meça entre duas linhas confirmadas: muitas casas têm montantes a 16 in (406 mm), algumas a 24 in, então uma medida coincidente é evidência forte de estrutura real.',
      },
      {
        title: 'Alinhe os furos, nivele e faça furos-piloto',
        body: 'Escolha os furos da placa que caem sobre as linhas confirmadas, nivele a placa com o nível de dois eixos e faça os furos-piloto exatamente como o fabricante do suporte indica. Se a broca não morder madeira, pare e varra de novo em vez de forçar o parafuso.',
      },
    ],
    checklist: [
      'Confirme pelo menos duas linhas de montante antes de escolher os furos',
      'Mantenha os parafusos fora das verticais das tomadas',
      'Um pico magnético marca um parafuso, não garante o centro do montante',
      'Se o suporte exige montantes, não substitua por buchas de drywall',
    ],
    faqs: [
      {
        q: 'Um iPhone pode substituir um detector de montantes para a TV?',
        a: 'Ele ajuda a encontrar as colunas de parafusos que revelam os montantes, o que muitas vezes basta para planejar os furos. Não detecta diretamente madeira, fios energizados nem canos, então com TV pesada ou parede incerta, confirme com um detector dedicado ou um profissional antes de furar.',
      },
      {
        q: 'E se eu só encontrar um montante atrás da posição da TV?',
        a: 'Desloque a TV para o lado para a placa abranger dois montantes, ou use uma placa larga feita para montante único ou montagem fora do centro. Um montante mais buchas de drywall só é opção se os fabricantes do suporte e das buchas aprovarem essa montagem para o peso da sua TV.',
      },
      {
        q: 'O sinal é contínuo em vez de picos separados. O que isso significa?',
        a: 'Um sinal magnético contínuo ao longo de uma vertical geralmente indica montante de aço, não parafusos em madeira. Montantes metálicos precisam de fixadores e buchas próprios para estrutura metálica; parafusos sextavados para madeira não são a ferragem certa.',
      },
    ],
  },
  'rental-move-in-inspection-photos': {
    badge: 'Câmera com marca • Vistoria de aluguel',
    shortTitle: 'Fotos da vistoria de entrada',
    title: "Fotos da vistoria: data e hora em cada cômodo",
    excerpt: 'Fotografe os danos existentes antes de entrar com os móveis. Data e anotação do cômodo em cada foto facilitam muito a conversa sobre a caução na saída.',
    steps: [
      { title: 'Comece com os cômodos vazios, uma foto geral por parede', body: 'Antes de qualquer móvel, fotografe de cada canto todas as paredes, o piso, as janelas e os eletrodomésticos fixos. Fotos gerais provam o estado geral; só closes não mostram, meses depois, de qual cômodo era cada dano.' },
      { title: 'Chegue perto de cada marca encontrada', body: 'Fotografe de perto rachaduras, manchas, furos de prego, azulejos lascados e pisos riscados, anotando cômodo e parede, por exemplo «Sala, parede da janela, rachadura junto ao batente». Uma anotação na foto vale mais que adivinhar o nome do arquivo meses depois.' },
      { title: 'Data e hora ligadas; localização, você decide', body: 'A marca de data e hora registra quando cada foto foi tirada, na própria imagem. A marca com endereço é opcional e vem desligada: ligue só se estiver tudo bem compartilhar o endereço em fotos que você possa enviar ao locador ou à imobiliária.' },
      { title: 'Envie o conjunto no mesmo dia e guarde os originais', body: 'Envie as fotos por e-mail ou mensagem ao locador ou à imobiliária no dia da mudança, para existir uma cópia datada fora do seu telefone. Guarde os originais sem edição na fototeca com backup, sem filtro nem corte.' },
    ],
    checklist: ['Foto geral de cada parede antes dos móveis', 'Close e anotação do cômodo para cada rachadura, mancha ou furo', 'Data e hora ligadas; localização só se quiser mostrar o endereço', 'Envie o conjunto ao locador ou à imobiliária no mesmo dia'],
    faqs: [
      { q: 'Fotos com data garantem a caução de volta?', a: 'Nenhuma foto garante isso. Fotos datadas da entrada só tornam bem mais fácil mostrar quais danos já existiam e quando você os registrou; o contrato e as regras locais decidem a caução.' },
      { q: 'Devo ligar a marca de localização no aluguel?', a: 'É opcional e vem desligada. Ela pode ligar as fotos ao endereço, mas também imprime esse endereço em cada imagem compartilhada, então muitos inquilinos deixam desligada e usam data e hora com anotações por cômodo.' },
      { q: 'E se eu encontrar um dano dias depois da mudança?', a: 'Fotografe assim que notar, com data e hora ligadas e anotação do local, e avise o locador ou a imobiliária por escrito no mesmo dia, para o registro ficar perto da mudança.' },
    ],
  },
  'find-hidden-nails-reclaimed-wood': {
    badge: 'Detector • Madeira reaproveitada',
    shortTitle: 'Pregos escondidos na madeira velha',
    title: 'Ache pregos escondidos em madeira reaproveitada',
    excerpt: 'Escaneie madeira de palete e vigas velhas com o magnetômetro do iPhone antes de lixar ou serrar e marque cada prego.',
    steps: [
      { title: 'Limpe a tábua e olhe primeiro', body: 'Escove a sujeira e confira os dois lados e as bordas: cabeças de prego, manchas de ferrugem e furos tapados. O olho pega o visível; o magnetômetro é para o enterrado, quebrado ou sob a tinta.' },
      { title: 'Tire a capa magnética e calibre fora da tábua', body: 'Remova a capa MagSafe ou o suporte magnético e segure o iPhone plano, longe da tábua e das ferramentas, por 1–2 segundos para o StudFinder fixar uma base limpa.' },
      { title: 'Varra em grade lenta dos dois lados', body: 'Deslize o telefone plano em passadas sobrepostas, vire a tábua e repita. Um prego enterrado aparece como pico local de ΔµT; marque com giz ou fita e anote qual lado leu mais forte — costuma ser o mais perto do metal.' },
      { title: 'Arranque ou afunde e reescaneie', body: 'Tire cada prego marcado ou afunde abaixo da superfície e escaneie a tábua inteira de novo. A segunda passada pega pontas quebradas que a primeira mascarou; só um reescaneamento limpo libera a tábua para lixar ou serrar.' },
    ],
    checklist: ['Inspeção visual: cabeças, ferrugem, furos, bordas', 'Sem capa MagSafe; base longe da tábua e ferramentas', 'Grade lenta dos dois lados, marque cada pico', 'Arranque ou afunde, reescaneie e só então trabalhe'],
    faqs: [
      { q: 'Quais metais o magnetômetro do iPhone não detecta?', a: 'Ele reage a metal ferromagnético: pregos de ferro e a maioria dos parafusos de aço. Alumínio, cobre e latão não alteram o campo, e alguns parafusos inoxidáveis registram pouco, então um escaneamento tranquilo não prova ausência de metal.' },
      { q: 'Até que profundidade ele acha uma ponta quebrada?', a: 'Não há profundidade fixa: o sinal cai rápido com a distância, por isso os dois lados importam. Uma ponta perto do verso pode mal registrar pela frente e aparecer clara por trás.' },
      { q: 'Escaneamento limpo dispensa a inspeção visual?', a: 'Não. O escaneamento é uma segunda camada, não uma garantia. Use óculos de proteção ao lixar e serrar e pare se a lâmina ou a cinta tocar algo inesperado.' },
    ],
  },
};

const LOCALE_OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  'zh-cn': ZH_CN_OVERRIDES,
  'zh-tw': ZH_TW_OVERRIDES,
  ja: JA_OVERRIDES,
  ko: KO_OVERRIDES,
  es: ES_OVERRIDES,
  de: DE_OVERRIDES,
  fr: FR_OVERRIDES,
  'pt-br': PT_BR_OVERRIDES,
};

export function getGuidesForLocale(locale: LocaleCode): GuideItem[] {
  const overrides = LOCALE_OVERRIDES[locale];
  if (!overrides) return EN_GUIDES;
  return EN_GUIDES.map((base) => {
    const ov = overrides[base.slug as GuideSlug];
    if (!ov) return base;
    return {
      ...base,
      ...ov,
    };
  });
}

export function getGuideBySlug(locale: LocaleCode, slug: string): GuideItem | undefined {
  return getGuidesForLocale(locale).find((g) => g.slug === slug);
}

export function getRelatedGuides(locale: LocaleCode, currentSlug: string, count = 3): GuideItem[] {
  const all = getGuidesForLocale(locale);
  const current = all.find((g) => g.slug === currentSlug);
  const sameCat = all.filter((g) => g.slug !== currentSlug && g.category === current?.category);
  const others = all.filter((g) => g.slug !== currentSlug && g.category !== current?.category);
  return [...sameCat, ...others].slice(0, count);
}
