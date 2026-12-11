import type { LocaleCode } from './locales';

export interface DemoStepCopy {
  badge: string;
  title: string;
  desc: string;
  checks: string[];
}

export interface UiCopy {
  seoTitle: string;
  seoDescription: string;
  navGuides: string;
  navHow: string;
  navPricing: string;
  navGetApp: string;
  heroPill: string;
  heroTitle: string;
  heroLead: string;
  ctaAppStoreSmall: string;
  ctaExploreGuides: string;
  ctaDownloadNow: string;
  heroChips: string[];
  demoAriaLabel: string;
  demoPause: string;
  demoPlay: string;
  demoSteps: DemoStepCopy[];
  howEyebrow: string;
  howTitle: string;
  howSub: string;
  howSteps: { title: string; desc: string }[];
  mode1Tag: string;
  mode1Title: string;
  mode1Desc: string;
  mode2Tag: string;
  mode2Title: string;
  mode2Desc: string;
  honestyTitle: string;
  honestyItems: string[];
  guidesEyebrow: string;
  guidesTitle: string;
  guidesSub: string;
  catAll: string;
  catDetector: string;
  catLevel: string;
  catRuler: string;
  catWatermark: string;
  catSafety: string;
  guideCountTemplate: string;
  guideChecklistTitle: string;
  keepReading: string;
  calloutTitle: string;
  calloutDesc: string;
  pricingEyebrow: string;
  pricingTitle: string;
  numbersTitle: string;
  numbersDesc: string;
  numbersItems: { value: string; label: string }[];
  proTitle: string;
  proDesc: string;
  planMonthlyName: string;
  planMonthlySub: string;
  planLifetimeName: string;
  planLifetimeSub: string;
  faqTitle: string;
  faqs: { q: string; a: string }[];
  footerTagline: string;
  footerPrivacy: string;
  footerTerms: string;
  footerDownload: string;
  footerMoreApps: string;
  footerAppSublive: string;
  footerAppTmirror: string;
  footerAppSnapid: string;
  footerAppShrinkkit: string;
  footerAppBrowserCast: string;
  footerAppFinderx: string;
  footerAppTools: string;
}

const EN: UiCopy = {
  seoTitle: 'StudFinder — Metal Detector, Level & Watermark Camera',
  seoDescription:
    '4-in-1 iPhone toolbox: 50 Hz magnetometer metal detector, dual-axis level, calibrated cm/in ruler & photo angles, watermark camera. Offline, no account.',
  navGuides: 'Guides',
  navHow: 'How it works',
  navPricing: 'Pricing',
  navGetApp: 'Get the app',
  heroPill: '4-in-1 Toolbox • 100% On-Device',
  heroTitle: 'StudFinder — metal & field toolbox on iPhone',
  heroLead:
    'Detect ferromagnetic fasteners and metal studs with your iPhone magnetometer, level shelves on dual axes, measure lengths and photo angles, and log site work with a timestamped watermark camera — offline, with no account.',
  ctaAppStoreSmall: 'Download on the',
  ctaExploreGuides: 'Browse 12 guides',
  ctaDownloadNow: 'Get StudFinder on App Store',
  heroChips: ['iOS 17+', '4 Field Tools', 'No Account', 'Offline Ready'],
  demoAriaLabel: 'StudFinder 4-tool workflow preview',
  demoPause: '❚❚ Pause demo',
  demoPlay: '▶ Play demo',
  demoSteps: [
    {
      badge: '1 / 4 · Metal & Magnetic Detector',
      title: 'Zero baseline & scan for ferromagnetic peaks',
      desc: 'Hold steady for 1–2 seconds to lock a robust median baseline, then sweep slowly across drywall to spot screws, nails, or metal studs in µT.',
      checks: ['~50 Hz Magnetometer', 'Signed ΔµT & Intensity', 'Sound + Haptic Alerts'],
    },
    {
      badge: '2 / 4 · Dual-Axis Bubble Level',
      title: 'Level frames & shelves on X and Y axes',
      desc: 'Live gravity-vector tilt readout with a fluid bubble indicator and custom reference-surface calibration for uneven tables or camera bumps.',
      checks: ['Dual-Axis X/Y Tilt', 'Reference Calibration', 'One-Tap Reset'],
    },
    {
      badge: '3 / 4 · Screen Ruler & Angle Tool',
      title: 'Calibrated cm/inch ruler & 3-point photo angles',
      desc: 'Scroll a 0–100 cm dual-side ruler (1 mm & 1/8 in ticks) or switch to camera/photo mode to measure 0–180° angles with draggable vertices.',
      checks: ['0–100 cm / Inch', 'Physical Ruler Calibration', 'Multi-Angle Photo Overlay'],
    },
    {
      badge: '4 / 4 · Watermark Camera',
      title: 'Document wall marks with notes & timestamps',
      desc: 'Snap inspection photos with date, time, custom notes, and optional off-by-default location address — saved straight to your Photo Library.',
      checks: ['Timestamp + Notes', 'Optional Location', 'Saved Locally Only'],
    },
  ],
  howEyebrow: 'How it works',
  howTitle: 'Four field tools, one clean workflow',
  howSub: 'Built on Core Motion, AVFoundation, and on-device processing — no cloud servers, no login, and clear safety boundaries.',
  howSteps: [
    {
      title: 'Stabilize & baseline',
      desc: 'Remove MagSafe cases or magnetic accessories, hold the iPhone flat against a quiet wall spot for 1–2 seconds, and lock the background field.',
    },
    {
      title: 'Sweep & confirm peaks',
      desc: 'Move smoothly across the wall and watch ΔµT and the relative intensity bar. Re-scan vertically and from the opposite direction to confirm.',
    },
    {
      title: 'Level, measure & mark',
      desc: 'Switch directly to the dual-axis bubble level, calibrated cm/in screen ruler, or camera angle tool to line up hardware before mounting.',
    },
    {
      title: 'Log with watermark photo',
      desc: 'Capture a photo with timestamp and project notes so you remember where fasteners and reference lines sit without saving scan history.',
    },
  ],
  mode1Tag: 'Core Sensor',
  mode1Title: 'Magnetic & Motion Precision',
  mode1Desc:
    'Samples Core Motion at ~50 Hz with median/MAD noise estimation and hysteresis state transitions to filter out brief hand jitter.',
  mode2Tag: 'Visual & Measure',
  mode2Title: 'Calibrated Ruler, Angles & Watermarks',
  mode2Desc:
    'Calibrate the on-screen ruler against a real ruler, measure 2D angles in camera or gallery photos, and stamp notes onto inspection shots.',
  honestyTitle: 'What StudFinder does — and what it does NOT claim',
  honestyItems: [
    'Magnetometer detection senses magnetic-field changes caused by ferromagnetic metal (drywall screws, nails, metal studs, brackets) — it does NOT directly detect wood.',
    'It does NOT identify material type, object depth, live AC electrical wiring, or non-metallic PVC/copper pipes, and a magnetic peak does not guarantee safe drilling.',
    'Screen ruler accuracy depends on device display specs or physical ruler calibration; photo angle measurements are 2D image-plane angles affected by perspective.',
    'All sensor processing, photos, and notes run on-device. Scan sessions are not persisted as history; optional location watermarks are off by default.',
  ],
  guidesEyebrow: 'Guides & Tutorials',
  guidesTitle: 'Practical guides for every tool',
  guidesSub: 'Learn how magnetometer stud finding works, how to calibrate your level and ruler, and how to avoid false positives.',
  catAll: 'All (12)',
  catDetector: 'Metal Detector',
  catLevel: 'Bubble Level',
  catRuler: 'Ruler & Angle',
  catWatermark: 'Watermark Cam',
  catSafety: 'Safety & Specs',
  guideCountTemplate: 'Showing {shown} of {total} guides',
  guideChecklistTitle: 'Quick checklist',
  keepReading: 'More StudFinder guides',
  calloutTitle: 'Keep a reliable 4-in-1 toolbox in your pocket',
  calloutDesc: 'Free to download with all four core tools. Upgrade to StudFinder Plus anytime for unlimited use, zero ads, and custom watermark styles.',
  pricingEyebrow: 'Specs & Pricing',
  pricingTitle: 'Built for honest, offline field work',
  numbersTitle: 'By the numbers',
  numbersDesc: 'Every tool is engineered around real iPhone hardware sensors and transparent physical limits.',
  numbersItems: [
    { value: '4 Tools', label: 'Detector, level, ruler/angle, watermark cam' },
    { value: '~50 Hz', label: 'Core Motion magnetometer sampling rate' },
    { value: '0–100 cm', label: 'Scrollable dual-side ruler (mm & 1/8 in)' },
    { value: '0 Upload', label: 'Sensor data & photos stay on your iPhone' },
  ],
  proTitle: 'Free vs. StudFinder Plus',
  proDesc: 'All four core tools work offline out of the box. StudFinder Plus removes ads and unlocks unlimited sessions plus custom watermark styles.',
  planMonthlyName: 'StudFinder Plus Monthly',
  planMonthlySub: '7-day free trial, then auto-renewing monthly. Cancel anytime in Apple ID Settings.',
  planLifetimeName: 'StudFinder Plus Lifetime',
  planLifetimeSub: 'One-time non-consumable purchase. Family Shareable, no recurring fees.',
  faqTitle: 'Frequently asked questions',
  faqs: [
    {
      q: 'Can an iPhone actually find wall studs?',
      a: 'An iPhone magnetometer detects changes in the surrounding magnetic field caused by ferromagnetic metal — such as drywall screws, nails, or steel studs. Because wood itself is not magnetic, you locate wood studs indirectly by finding the vertical line of screws or nails fastening the drywall to the stud.',
    },
    {
      q: 'Does StudFinder detect live electrical wires or plastic pipes?',
      a: 'No. A smartphone magnetometer cannot reliably detect live AC wiring, non-magnetic copper, or PVC pipes, nor can it measure depth behind a wall. Always use dedicated professional detection equipment before drilling into unknown walls.',
    },
    {
      q: 'Why should I remove my MagSafe case before scanning?',
      a: 'MagSafe rings and magnetic wallet accessories create strong local magnetic fields right next to the iPhone sensor, which can saturate readings or cause false spikes as your hand shifts. Removing magnetic cases gives a clean baseline.',
    },
    {
      q: 'How accurate is the screen ruler and bubble level?',
      a: 'The screen ruler uses verified device display metrics and lets you fine-tune with a physical ruler (saving calibration per device). The bubble level computes dual-axis tilt from the gravity vector and supports custom reference-surface calibration to compensate for camera bumps.',
    },
    {
      q: 'Are my photos, location, or scan readings uploaded anywhere?',
      a: 'No. Sensor readings are processed in memory on your iPhone and are not stored as scan history. Watermark photos are saved locally to your system Photo Library, and the location watermark is off by default unless you enable it.',
    },
  ],
  footerTagline: 'Metal Detector, Level, Ruler & Watermark Camera for iOS',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Service',
  footerDownload: 'Download on App Store',
  footerMoreApps: 'More apps',
  footerAppSublive: 'SubLive — live subtitles for any video',
  footerAppTmirror: 'TMirror — mirror your iPhone to the Tesla screen',
  footerAppSnapid: 'SnapID — passport & ID photos',
  footerAppShrinkkit: 'ShrinkKit — compress videos on iPhone',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — mirror iPhone to any browser',
  footerAppFinderx: 'FinderX — right-click new file on Mac Finder',
  footerAppTools: 'Subtitle tools — convert & merge SRT/VTT/ASS subtitles',
};

const ZH_CN: UiCopy = {
  ...EN,
  seoTitle: 'StudFinder — 金属磁场探测、水平仪、屏幕尺与水印相机',
  seoDescription:
    'iPhone 四合一装修改造工具箱：50 Hz 磁力计金属探测、双轴水平仪、可校准厘米/英寸尺与照片测角、施工水印相机，离线可用、无需账号。',
  navGuides: '使用指南',
  navHow: '工作原理',
  navPricing: '版本与权益',
  navGetApp: '获取应用',
  heroPill: '四合一工具箱 • 本地离线处理',
  heroTitle: 'StudFinder — iPhone 金属探测与测量工具箱',
  heroLead:
    '利用 iPhone 内置磁力计探测墙体内的铁磁螺丝、钉子与金属龙骨，搭配双轴水平仪、可校准屏幕尺/照片测角以及施工水印相机——无需账号，核心工具离线可用。',
  ctaAppStoreSmall: 'App Store 下载',
  ctaExploreGuides: '浏览 12 篇指南',
  ctaDownloadNow: '前往 App Store 获取 StudFinder',
  heroChips: ['iOS 17+', '四大实用工具', '无需账号', '本地离线'],
  demoAriaLabel: 'StudFinder 四大工具流程演示',
  demoPause: '❚❚ 暂停演示',
  demoPlay: '▶ 继续演示',
  demoSteps: [
    {
      badge: '1 / 4 · 金属与磁场探测',
      title: '锁定现场基线，扫描铁磁异常峰值',
      desc: '贴墙静止 1–2 秒建立稳健中位数基线，缓慢平移即可观察总磁场 (µT) 与相对变化 (ΔµT)，定位螺丝、钉子或金属龙骨。',
      checks: ['~50 Hz 磁力计采样', '带符号 ΔµT 与强度条', '声音与触觉提示'],
    },
    {
      badge: '2 / 4 · 双轴水平仪',
      title: 'X/Y 双轴倾角与气泡水平校准',
      desc: '基于重力向量实时计算双轴倾角与气泡位置，支持已知水平面参考校准与一键恢复默认，抵消镜头凸起误差。',
      checks: ['双轴 X/Y 倾角', '参考面校准', '一键恢复默认'],
    },
    {
      badge: '3 / 4 · 屏幕尺与角度测量',
      title: '可校准双边尺与相机/照片三点测角',
      desc: '0–100 cm 上下拖动双边尺（1 mm 与 1/8 英寸刻度），并可直接进入相机或相册选图测量 0–180° 平面夹角。',
      checks: ['0–100 cm / 英寸', '实体尺精细校准', '多组角度叠加'],
    },
    {
      badge: '4 / 4 · 施工水印相机',
      title: '时间、备注与可选位置一键拍照留档',
      desc: '拍摄施工或打孔标记照片，自动叠加时间戳与自定义备注，位置水印默认关闭，照片仅保存在系统相册。',
      checks: ['时间戳 + 备注', '位置水印默认关闭', '仅存本地相册'],
    },
  ],
  howEyebrow: '工作原理',
  howTitle: '四个工具，一套顺手的现场流程',
  howSub: '基于 Core Motion 与 AVFoundation 本地运行——无云端服务器、无需登录，并清晰标明物理测量边界。',
  howSteps: [
    {
      title: '移除磁吸并归零基线',
      desc: '取下 MagSafe 磁吸壳或配件，将手机平稳贴近墙面静止 1–2 秒，锁定当前背景磁场基线。',
    },
    {
      title: '缓慢扫测并双向复核',
      desc: '匀速移动手机观察 ΔµT 与强度条变化；发现峰值后建议上下及反向复扫确认位置。',
    },
    {
      title: '水平仪、尺子与测角对齐',
      desc: '直接切换双轴水平仪、可校准屏幕尺或相机测角工具，在安装挂架或画框前完成对齐。',
    },
    {
      title: '水印相机拍照留档',
      desc: '用水印相机拍下墙面标记与备注，方便后续施工核对，应用本身不保存扫描历史记录。',
    },
  ],
  mode1Tag: '传感器核心',
  mode1Title: '磁场与姿态算法',
  mode1Desc: '约 50 Hz 采样结合中位数/MAD 噪声估计与滞回状态机，减少手部轻微晃动导致的误报。',
  mode2Tag: '视觉与测量',
  mode2Title: '物理校准尺、测角与留档',
  mode2Desc: '支持用实体尺校准屏幕刻度、在相机或相册图片上拖动三点测角，并将备注印在施工照片上。',
  honestyTitle: '能力边界与安全声明（必读）',
  honestyItems: [
    '磁力计仅感应铁磁性金属（如石膏板螺丝、铁钉、金属龙骨、金属支架）引起的磁场变化，不能直接探测木材。',
    '本应用不能识别墙体材质或深度，不能排除带电电线及非金属水管；磁场峰值不代表可安全打孔的龙骨中心。',
    '屏幕尺精度依赖机型参数或实体尺校准；照片测角为二维图像平面夹角，受透视影响，不代表三维角度。',
    '所有传感器计算与照片处理均在设备本地完成，不保存扫描历史；位置水印默认关闭。',
  ],
  guidesEyebrow: '指南与教程',
  guidesTitle: '覆盖四大工具的实用指南',
  guidesSub: '了解如何用手机磁力计辅助找墙内紧固件、校准水平仪与屏幕尺，以及如何避免常见误报。',
  catAll: '全部 (12)',
  catDetector: '金属探测',
  catLevel: '水平仪',
  catRuler: '尺子与测角',
  catWatermark: '水印相机',
  catSafety: '安全与原理',
  guideCountTemplate: '当前显示 {shown} / {total} 篇指南',
  guideChecklistTitle: '实操检查清单',
  keepReading: '更多 StudFinder 指南',
  calloutTitle: '把可靠的四合一测量工具箱装进口袋',
  calloutDesc: '免费下载即可使用四大核心工具；升级 StudFinder Plus 可享无限次使用、去广告与自定义水印样式。',
  pricingEyebrow: '规格与定价',
  pricingTitle: '诚实透明的离线现场工具',
  numbersTitle: '核心参数一览',
  numbersDesc: '围绕真实 iPhone 硬件传感器打造，参数与物理限制公开透明。',
  numbersItems: [
    { value: '4 大工具', label: '金属探测、水平仪、尺子/测角、水印相机' },
    { value: '~50 Hz', label: 'Core Motion 磁力计采样频率' },
    { value: '0–100 cm', label: '可拖动双边尺（毫米与 1/8 英寸刻度）' },
    { value: '0 上传', label: '传感器数据与照片仅保留在本地设备' },
  ],
  proTitle: '免费版与 StudFinder Plus',
  proDesc: '四大核心工具开箱离线可用。StudFinder Plus 提供无限次数、去除广告及自定义水印样式。',
  planMonthlyName: 'StudFinder Plus 月度订阅',
  planMonthlySub: '含 7 天免费试用，随后按月自动续订，可随时在 Apple ID 设置中取消。',
  planLifetimeName: 'StudFinder Plus 终身买断',
  planLifetimeSub: '一次性非消耗型购买，支持家人共享，无后续续费。',
  faqTitle: '常见问题',
  faqs: [
    {
      q: 'iPhone 真的能找到墙里的龙骨吗？',
      a: 'iPhone 磁力计可以感应铁磁性金属（如固定石膏板的螺丝、铁钉或轻钢龙骨）引起的磁场变化。木材本身不具磁性，因此通常是通过纵向排列的螺丝/钉子来间接定位木龙骨。',
    },
    {
      q: 'StudFinder 能探测电线或塑料水管吗？',
      a: '不能。手机磁力计无法可靠探测带电电线、非磁性铜管或 PVC 塑料管，也无法测量埋深。在未知墙体打孔前，请务必使用专业墙体探测仪并注意施工安全。',
    },
    {
      q: '为什么扫描前建议取下 MagSafe 手机壳？',
      a: 'MagSafe 磁环与磁吸卡包会在手机传感器附近产生极强的固定磁场，容易导致读数饱和或手部轻微转动时出现虚假峰值。取下磁吸配件能获得更稳定的基线。',
    },
    {
      q: '屏幕尺和水平仪有多准确？',
      a: '屏幕尺内置机型屏幕参数并支持用实体尺手动校准（按设备保存）；水平仪通过重力向量计算双轴倾角，并支持已知水平面校准以抵消摄像头凸起带来的误差。',
    },
    {
      q: '我的照片、位置或扫描数据会上传服务器吗？',
      a: '不会。传感器数据仅在内存中实时处理，不保存扫描历史；水印照片仅保存到您的系统相册，且位置水印默认关闭，仅在您主动开启并授权后使用。',
    },
  ],
  footerTagline: 'iOS 金属磁场探测、水平仪、屏幕尺与水印相机',
  footerPrivacy: '隐私政策',
  footerTerms: '服务条款',
  footerDownload: '前往 App Store 下载',
  footerMoreApps: '其他 App',
  footerAppSublive: 'SubLive — 任何视频的实时字幕',
  footerAppTmirror: 'TMirror — 把 iPhone 投到特斯拉屏幕',
  footerAppSnapid: 'SnapID — 护照与证件照',
  footerAppShrinkkit: 'ShrinkKit — 在 iPhone 上压缩视频',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — 把 iPhone 投到浏览器',
  footerAppFinderx: 'FinderX — Mac Finder 右键新建文件',
  footerAppTools: '字幕工具 — SRT/VTT/ASS 字幕转换与合并',
};

const ZH_TW: UiCopy = {
  ...ZH_CN,
  seoTitle: 'StudFinder — 金屬磁場探測、水平儀、螢幕尺與浮水印相機',
  seoDescription:
    'iPhone 四合一裝修測量工具箱：50 Hz 磁力計金屬探測、雙軸水平儀、可校準公分/英吋尺與照片測角、施工浮水印相機，離線可用、無需帳號。',
  navGuides: '使用指南',
  navHow: '運作原理',
  navPricing: '版本與權益',
  navGetApp: '取得 App',
  heroPill: '四合一工具箱 • 本機離線處理',
  heroTitle: 'StudFinder — iPhone 金屬探測與測量工具箱',
  heroLead:
    '利用 iPhone 內建磁力計偵測牆體內的鐵磁螺絲、釘子與金屬龍骨，搭配雙軸水平儀、可校準螢幕尺/照片測角以及施工浮水印相機——無需帳號，核心工具離線可用。',
  ctaExploreGuides: '瀏覽 12 篇指南',
  ctaDownloadNow: '前往 App Store 取得 StudFinder',
  heroChips: ['iOS 17+', '四大實用工具', '無需帳號', '本機離線'],
  demoPause: '❚❚ 暫停示範',
  demoPlay: '▶ 繼續示範',
  catAll: '全部 (12)',
  catDetector: '金屬探測',
  catLevel: '水平儀',
  catRuler: '尺規與測角',
  catWatermark: '浮水印相機',
  catSafety: '安全與原理',
  guideCountTemplate: '目前顯示 {shown} / {total} 篇指南',
  guideChecklistTitle: '實作檢查清單',
  keepReading: '更多 StudFinder 指南',
  footerTagline: 'iOS 金屬磁場探測、水平儀、螢幕尺與浮水印相機',
  footerPrivacy: '隱私權政策',
  footerTerms: '服務條款',
  footerDownload: '前往 App Store 下載',
  footerMoreApps: '其他 App',
  footerAppSublive: 'SubLive — 任何影片的即時字幕',
  footerAppTmirror: 'TMirror — 把 iPhone 投到特斯拉螢幕',
  footerAppSnapid: 'SnapID — 護照與證件照',
  footerAppShrinkkit: 'ShrinkKit — 在 iPhone 上壓縮影片',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — 把 iPhone 投到瀏覽器',
  footerAppFinderx: 'FinderX — Mac Finder 右鍵新增檔案',
  footerAppTools: '字幕工具 — SRT/VTT/ASS 字幕轉換與合併',
};

const JA: UiCopy = {
  ...EN,
  seoTitle: 'StudFinder — 磁気金属探知機・水準器・定規・透かしカメラ',
  seoDescription:
    'iPhone向け4-in-1 DIYツールボックス：50Hz磁気センサー金属探知、2軸水準器、較正可能な定規＆角度測定、タイムスタンプ透かしカメラ。オフライン対応。',
  navGuides: 'ガイド',
  navHow: '仕組み',
  navPricing: '料金',
  navGetApp: '入手する',
  heroPill: '4-in-1 ツールボックス • 完全オンデバイス',
  heroTitle: 'StudFinder — iPhone用 金属探知＆計測ツール',
  heroLead:
    'iPhoneの磁気センサーで壁内のネジ・釘・金属スタッドを検知。2軸水準器、較正対応の画面定規・写真角度ツール、施工記録用透かしカメラを1つに。',
  ctaAppStoreSmall: 'App Store でダウンロード',
  ctaExploreGuides: '12本のガイドを見る',
  ctaDownloadNow: 'App Store で StudFinder を入手',
  heroChips: ['iOS 17+', '4つのツール', 'アカウント不要', 'オフライン対応'],
  catAll: 'すべて (12)',
  catDetector: '金属探知',
  catLevel: '水準器',
  catRuler: '定規・角度',
  catWatermark: '透かしカメラ',
  catSafety: '安全・仕様',
  guideCountTemplate: '{total}件中 {shown}件を表示',
  guideChecklistTitle: 'チェックリスト',
  keepReading: 'その他のガイド',
  footerPrivacy: 'プライバシーポリシー',
  footerTerms: '利用規約',
  footerDownload: 'App Store でダウンロード',
  footerMoreApps: 'その他のアプリ',
  footerAppSublive: 'SubLive — あらゆる動画にリアルタイム字幕',
  footerAppTmirror: 'TMirror — iPhoneをテスラの画面にミラーリング',
  footerAppSnapid: 'SnapID — パスポート・証明写真',
  footerAppShrinkkit: 'ShrinkKit — iPhoneで動画を圧縮',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — iPhoneをブラウザにミラーリング',
  footerAppFinderx: 'FinderX — MacのFinderで右クリック新規ファイル',
  footerAppTools: '字幕ツール — SRT/VTT/ASS字幕の変換・結合',
};

const KO: UiCopy = {
  ...EN,
  seoTitle: 'StudFinder — 자기장 금속 탐지기, 수평계, 자 & 워터마크 카메라',
  seoDescription:
    'iPhone용 4-in-1 DIY 툴박스: 50Hz 자기장 금속 탐지, 듀얼 축 수평계, 교정 가능한 화면 자 및 사진 각도 측정, 워터마크 카메라. 오프라인 지원.',
  navGuides: '가이드',
  navHow: '작동 방식',
  navPricing: '가격',
  navGetApp: '앱 받기',
  heroPill: '4-in-1 툴박스 • 100% 온디바이스',
  heroTitle: 'StudFinder — iPhone 금속 탐지 & 측정 툴박스',
  heroLead:
    'iPhone 지자기 센서로 벽 속 나사·못·금속 스터드를 찾고, 듀얼 축 수평계, 교정 가능한 화면 자 및 사진 각도 측정, 작업 기록용 워터마크 카메라까지 오프라인으로 사용하세요.',
  ctaExploreGuides: '12개 가이드 보기',
  ctaDownloadNow: 'App Store에서 StudFinder 받기',
  heroChips: ['iOS 17+', '4가지 도구', '계정 불필요', '오프라인 지원'],
  catAll: '전체 (12)',
  catDetector: '금속 탐지',
  catLevel: '수평계',
  catRuler: '자 & 각도',
  catWatermark: '워터마크 카메라',
  catSafety: '안전 & 사양',
  guideCountTemplate: '총 {total}개 중 {shown}개 표시',
  guideChecklistTitle: '체크리스트',
  keepReading: '더 많은 가이드',
  footerPrivacy: '개인정보 처리방침',
  footerTerms: '이용약관',
  footerDownload: 'App Store에서 다운로드',
  footerMoreApps: '다른 앱',
  footerAppSublive: 'SubLive — 모든 동영상 실시간 자막',
  footerAppTmirror: 'TMirror — iPhone을 테슬라 화면에 미러링',
  footerAppSnapid: 'SnapID — 여권·증명사진',
  footerAppShrinkkit: 'ShrinkKit — iPhone에서 동영상 압축',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — iPhone을 브라우저에 미러링',
  footerAppFinderx: 'FinderX — Mac Finder 우클릭 새 파일',
  footerAppTools: '자막 도구 — SRT/VTT/ASS 자막 변환·병합',
};

const ES: UiCopy = {
  ...EN,
  seoTitle: 'StudFinder — Detector de Metales, Nivel, Regla y Cámara',
  seoDescription:
    'Caja 4 en 1 para iPhone: detector magnético de 50 Hz, nivel de burbuja dual, regla calibrable, ángulos en fotos y cámara con marca de agua. Sin conexión.',
  navGuides: 'Guías',
  navHow: 'Cómo funciona',
  navPricing: 'Precios',
  navGetApp: 'Descargar',
  heroPill: '4 Herramientas • 100% En el Dispositivo',
  heroTitle: 'StudFinder — detector de metales y medición en iPhone',
  heroLead:
    'Detecta tornillos, clavos y perfiles metálicos con el magnetómetro de tu iPhone, nivela en dos ejes, mide longitudes y ángulos en fotos, y documenta obras con marca de agua sin conexión.',
  ctaExploreGuides: 'Ver 12 guías',
  ctaDownloadNow: 'Obtener StudFinder en App Store',
  heroChips: ['iOS 17+', '4 Herramientas', 'Sin Cuenta', 'Modo Offline'],
  catAll: 'Todas (12)',
  catDetector: 'Detector',
  catLevel: 'Nivel',
  catRuler: 'Regla y Ángulo',
  catWatermark: 'Cámara',
  catSafety: 'Seguridad',
  guideCountTemplate: 'Mostrando {shown} de {total} guías',
  guideChecklistTitle: 'Lista rápida',
  keepReading: 'Más guías de StudFinder',
  footerPrivacy: 'Privacidad',
  footerTerms: 'Términos',
  footerDownload: 'Descargar en App Store',
  footerMoreApps: 'Más apps',
  footerAppSublive: 'SubLive — subtítulos en vivo para cualquier video',
  footerAppTmirror: 'TMirror — refleja tu iPhone en la pantalla del Tesla',
  footerAppSnapid: 'SnapID — fotos de pasaporte e identificación',
  footerAppShrinkkit: 'ShrinkKit — comprime videos en el iPhone',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — refleja el iPhone en cualquier navegador',
  footerAppFinderx: 'FinderX — archivo nuevo con clic derecho en Finder',
  footerAppTools: 'Herramientas de subtítulos — convierte y une subtítulos SRT/VTT/ASS',
};

const DE: UiCopy = {
  ...EN,
  seoTitle: 'StudFinder — Metalldetektor, Wasserwaage, Lineal, Kamera',
  seoDescription:
    '4-in-1 Werkzeugkasten für iPhone: 50-Hz-Magnetometer, 2-Achs-Wasserwaage, kalibrierbares Lineal & Fotowinkel-Tool, Wasserzeichen-Kamera. Offline nutzbar.',
  navGuides: 'Ratgeber',
  navHow: 'Funktion',
  navPricing: 'Preise',
  navGetApp: 'App laden',
  heroPill: '4-in-1 Toolbox • 100% Lokal',
  heroTitle: 'StudFinder — Metalldetektor & Messtools für iPhone',
  heroLead:
    'Erkenne ferromagnetische Schrauben, Nägel und Metallständer per iPhone-Magnetometer, richte Regale per 2-Achs-Wasserwaage aus, miss Längen und Fotowinkel und dokumentiere Baustellen offline.',
  ctaExploreGuides: '12 Ratgeber ansehen',
  ctaDownloadNow: 'StudFinder im App Store laden',
  heroChips: ['iOS 17+', '4 Werkzeuge', 'Kein Konto', 'Offline-fähig'],
  catAll: 'Alle (12)',
  catDetector: 'Metalldetektor',
  catLevel: 'Wasserwaage',
  catRuler: 'Lineal & Winkel',
  catWatermark: 'Kamera',
  catSafety: 'Sicherheit',
  guideCountTemplate: '{shown} von {total} Ratgebern',
  guideChecklistTitle: 'Checkliste',
  keepReading: 'Weitere Ratgeber',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
  footerDownload: 'Im App Store laden',
  footerMoreApps: 'Weitere Apps',
  footerAppSublive: 'SubLive — Live-Untertitel für jedes Video',
  footerAppTmirror: 'TMirror — iPhone auf den Tesla-Bildschirm spiegeln',
  footerAppSnapid: 'SnapID — Pass- & Ausweisfotos',
  footerAppShrinkkit: 'ShrinkKit — Videos auf dem iPhone komprimieren',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — iPhone in jeden Browser spiegeln',
  footerAppFinderx: 'FinderX — neue Datei per Rechtsklick im Mac Finder',
  footerAppTools: 'Untertitel-Tools — SRT/VTT/ASS-Untertitel konvertieren & zusammenführen',
};

const FR: UiCopy = {
  ...EN,
  seoTitle: 'StudFinder — Métaux, Niveau, Règle & Caméra Filigrane',
  seoDescription:
    'Boîte à outils 4-en-1 sur iPhone : détecteur magnétique 50 Hz, niveau double axe, règle calibrable, angles sur photo et caméra avec filigrane. 100 % hors ligne.',
  navGuides: 'Guides',
  navHow: 'Fonctionnement',
  navPricing: 'Tarifs',
  navGetApp: 'Télécharger',
  heroPill: '4 Outils en 1 • 100% Sur l’Appareil',
  heroTitle: 'StudFinder — détecteur de métaux et outils de mesure iPhone',
  heroLead:
    'Repérez vis, clous et montants métalliques grâce au magnétomètre de votre iPhone, utilisez le niveau double axe, la règle calibrée, la mesure d’angles photo et la caméra horodatée hors ligne.',
  ctaExploreGuides: 'Parcourir 12 guides',
  ctaDownloadNow: 'Télécharger StudFinder sur l’App Store',
  heroChips: ['iOS 17+', '4 Outils', 'Sans Compte', 'Hors Ligne'],
  catAll: 'Tous (12)',
  catDetector: 'Détecteur',
  catLevel: 'Niveau',
  catRuler: 'Règle & Angle',
  catWatermark: 'Caméra',
  catSafety: 'Sécurité',
  guideCountTemplate: '{shown} sur {total} guides affichés',
  guideChecklistTitle: 'Liste de contrôle',
  keepReading: 'Autres guides StudFinder',
  footerPrivacy: 'Confidentialité',
  footerTerms: 'Conditions',
  footerDownload: 'Télécharger sur l’App Store',
  footerMoreApps: 'Autres apps',
  footerAppSublive: 'SubLive — sous-titres en direct pour toute vidéo',
  footerAppTmirror: 'TMirror — affichez votre iPhone sur l’écran Tesla',
  footerAppSnapid: 'SnapID — photos de passeport et d’identité',
  footerAppShrinkkit: 'ShrinkKit — compressez vos vidéos sur iPhone',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — affichez l’iPhone dans un navigateur',
  footerAppFinderx: 'FinderX — nouveau fichier au clic droit dans le Finder',
  footerAppTools: 'Outils de sous-titres — convertir et fusionner des sous-titres SRT/VTT/ASS',
};

const PT_BR: UiCopy = {
  ...EN,
  seoTitle: 'StudFinder — Detector de Metais, Nível, Régua e Câmera',
  seoDescription:
    'Kit 4 em 1 para iPhone: detector magnético de 50 Hz, nível de bolha duplo, régua calibrável, ângulos em fotos e câmera com marca d’água. Offline.',
  navGuides: 'Guias',
  navHow: 'Como funciona',
  navPricing: 'Preços',
  navGetApp: 'Baixar app',
  heroPill: '4 Ferramentas • 100% No Dispositivo',
  heroTitle: 'StudFinder — detector de metais e medição no iPhone',
  heroLead:
    'Localize parafusos, pregos e perfis metálicos com o magnetômetro do iPhone, nivele em dois eixos, meça comprimentos e ângulos em fotos e registre obras com marca d’água sem internet.',
  ctaExploreGuides: 'Ver 12 guias',
  ctaDownloadNow: 'Baixar StudFinder na App Store',
  heroChips: ['iOS 17+', '4 Ferramentas', 'Sem Conta', 'Funciona Offline'],
  catAll: 'Todos (12)',
  catDetector: 'Detector',
  catLevel: 'Nível',
  catRuler: 'Régua e Ângulo',
  catWatermark: 'Câmera',
  catSafety: 'Segurança',
  guideCountTemplate: 'Mostrando {shown} de {total} guias',
  guideChecklistTitle: 'Checklist rápido',
  keepReading: 'Mais guias do StudFinder',
  footerPrivacy: 'Privacidade',
  footerTerms: 'Termos de Uso',
  footerDownload: 'Baixar na App Store',
  footerMoreApps: 'Outros apps',
  footerAppSublive: 'SubLive — legendas ao vivo para qualquer vídeo',
  footerAppTmirror: 'TMirror — espelhe o iPhone na tela do Tesla',
  footerAppSnapid: 'SnapID — fotos de passaporte e documentos',
  footerAppShrinkkit: 'ShrinkKit — comprima vídeos no iPhone',
  footerAppBrowserCast: 'Screen Mirroring: Browser Cast — espelhe o iPhone em qualquer navegador',
  footerAppFinderx: 'FinderX — novo arquivo com clique direito no Finder',
  footerAppTools: 'Ferramentas de legendas — converta e una legendas SRT/VTT/ASS',
};

const UI_MAP: Record<LocaleCode, UiCopy> = {
  en: EN,
  ja: JA,
  ko: KO,
  es: ES,
  de: DE,
  fr: FR,
  'pt-br': PT_BR,
  'zh-tw': ZH_TW,
  'zh-cn': ZH_CN,
};

export function getUiCopy(code: LocaleCode): UiCopy {
  return UI_MAP[code] ?? EN;
}
