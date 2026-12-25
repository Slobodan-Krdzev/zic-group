// Сите текстови и податоци за страницата /video се на едно место.
// Цените, резултатите и рецензиите се празни/„по договор“ додека не се внесат вистински податоци —
// не објавувајте измислени бројки.

export const CONTACT = {
  phone: "+389 78 728 336",
  phoneHref: "tel:+38978728336",
  email: "info@zicgroupbpo.com",
};

// Секој чекор: што правиме (desc) и што добивате на крајот (result).
export const PROCESS: { step: string; title: string; desc: string; result: string }[] = [
  {
    step: "01",
    title: "Разговор",
    desc: "20 минути без обврска. Ги разбираме вашиот бизнис и целите.",
    result: "Јасна слика за вашите цели и каква содржина ви треба.",
  },
  {
    step: "02",
    title: "Договор",
    desc: "Во рок од 24 часа добивате договор и закажуваме датум за снимање.",
    result: "Потпишан договор и закажан датум за снимање.",
  },
  {
    step: "03",
    title: "Подготовка",
    desc: "Ги пишуваме сценаријата. Вие трошите околу 30 минути за одобрување.",
    result: "Одобрени сценарија, подготвени за снимање.",
  },
  {
    step: "04",
    title: "Снимање",
    desc: "Еден ден снимање на локација покрива содржина за цел месец.",
    result: "Снимен материјал за цел месец содржина.",
  },
  {
    step: "05",
    title: "Испорака",
    desc: "4 готови видеа за 7 работни дена. Корекции во рок од 24 часа.",
    result: "4 готови видеа, подготвени за објава.",
  },
];

export type PackageId = "mesecen" | "branding" | "partnerstvo";

// price: null = „Цена по договор“ — клиентот не контактира за понуда.
export const PACKAGES: {
  id: PackageId;
  name: string;
  tagline: string;
  recommended: boolean;
  price: string | null;
  period: string;
  features: string[];
  cta: string;
}[] = [
  {
    id: "mesecen",
    name: "Месечен пакет",
    tagline: "Редовна содржина за социјалните мрежи.",
    recommended: true,
    price: "€899",
    period: "/ месец",
    features: [
      "4 професионални видеа месечно",
      "Сценарио, снимање и монтажа",
      "Титлови и Motion Graphics",
      "Вертикален формат за Reels, TikTok и Shorts",
      "Испорака за 7 работни дена",
    ],
    cta: "Сакам месечен пакет",
  },
  {
    id: "branding",
    name: "Брендинг видео",
    tagline: "Едно силно видео што ја раскажува приказната на вашиот бренд.",
    recommended: false,
    price: null,
    period: "",
    features: [
      "Концепт и сценарио по мерка",
      "Професионално снимање на локација",
      "Хоризонтална и вертикална верзија",
      "За веб-сајт, презентации и реклами",
    ],
    cta: "Побарај понуда",
  },
  {
    id: "partnerstvo",
    name: "Партнерство",
    tagline: "Долгорочна соработка по мерка на вашиот бизнис.",
    recommended: false,
    price: null,
    period: "",
    features: [
      "Обем на видеа по договор",
      "Посветен тим за вашиот бренд",
      "Стратегија и редовни анализи",
      "Приоритетна испорака",
    ],
    cta: "Контактирајте не",
  },
];

export const GUARANTEES = [
  { title: "Гаранција за испорака", desc: "Сите видеа за 7 работни дена од снимањето." },
  { title: "Гаранција за квалитет", desc: "Корекциите ги правиме во рок од 24 часа, без доплата." },
];

export const NOT_FIT = [
  "Барате најевтина опција на пазарот",
  "Ви треба само едно видео",
  "Очекувате резултати преку ноќ",
  "Немате контакт личност за одобрувања",
  "Не планирате содржината да ја користите долгорочно",
];

export const FIT = [
  "Водите сериозен бизнис и градите долгорочно онлајн",
  "Сакате јасна асоцијација за вашиот бренд",
  "Содржината ја гледате како градење доверба",
  "Немате време сами да ја произведувате",
  "Цените јасни услови и рокови",
  "Сакате партнер кој прво ќе го разбере вашиот бизнис",
];

export const FAQ: { q: string; a: string }[] = [
  {
    q: "Колку трае договорот и како се откажува?",
    a: "Минимум 3 месеци, бидејќи резултатите доаѓаат од доследност. После тоа може да откажете со еден месец отказен рок.",
  },
  {
    q: "Колку од моето време ќе ви треба?",
    a: "Еден краток месечен разговор за стратегија, одобрување на сценаријата и присуство на денот на снимање. Околу 2 часа месечно.",
  },
  {
    q: "Што ако не сум задоволен од некое видео?",
    a: "Еден круг корекции е вклучен и ви го враќаме во рок од 24 часа.",
  },
  {
    q: "Со кои индустрии работите?",
    a: "Производство, градежништво, B2B, клиники, ресторани, хотели, ентериер и други. Пред снимање секогаш го запознаваме вашиот бизнис.",
  },
  {
    q: "Колку чини?",
    a: "Месечниот пакет (4 видеа) чини €899 месечно. За брендинг видео и партнерство цената зависи од обемот, контактирајте не и ќе ви испратиме понуда.",
  },
  {
    q: "Имам нов Instagram профил. Дали има смисла?",
    a: "Да, тоа може да биде и предност. Очекувањата ги поставуваме реално, растот доаѓа од доследност.",
  },
];

// Видеа во секцијата „Нашите партнери“. Два начина за додавање:
//  1) YouTube (Shorts или обично видео), само залепете го линкот:
//       { youtube: "https://youtube.com/shorts/XXXXXXXXXXX", title: "Наслов", client: "Име на фирма" },
//     Сопствена насловна слика (опционално): ставете ја во /public/videos/thumbnails и додадете
//       poster: "/videos/thumbnails/ime.jpg". Без неа се користи сликата од YouTube.
//  2) Фајл на серверот: ставете го во /public/videos, па:
//       { src: "/videos/klient-1.mp4", poster: "/videos/klient-1.jpg", title: "Наслов", client: "Име на фирма" },
// Ако видеата се непарен број, последното место се пополнува со „Видео наскоро“.
type VideoInfo = { title: string; client?: string };
export type ShowcaseVideo =
  | (VideoInfo & { youtube: string; poster?: string })
  | (VideoInfo & { src: string; poster?: string | null });

// ГЛАВНОТО ВИДЕО на почетната, веднаш под насловот (хоризонтално, 16:9).
// Кога ќе биде готово, заменете го null со еден од овие два начина:
//   YouTube:  { youtube: "https://youtu.be/XXXXXXXXXXX", poster: "/videos/main.jpg", title: "Zic Group" }
//   Фајл:     { src: "/videos/main.mp4", poster: "/videos/main.jpg", title: "Zic Group" }
// poster е насловната слика (1920x1080), ставете ја во /public/videos.
export const MAIN_VIDEO = {
  youtube: "https://youtu.be/olHLdbODs48",
  title: "Претворете 2 часа снимање месечно во нови клиенти",
} as ShowcaseVideo | null;

export const VIDEOS: ShowcaseVideo[] = [
  {
    youtube: "https://youtube.com/shorts/xc3W4MEhL8Q",
    poster: "/videos/thumbnails/mebling-01.jpg",
    title: "Mebling",
  },
  {
    youtube: "https://youtube.com/shorts/aBlprDh90f8",
    poster: "/videos/thumbnails/mebling-02.jpg",
    title: "Mebling",
  },
  {
    youtube: "https://youtube.com/shorts/Z4ARFSNxsc4",
    poster: "/videos/thumbnails/mebling-03.jpg",
    title: "Mebling",
  },
  {
    youtube: "https://youtube.com/shorts/6wCM_Hma8Do",
    poster: "/videos/thumbnails/paint-it-black-01.jpg",
    title: "Paint It Black",
  },
  {
    youtube: "https://youtube.com/shorts/rbyM4XpbPyA",
    poster: "/videos/thumbnails/gyro-house-01.jpg",
    title: "Gyro House",
  },
];

// Логоа во стаклената лента под „Нашите партнери“. Најдобро PNG/WEBP со проѕирна позадина,
// логото автоматски се прикажува бело. Нов бренд: ставете го фајлот во /public/Logos и додадете ред.
// width/height = вистинската големина на сликата; size = висина на екран во пиксели (за ситни/широки логоа).
export const PARTNER_LOGOS: { name: string; logo: string; width: number; height: number; size?: number }[] = [
  { name: "ClickTint", logo: "/Logos/clickTintLogo.png", width: 3120, height: 720, size: 32 },
  { name: "Triumph Motorcycles", logo: "/Logos/triumphLogo.webp", width: 685, height: 149, size: 32 },
  { name: "Masazeri.mk", logo: "/Logos/masazeriLogo.png", width: 287, height: 148, size: 48 },
  { name: "Smart-Locks", logo: "/Logos/smatlLocksLogo.webp", width: 128, height: 73, size: 64 },
  { name: "Hotel Sky", logo: "/Logos/skyhotel-logo.png", width: 300, height: 100, size: 44 },
  { name: "Ilios", logo: "/Logos/logo-ilios.png", width: 631, height: 631, size: 56 },
  { name: "Rigo", logo: "/Logos/Rigo.png", width: 324, height: 444, size: 56 },
  { name: "Ljupčo", logo: "/Logos/ljupco.webp", width: 349, height: 63, size: 28 },
];
