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
] as const;

export type GuideSlug = (typeof GUIDE_SLUGS)[number];

const EN_GUIDES: GuideItem[] = [
  {
    slug: 'find-wall-studs-with-iphone',
    category: 'detector',
    badge: 'Detector • Wall Scanning',
    shortTitle: 'Find Wall Studs with iPhone',
    title: 'How to Find Wall Studs Using Your iPhone Magnetometer',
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
    title: 'Magnetic Field Baseline Calibration & Noise Filtering Explained',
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
    title: 'Drywall Screws, Nails & Metal Studs: What You Actually Detect',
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
    title: 'Avoiding False Positives: MagSafe Cases, Speakers & Corner Beads',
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
    title: 'Using the Dual-Axis Bubble Level for Shelves, Frames & Appliances',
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
    title: 'Calibrating Your iPhone Level & Accounting for the Camera Bump',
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
    title: 'How to Calibrate the On-Screen Ruler (0–100 cm & 1/8 in)',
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
    title: 'Measuring Angles in Camera View & Saved Photos (0–180°)',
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
    title: 'Documenting Wall Scans & Site Work with the Watermark Camera',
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
    title: 'Optional Location Watermarks & On-Device Privacy Explained',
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
    title: 'iPhone Magnetometer vs. Dedicated Capacitance Stud Finders',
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
    title: 'Pre-Drilling Safety Checklist: Wires, Pipes & Load-Bearing Walls',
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
];

const ZH_CN_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: '金属探测 • 墙体扫测',
    shortTitle: '用 iPhone 找墙内螺丝与龙骨',
    title: '如何用 iPhone 磁力计辅助寻找墙内螺丝与金属龙骨',
    excerpt: '通过 Core Motion 磁场读数定位石膏板螺丝、铁钉与轻钢龙骨的实用步骤，并减少手部晃动误报。',
  },
  'magnetic-field-baseline-calibration': {
    badge: '金属探测 • 信号算法',
    shortTitle: '基线归零与噪声过滤原理',
    title: '磁场基线校准与噪声过滤原理解析',
    excerpt: '了解为何将 iOS 系统校准与现场基线分离，以及何时应该点击“重新归零”。',
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: '金属探测 • 墙体差异',
    shortTitle: '轻钢龙骨与木龙骨螺丝区别',
    title: '石膏板螺丝、铁钉与轻钢龙骨：磁场信号有何不同',
    excerpt: '学会区分木龙骨上的离散螺丝峰值与轻钢龙骨的连续磁场异常，以及瓷砖/厚墙的影响。',
  },
  'avoid-false-positives-wall-scanning': {
    badge: '金属探测 • 抗干扰',
    shortTitle: '避免 MagSafe 与金属角条误报',
    title: '如何避免虚假峰值：MagSafe 手机壳、扬声器与金属护角',
    excerpt: '常见室内磁干扰源排查，以及如何使用暂停、重新归零和双向复扫验证真实目标。',
  },
  'dual-axis-bubble-level-guide': {
    badge: '水平仪 • 对齐测量',
    shortTitle: '双轴气泡水平仪使用指南',
    title: '使用双轴气泡水平仪安装隔板、挂画与家具',
    excerpt: '利用重力向量同时读取 X/Y 双轴倾角，快速找平墙面隔板、相框与家电底座。',
  },
  'calibrate-iphone-level-camera-bump': {
    badge: '水平仪 • 误差校准',
    shortTitle: '校准水平仪与镜头凸起误差',
    title: '如何校准 iPhone 水平仪并抵消摄像头凸起误差',
    excerpt: '在已知水平面上保存参考姿态，消除手机摄像头模组凸起造成的微小倾角偏差。',
  },
  'calibrate-iphone-screen-ruler': {
    badge: '屏幕尺 • 物理校准',
    shortTitle: '屏幕尺校准（厘米与 1/8 英寸）',
    title: '如何用实体尺校准 iPhone 屏幕尺（0–100 cm）',
    excerpt: '使用可上下拖动的双边尺测量螺丝与钻头尺寸，并针对不同机型或显示缩放进行物理校准。',
  },
  'measure-angles-camera-photos': {
    badge: '角度测量 • 相机与相册',
    shortTitle: '相机取景与照片三点测角',
    title: '在相机取景或相册照片中测量平面夹角（0–180°）',
    excerpt: '支持多组三点角度叠加、定格画面与相册选图，并自动处理照片方向与透视提醒。',
  },
  'watermark-camera-inspection-logs': {
    badge: '水印相机 • 施工留档',
    shortTitle: '用施工水印相机拍照留档',
    title: '用施工水印相机记录墙面标记、时间与项目备注',
    excerpt: '在原分辨率照片上叠加时间戳与文字备注，仅保存到系统相册，不上传云端。',
  },
  'location-watermark-privacy': {
    badge: '水印相机 • 隐私控制',
    shortTitle: '可选位置水印与本地隐私',
    title: '可选位置水印如何工作：默认关闭与隐私保护说明',
    excerpt: '位置水印默认关闭，仅在您开启并授权后调用 Apple 地址解析，分享前可随时检查。',
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: '安全与对比 • 原理',
    shortTitle: '手机磁力计 vs 专业墙体探测仪',
    title: 'iPhone 磁力计与专业电容式墙体探测仪对比',
    excerpt: '客观对比手机内置磁力计与专业多传感器墙体扫描仪的适用场景与物理局限。',
  },
  'safe-drilling-checklist': {
    badge: '安全规范 • 打孔前必看',
    shortTitle: '打孔前安全检查清单',
    title: '墙面打孔前安全检查清单：电线、水管与承重墙',
    excerpt: '在石膏板、抹灰墙或混凝土墙面钻孔前，必须核对的安全步骤与专业工具建议。',
  },
};

const ZH_TW_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': {
    badge: '金屬探測 • 牆體掃測',
    shortTitle: '用 iPhone 找牆內螺絲與龍骨',
    title: '如何用 iPhone 磁力計輔助尋找牆內螺絲與金屬龍骨',
  },
  'magnetic-field-baseline-calibration': {
    badge: '金屬探測 • 訊號演算法',
    shortTitle: '基準歸零與雜訊過濾原理',
    title: '磁場基準校準與雜訊過濾原理解析',
  },
  'metal-studs-vs-wood-studs-nails': {
    badge: '金屬探測 • 牆體差異',
    shortTitle: '輕鋼龍骨與木龍骨螺絲區別',
    title: '石膏板螺絲、鐵釘與輕鋼龍骨：磁場訊號有何不同',
  },
  'avoid-false-positives-wall-scanning': {
    badge: '金屬探測 • 抗干擾',
    shortTitle: '避免 MagSafe 與金屬護角誤報',
    title: '如何避免虛假峰值：MagSafe 手機殼、喇叭與金屬護角',
  },
  'dual-axis-bubble-level-guide': {
    badge: '水平儀 • 對齊測量',
    shortTitle: '雙軸氣泡水平儀使用指南',
    title: '使用雙軸氣泡水平儀安裝層板、掛畫與家具',
  },
  'calibrate-iphone-level-camera-bump': {
    badge: '水平儀 • 誤差校準',
    shortTitle: '校準水平儀與鏡頭凸起誤差',
    title: '如何校準 iPhone 水平儀並抵銷鏡頭凸起誤差',
  },
  'calibrate-iphone-screen-ruler': {
    badge: '螢幕尺 • 實體校準',
    shortTitle: '螢幕尺校準（公分與 1/8 英吋）',
    title: '如何用實體尺校準 iPhone 螢幕尺（0–100 cm）',
  },
  'measure-angles-camera-photos': {
    badge: '角度測量 • 相機與相簿',
    shortTitle: '相機取景與照片三點測角',
    title: '在相機取景或相簿照片中測量平面夾角（0–180°）',
  },
  'watermark-camera-inspection-logs': {
    badge: '浮水印相機 • 施工留檔',
    shortTitle: '用施工浮水印相機拍照留檔',
    title: '用施工浮水印相機記錄牆面標記、時間與專案備註',
  },
  'location-watermark-privacy': {
    badge: '浮水印相機 • 隱私控制',
    shortTitle: '可選位置浮水印與本機隱私',
    title: '可選位置浮水印如何運作：預設關閉與隱私保護說明',
  },
  'iphone-magnetometer-vs-dedicated-stud-finder': {
    badge: '安全與對比 • 原理',
    shortTitle: '手機磁力計 vs 專業牆體探測儀',
    title: 'iPhone 磁力計與專業電容式牆體探測儀對比',
  },
  'safe-drilling-checklist': {
    badge: '安全規範 • 鑽孔前必看',
    shortTitle: '鑽孔前安全檢查清單',
    title: '牆面鑽孔前安全檢查清單：電線、水管與承重牆',
  },
};

const JA_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': { shortTitle: 'iPhoneで下地・金属を探す', title: 'iPhoneの磁気センサーで壁内のネジ・金属スタッドを探す方法' },
  'magnetic-field-baseline-calibration': { shortTitle: 'ベースライン較正とノイズ除去', title: '磁場ベースライン較正とノイズフィルタリングの仕組み' },
  'metal-studs-vs-wood-studs-nails': { shortTitle: '木下地のネジと軽量鉄骨の違い', title: '石膏ボードのネジ・釘・軽量鉄骨（LGS）の磁気反応の違い' },
  'avoid-false-positives-wall-scanning': { shortTitle: 'MagSafeケース等の誤検知対策', title: '誤検知を防ぐ：MagSafeケース・スピーカー・コーナービードの注意点' },
  'dual-axis-bubble-level-guide': { shortTitle: '2軸水準器で棚や額縁を水平に', title: '2軸気泡水準器を使った棚・額縁・家電の水平出しガイド' },
  'calibrate-iphone-level-camera-bump': { shortTitle: 'カメラ出っ張りの水準器較正', title: 'iPhone水準器の較正とカメラ突起による傾きの補正方法' },
  'calibrate-iphone-screen-ruler': { shortTitle: '画面定規の物理スケール較正', title: '画面定規（0–100 cm / 1/8インチ）を実物定規で較正する方法' },
  'measure-angles-camera-photos': { shortTitle: 'カメラ・写真で3点角度測定', title: 'カメラ映像や保存写真で平面角度（0–180°）を測定する方法' },
  'watermark-camera-inspection-logs': { shortTitle: '透かしカメラで施工記録を保存', title: '日時・メモ入り透かしカメラで壁面マーキングを記録する' },
  'location-watermark-privacy': { shortTitle: '位置情報透かしとプライバシー', title: '位置情報透かし（デフォルトOFF）とオンデバイス処理の仕組み' },
  'iphone-magnetometer-vs-dedicated-stud-finder': { shortTitle: 'iPhone vs 専用下地センサー', title: 'iPhone磁気センサーと専用静電容量式下地センサーの比較' },
  'safe-drilling-checklist': { shortTitle: '穴あけ前の安全チェックリスト', title: '壁への穴あけ前チェックリスト：配線・配管・耐力壁の確認' },
};

const KO_OVERRIDES: Partial<Record<GuideSlug, LocalizedGuideOverride>> = {
  'find-wall-studs-with-iphone': { shortTitle: 'iPhone으로 벽 스터드 찾기', title: 'iPhone 지자기 센서로 벽 속 나사와 금속 스터드 찾는 법' },
  'magnetic-field-baseline-calibration': { shortTitle: '기준선 영점 & 노이즈 필터링', title: '자기장 기준선 보정 및 노이즈 필터링 원리' },
  'metal-studs-vs-wood-studs-nails': { shortTitle: '목재 나사 vs 금속 스터드', title: '석고보드 나사, 못, 금속 스터드의 자기장 신호 차이' },
  'avoid-false-positives-wall-scanning': { shortTitle: 'MagSafe 등 오탐지 피하기', title: '오탐지 방지: MagSafe 케이스, 스피커 및 금속 코너비드' },
  'dual-axis-bubble-level-guide': { shortTitle: '듀얼 축 수평계 사용법', title: '선반과 액자 설치를 위한 듀얼 축 수평계 가이드' },
  'calibrate-iphone-level-camera-bump': { shortTitle: '카메라 섬 수평계 보정', title: 'iPhone 수평계 기준면 보정 및 카메라 돌출 오차 해결' },
  'calibrate-iphone-screen-ruler': { shortTitle: '화면 자 물리적 보정하기', title: '화면 자(0–100 cm / 1/8 인치) 실물 자로 보정하는 법' },
  'measure-angles-camera-photos': { shortTitle: '카메라/사진 3점 각도 측정', title: '카메라 화면 및 앨범 사진에서 각도(0–180°) 측정하기' },
  'watermark-camera-inspection-logs': { shortTitle: '워터마크 카메라 작업 기록', title: '워터마크 카메라로 벽면 표시와 작업 메모 남기기' },
  'location-watermark-privacy': { shortTitle: '위치 워터마크 및 개인정보', title: '선택적 위치 워터마크(기본 꺼짐)와 온디바이스 개인정보 보호' },
  'iphone-magnetometer-vs-dedicated-stud-finder': { shortTitle: 'iPhone vs 전용 스터드 탐지기', title: 'iPhone 지자기 센서와 전용 정전용량 스터드 탐지기 비교' },
  'safe-drilling-checklist': { shortTitle: '드릴 작업 전 안전 체크리스트', title: '벽면 드릴 작업 전 안전 체크리스트: 전선, 배관 및 내력벽' },
};

const LOCALE_OVERRIDES: Partial<Record<LocaleCode, Partial<Record<GuideSlug, LocalizedGuideOverride>>>> = {
  'zh-cn': ZH_CN_OVERRIDES,
  'zh-tw': ZH_TW_OVERRIDES,
  ja: JA_OVERRIDES,
  ko: KO_OVERRIDES,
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
