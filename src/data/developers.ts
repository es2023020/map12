import { compounds } from "./compounds";

export type Developer = {
  slug: string;
  name: string;
  count: number;
  logo: string;
  blurb: string;
  website?: string;
  foundingYear?: number;
  landBank?: string;
  unitsDelivered?: string;
  structure?: string;
};

const blurbs: Record<string, string> = {
  "Arab Developers Holding":
    "Arab Developers Holding — major master-plan real estate developer behind iconic projects like Nyoum October, Nyoum Pyramids, and Ashrafieh, specializing in Italian-inspired architectures and self-sufficient townships.",
  "Ajna Developments":
    "Ajna Developments — premier master-plan real estate developer behind signature residential communities like Eastville in New Cairo, specializing in low-density design and modern architecture.",
  "The MarQ Communities":
    "The MarQ Communities — an exclusive ultra-luxury developer (subsidiary of The Address Holding) crafting art-driven, nature-infused villa sanctuaries like The Marq Gardens and The Water MarQ in New Cairo.",
  "New Plan Developments":
    "New Plan Developments — an innovative real estate developer known for luxury resorts and premium residential compounds across Egypt.",
  "Upwyde Developments":
    "Upwyde Developments — a visionary developer creating urban-chic residential and commercial projects in prime locations like Sheikh Zayed and New Cairo.",
  "Living Yards Developments":
    "Living Yards Developments — pioneers of fully-integrated, smart communities offering premium apartments and vibrant promenades.",
  "IL Cazar Developments":
    "IL Cazar Developments — a luxury real estate developer delivering exclusive sanctuaries and elevated living experiences in New Cairo and the New Capital.",
  "Jadeer Developments":
    "Jadeer Developments — a modern, design-forward developer focusing on smart communities and vibrant public spaces in the New Capital.",
  "Vie Communities":
    "Vie Communities — redefining urban living with eco-friendly designs, innovative architecture, and vibrant hubs in New Cairo.",
  "Somabay Developments":
    "Somabay Developments — the premier developer behind the world-class Somabay peninsula, offering unparalleled luxury on the Red Sea coast.",
  "Al Qamzi Developments":
    "Al Qamzi Developments — a distinguished real estate developer bringing premium coastal and residential projects to the Egyptian market.",
  "Mardev Developments":
    "Mardev Developments — delivering architectural elegance and comprehensive amenities through Spanish-inspired designs in the New Capital.",
  "Melee Development":
    "Melee Development — a community-centric developer focused on fostering connection through vast green parks and dynamic social hubs in Sheikh Zayed.",
  "New Giza Developments":
    "New Giza Developments (NGD) — premier developer behind premium upscale residential communities like Newgiza and the signature coastal projects Seashell and Playa Seashell in Sahel.",
  "El Batal Developments":
    "El Batal Developments (Rock Developments) — one of Egypt's oldest developers, delivering quality residential and commercial properties in Heliopolis, New Cairo, Obour, and the New Capital.",
  LMD: "LMD Developments — premium real estate developer behind signature residential and mixed-use communities in Cairo, Greece, Dubai and Sahel.",
  "The Waterway Developments":
    "The Waterway Developments — signature boutique developer behind premium Cairo settlements and the luxury Waterway resort in Sahel.",

  "Emaar Misr":
    "Behind Marassi & Mivida — a global benchmark developer with mature master-plans. Emaar Misr brings world-class Dubai standards to Egypt's North Coast and New Cairo, plus Belle Vie and Cairo Gate in Sheikh Zayed.",
  "Palm Hills Developments":
    "Egypt's premier lifestyle developer — Hacienda North Coast series, Badya, 97 Hills, Bamboo III, Cleo Water Residence, and 15+ active projects across Cairo and the coast.",
  SODIC:
    "Premium homes in West Cairo, East Cairo and Sahel — Villette, Karmell, VYE, Allegria, Beverly Hills, Eastown, June, Caesar and SODIC East.",
  "Mountain View":
    "iCity & iVilla series across Cairo, Mostakbal City and Ras El Hekma — 12 active projects, Crystal, Jirian, Grand Valley, Aliva, and Kingsway.",
  "Madinet Masr":
    "Cairo's integrated city developer — Sarai, Taj City, TALALA, ELM TREE PARK, The Butterfly, Club Views and 9+ active communities across New Cairo East.",
  "Tatweer Misr":
    "Fouka Bay, D-Bay, Bloomfields, Salt, IL Monte Galala — design-forward integrated communities across the North Coast, Ain Sokhna and Mostakbal City.",
  Inertia:
    "Jefaira, Soul, Bianchi ILios — boutique beachfront master-plans with a focus on understated Mediterranean design.",
  "Hyde Park":
    "Hyde Park New Cairo, Seashore Ras El Hekma, Hyde Park West, Cleo Mostakbal — premium East Cairo backbone developer with signature park-fronted communities.",
  "Talaat Moustafa Group":
    "Egypt's largest developer by scale — Madinaty, Al Rehab, Stella, South Med and Ghazala Bay across Cairo and the North Coast.",
  "City Edge":
    "New Alamein, 6th of October and NAC — government-backed quality communities: Lagoons, Mazarine, North Edge Towers, Downtown New Alamein.",
  "Ora Developers":
    "Naguib Sawiris-backed developer — ZED Towers, ZED East, Solana, Silversands and D.O.S.E.",
  "Misr Italia":
    "IL Bosco City, Stone Residence, Vinci, Solare — signature Italian-inspired communities in New Capital, New Cairo, Sheikh Zayed and North Coast.",
  "Al Ahly Sabbour":
    "Amwaj, Gaia, Summer, Youd, The Square Sabbour, At East — North Coast backbone developer with 20+ years of Egyptian market delivery.",
  "Hassan Allam Properties":
    "Swan Lake, The Mornings, Haptown — premium integrated communities across North Coast and New Cairo.",
  "Wadi Degla":
    "Zahra, Zayed 2000, Murano Ain Sokhna — North Coast, New Alamein and Red Sea coastal communities.",
  Modon:
    "Modon Ras El Hekma — a premium resort community by the Saudi developer Modon in the new Ras El Hekma coastal city.",
  "Alam Al Roum Developments":
    "Alam Al Roum — an exclusive ultra-low-density resort at km 275 in Sidi Heneish, Egypt's furthest-north premium coast destination. A Qatari Diar affiliated development.",
  Travco:
    "Almaza Bay — large-scale Sahel beachfront community at Sidi Heneish, backed by Travco's hospitality expertise.",
  "Memaar El Morshedy":
    "Blumar North Coast, Anakaji New Capital — Al Morshedy Group's signature coastal resort and capital-city communities.",
  "La Vista Developments":
    "La Vista Ras El Hekma, La Vista Bay, La Vista Cascada Ain Sokhna, La Vista City — premium resort living across Egypt's key markets.",
  "Eagle Hills":
    "The Abu Dhabi-based global developer with hospitality and residential communities across the UAE and wider region.",
  "Reedy Group":
    "Azzar Island Ain Sokhna — a distinctive island-concept resort community on Egypt's Red Sea coast.",
  Madaar:
    "Azha Ras El Hekma, Caesar Bay — premium beachfront resort compounds by Madaar Development on Egypt's North Coast.",
  NGD: "Botanica Sheikh Zayed — Nature Group Developments' award-winning botanically themed residential community in West Cairo.",
  "Maven Developments":
    "Cali Coast Ras El Hekma, Playa — Maven's California-inspired coastal resort communities on the North Coast.",
  Maven:
    "Cali Coast Ras El Hekma, Playa Ghazala Bay — Maven's California-inspired coastal resort communities on the North Coast.",
  "Beit Al Bahr Developments":
    "Beit Al Bahr at km 241 Sidi Heneish — BAM alliance (El Abd, Guira, J Developments) with ~450 acres and 3.5 km private beachfront.",
  "Mabany Edris":
    "Koun Ras El Hekma — Mabany Edris' flagship North Coast resort at km 201 with lagoon-front chalets, villas and twin houses.",
  "Marakez Properties":
    "District 5, Crescent Walk, Aeon, Ramla — Majid Al Futtaim's Egyptian residential arm delivering integrated communities in New Cairo and Ras El Hekma.",
  Marakez:
    "District 5, Crescent Walk, Aeon, Ramla, Marsa Baghush — Majid Al Futtaim's Egyptian residential arm across New Cairo and the North Coast.",
  Mercon:
    "Dayz New Alamein — a vibrant lifestyle resort community by Mercon Developments on the New Alamein coastline.",
  "Al-Futtaim":
    "Cairo Festival City — Al-Futtaim's mixed-use masterplan in New Cairo, integrating retail, hospitality and premium residences.",
  ACUD: "Iconic Tower District New Capital — the Administrative Capital for Urban Development's flagship mixed-use tower district in Egypt's New Administrative Capital.",
  "Safwa Urban Development":
    "Capital Heights New Administrative Capital — SUD's premium residential community inside the New Capital.",
  "Orascom Development":
    "El Gouna Red Sea, Makadi Heights, O West Sheikh Zayed — Orascom's integrated resort cities and urban communities across Egypt.",
  "Orascom Hotels & Development":
    "Byoum Lakeside Fayoum, El Gouna Red Sea — Orascom's iconic resort destinations offering unique lakeside and Red Sea living.",
  "Iwan Developments":
    "Arabella — New Cairo's established family community with mature landscaping and strong infrastructure.",
  "Mena Developments": "Bali — El Alamein's upcoming resort city.",
  "Better Home":
    "Sun Capital, Spring — 6th of October established communities at accessible price points.",
  "Rooya Group": "Golf Central, Stone Park — East Cairo and the Red Sea.",
  "M Squared":
    "El Masyaf, Masaya Ain Sokhna — M Squared's premium resort compounds on the Ain Sokhna coast.",
  "Roya Developments":
    "Sky North, Ogami, Telal, Telal Sokhna, Telal Soul — Egypt's leading resort developer with a strong North Coast and Ain Sokhna portfolio spanning km 60 to km 275.",
  "Stella Di Mare":
    "Stella Heights, Stella Sidi Abdel Rahman, Stella di Mare Ain Sokhna — the Egyptian resort developer behind some of the North Coast's most established beachfront communities.",
  "Master Group Developments":
    "City Oval New Administrative Capital — Master Group's flagship mixed-use community in Egypt's new capital city.",
  "Al Marasem Developments":
    "Marbay Ain Sokhna — Al Marasem's premium Red Sea resort in the Ain Sokhna coastal corridor.",
  "Horizon Egypt Developments":
    "Sa'ada Sahel — Horizon's beachfront North Coast resort community at km 183 Ras El Hekma.",
  "Al Attal Holding":
    "Ras Sudr Riviera — Al Attal's coastal resort destination on the Gulf of Suez in South Sinai.",
  "SKY AD. Developments":
    "Sky North at km 246 Sidi Heneish — a boutique North Coast launch by SKY AD. Developments.",
  "Sky Abu Dhabi Developments":
    "Sky North at km 246 — Diamond Group's Sidi Heneish resort with lagoons, hotel and ~80% green landscape.",
  "Shehab A. Mazhar":
    "Marsa Baghush at km 240 — a premium coastal community developed by Shehab A. Mazhar on Egypt's furthest Sahel stretch.",
  "Kleek Developments":
    "Kleek Developments — a strategic partnership involving Style Home and Delta Construction, developing Noll New Cairo compound in the emerging 6th Settlement.",
  "Cred Developments":
    "Cred Developments — premier Egyptian real estate developer known for luxury master-planned communities including Ever New Cairo in 6th Settlement, Ever West in 6th of October, and Castle Landmark in the New Capital.",
  Cred:
    "Cred Developments — premier Egyptian real estate developer known for luxury master-planned communities including Ever New Cairo in 6th Settlement, Ever West in 6th of October, and Castle Landmark in the New Capital.",
  "Sky AD Developments":
    "Sky AD Developments (Sky Abu Dhabi) — premier UAE-backed real estate developer (subsidiary of Diamond Group UAE) bringing international master-planning standards to East Cairo with flagship projects like Bluetree in Golden Square, New Cairo.",
  SkyAD:
    "Sky AD Developments (Sky Abu Dhabi) — premier UAE-backed real estate developer (subsidiary of Diamond Group UAE) bringing international master-planning standards to East Cairo with flagship projects like Bluetree in Golden Square, New Cairo.",
};

const logoMap: Record<string, string> = {
  "new-plan-developments": "/logos/new-plan-developments.svg",
  "upwyde-developments": "/logos/upwyde-developments.png",
  "living-yards-developments": "https://ui-avatars.com/api/?background=2ec4b6&color=fff&bold=true&size=128&name=Living+Yards",
  "il-cazar-developments": "https://ui-avatars.com/api/?background=011627&color=fff&bold=true&size=128&name=IL+Cazar",
  "jadeer-developments": "https://ui-avatars.com/api/?background=e71d36&color=fff&bold=true&size=128&name=Jadeer",
  "vie-communities": "/logos/vie-communities.png",
  "somabay-developments": "https://ui-avatars.com/api/?background=1d3557&color=fff&bold=true&size=128&name=Somabay",
  "al-qamzi-developments": "/logos/al-qamzi-developments.png",
  "mardev-developments": "https://ui-avatars.com/api/?background=e63946&color=fff&bold=true&size=128&name=Mardev",
  "melee-development": "https://ui-avatars.com/api/?background=2a9d8f&color=fff&bold=true&size=128&name=Melee",
  "new-giza-developments": "https://unavatar.io/newgiza.com",
  "el-batal-developments": "https://ui-avatars.com/api/?background=c5a880&color=fff&bold=true&size=128&name=El+Batal",
  "lmd": "/logos/lmd.png",
  "the-waterway-developments": "/logos/the-waterway-developments.png",
  "emaar-misr": "https://unavatar.io/emaarmisr.com",
  "palm-hills-developments": "/logos/palm-hills-developments.png",
  "mountain-view": "/logos/mountain-view.png",
  "madinet-masr": "/logos/madinet-masr.png",
  "tatweer-misr": "/logos/tatweer-misr.png",
  "hyde-park": "https://unavatar.io/hydeparke.com",
  "talaat-moustafa-group": "/logos/talaat-moustafa-group.png",
  "city-edge": "https://unavatar.io/cityedge.com.eg",
  "ora-developers": "/logos/ora-developers.png",
  "misr-italia": "https://unavatar.io/misritalia.com.eg",
  "rooya-group": "https://unavatar.io/rooyagroup.com",
  "al-ahly-sabbour": "/logos/al-ahly-sabbour.png",
  "hassan-allam-properties": "https://unavatar.io/hassanallamproperties.com",
  "iwan-developments": "https://unavatar.io/iwandevelopments.com",
  "wadi-degla": "https://unavatar.io/wadidegla.com",
  "mena-developments": "https://unavatar.io/menadev.com.eg",
  "memaar-el-morshedy": "https://unavatar.io/morshedy.com",
  "la-vista-developments": "/logos/la-vista-developments.png",
  "eagle-hills": "https://unavatar.io/eaglehills.ae",
  "orascom-development": "https://unavatar.io/orascomdevelopment.com",
  "orascom-hotels-development": "https://unavatar.io/orascomdevelopment.com",
  "marakez-properties": "https://unavatar.io/marakez.net",
  "maven-developments": "https://unavatar.io/maven-developments.com",
  "al-futtaim": "/logos/al-futtaim.svg",
  "safwa-urban-development": "https://unavatar.io/safwadevelopments.com",
  "m-squared": "https://unavatar.io/msquaredegypt.com",
  "roya-developments": "https://unavatar.io/royadevelopments.com",
  "stella-di-mare": "https://unavatar.io/stelladimare.com",
  "master-group-developments": "https://unavatar.io/mastergroup.com.eg",
  "al-marasem-developments": "/logos/al-marasem-developments.png",
  "horizon-egypt-developments": "https://unavatar.io/horizonegypt.com",
  "al-attal-holding": "https://unavatar.io/alattaldevelopment.com",
  "dunes-development": "https://ui-avatars.com/api/?background=4a5d6e&color=fff&bold=true&size=128&name=Dunes",
  "arkan-palm": "https://ui-avatars.com/api/?background=123456&color=fff&bold=true&size=128&name=Arkan+Palm",
  "rmc-developments": "https://ui-avatars.com/api/?background=789abc&color=fff&bold=true&size=128&name=RMC",
  "g-developments": "https://ui-avatars.com/api/?background=def012&color=fff&bold=true&size=128&name=G+Dev",
  "arabella-developments": "https://logo.clearbit.com/arabellagroup.com",
  "kleek-developments": "https://ui-avatars.com/api/?background=0b5ed7&color=fff&bold=true&size=128&name=Kleek",
  "cred-developments": "/logos/cred-developments.png",
  "sky-ad-developments": "https://ui-avatars.com/api/?background=003366&color=fff&bold=true&size=128&name=Sky+AD",
  "sky-ad": "https://ui-avatars.com/api/?background=003366&color=fff&bold=true&size=128&name=Sky+AD",
  "imkan-misr": "/logos/imkan-misr.svg",
  "city-edge-developments": "/logos/city-edge-developments.svg",
  "concrete-developments": "/logos/concrete-developments.png",
  "madaar-developments": "/logos/madaar-developments.svg",
  "qatari-diar": "/logos/qatari-diar.svg",
  "modon-holding": "/logos/modon-holding.png",
  "modon-holding-abu-dhabi": "/logos/modon-holding.png",
  "naia-developments": "/logos/naia-developments.png",
  "mabany-edris": "/logos/mabany-edris.png",
  "arabella-group": "/logos/arabella-group.png",
  "people-and-places": "/logos/people-and-places.png",
  "starlight-developments": "/logos/starlight-developments.png",
  "morshedy-group": "/logos/morshedy-group.svg",
  "mercon": "/logos/mercon.svg",
  "stm-developments": "/logos/stm-developments.png",
  "sodic": "/logos/sodic.png",
  "pickalbatros": "/logos/pickalbatros.png",
  "taj-misr-developments": "/logos/taj-misr-developments.png",
  "beta-egypt-developments": "/logos/beta-egypt-developments.png",
};

const websiteMap: Record<string, string> = {
  "new-giza-developments": "https://newgiza.com",
  lmd: "https://lmd.com.eg",
  "the-waterway-developments": "https://thewaterway.com",

  "emaar-misr": "https://emaarmisr.com",
  "palm-hills-developments": "https://palmhillsdevelopments.com",
  sodic: "https://sodic.com.eg",
  "mountain-view": "https://mountainviewegypt.com",
  "madinet-masr": "https://madinetmasr.com",
  "tatweer-misr": "https://tatweermisrdevelopments.com",
  inertia: "https://inertia-eg.com",
  "hyde-park": "https://hydeparke.com",
  "talaat-moustafa-group": "https://talaatmoustafa.com",
  "city-edge": "https://cityedge.com.eg",
  "ora-developers": "https://oradevelopers.com",
  "misr-italia": "https://misritalia.com.eg",
  "rooya-group": "https://rooyagroup.com",
  "al-ahly-sabbour": "https://sabbour.com",
  "hassan-allam-properties": "https://hassanallamproperties.com",
  "iwan-developments": "https://iwandevelopments.com",
  "wadi-degla": "https://wadidegla.com",
  "memaar-el-morshedy": "https://morshedy.com",
  "la-vista-developments": "https://lavistadevelopments.com",
  "eagle-hills": "https://eaglehills.ae",
  modon: "https://modon.sa",
  "orascom-development": "https://orascomdevelopment.com",
  "orascom-hotels-development": "https://orascomdevelopment.com",
  marakez: "https://marakez.net",
  "marakez-properties": "https://marakez.net",
  "maven-developments": "https://maven-developments.com",
  "al-futtaim": "https://alfuttaim.com",
  madaar: "https://madaar.com",
  acud: "https://acud.gov.eg",
  "roya-developments": "https://royadevelopments.com",
  "stella-di-mare": "https://stelladimare.com",
  "master-group-developments": "https://mastergroup.com.eg",
  "al-marasem-developments": "https://almarasem.com",
  "horizon-egypt-developments": "https://horizonegypt.com",
  "al-attal-holding": "https://alattaldevelopment.com",
  "dunes-development": "https://dunesegypt.com",
  "arkan-palm": "https://arkanpalm.com",
  "rmc-developments": "https://ghazala-bay.com",
  "g-developments": "https://newgiza.com",
  "arabella-developments": "https://arabellagroup.com",
  "cred-developments": "https://cred-eg.com",
  cred: "https://cred-eg.com",
  "sky-ad-developments": "https://skyabudhabi.com",
  "sky-ad": "https://skyabudhabi.com",
};

const foundingYears: Record<string, number> = {
  "new-giza-developments": 2007,
  "el-batal-developments": 2002,
  sodic: 1996,
  "hassan-allam-properties": 1999,
  "tatweer-misr": 2014,
  "hyde-park": 2007,
  "madinet-masr": 1959,
  lmd: 2007,
  "la-vista-developments": 1991,
  "misr-italia": 1998,
  "ora-developers": 2016,
  "the-waterway-developments": 2010,
  "sky-ad-developments": 2021,
};

const landBanks: Record<string, string> = {
  "new-giza-developments": "6,300,000 m²",
  "el-batal-developments": "1,500,000 m²",
  sodic: "17,000,000 m²",
  "hassan-allam-properties": "8,645,799 m²",
  "madinet-masr": "40,000,000 m²",
  "hyde-park": "6,081,337 m²",
  lmd: "12,000,000 m²",
  "tatweer-misr": "5,800,000 m²",
  "la-vista-developments": "9,500,000 m²",
  "the-waterway-developments": "2,200,000 m²",
  "misr-italia": "6,000,000 m²",
  "sky-ad-developments": "500,000 m²",
};

const unitsDeliveredMap: Record<string, string> = {
  "new-giza-developments": "4,500+",
  "el-batal-developments": "5,000+",
  sodic: "14,000+",
  "hassan-allam-properties": "19,521",
  "hyde-park": "3,200+",
  "madinet-masr": "12,000+",
  lmd: "5,000+",
  "la-vista-developments": "10,000+",
  "tatweer-misr": "8,500+",
  "sky-ad-developments": "1,200+",
};

const structures: Record<string, string> = {
  "new-giza-developments": "Private Joint Stock Company - Mahmoud El Gammal, Chairman",
  "el-batal-developments": "Private Joint Stock Company - Eng. Samir Doss, Chairman",
  sodic: "Publicly Traded (EGX: OCDI.CA) - 85.5% owned by Aldar ADQ Consortium",
  "hassan-allam-properties": "Private / Family-run (3 Generations) - Mohamed Allam, CEO",
  "tatweer-misr": "Shareholding Company (S.A.E) - Non-Family Owned (Arafa, Daoud, Ahram Groups)",
  "hyde-park": "Joint Ownership Consortium (HDB 36.9%, EBA 24%, NUCA 20.9%, Holding Co 18.2%)",
  "madinet-masr": "Publicly Traded (EGX: MASR.CA) - Established 1959",
  lmd: "Private Shareholding - Founded by Eng. Amr Sultan, CEO",
  "la-vista-developments": "Private Shareholding",
  "misr-italia": "Private Shareholding (Mohamed Hany El Assal & Mohamed Khaled El Assal, CEOs)",
  "ora-developers": "Private (Naguib Sawiris)",
  "the-waterway-developments": "Private (Founded by Hossam Hassan & Ahmed El Sewedy)",
  "sky-ad-developments": "Subsidiary of Diamond Group UAE - Eng. Abdelrahman Ajamia, CEO",
};

// Only logos we have verified by eye and shipped under /logos/ are used as images.
// Anything else (placeholder services, favicon lookups, unverified third-party URLs)
// falls back to the initials tile so a card never renders a blank white square.
function verifiedLogo(slug: string): string {
  const direct = logoMap[slug];
  if (direct && direct.startsWith("/logos/")) return direct;
  // A few developers are stored under a longer slug than their logo file uses, e.g.
  // "al-ahly-sabbour-developments" against /logos/al-ahly-sabbour.png. Fall back to the
  // same slug with the trailing "developments" dropped, and only ever to a real logo
  // file: generated letter avatars are not logos and are never used here.
  const stem = slug.replace(/-developments$/, "").replace(/-group$/, "");
  for (const [key, url] of Object.entries(logoMap)) {
    if (!url.startsWith("/logos/")) continue;
    const keyStem = key.replace(/-developments$/, "").replace(/-group$/, "");
    if (keyStem === stem) return url;
  }
  return "";
}

const map = new Map<string, { name: string; count: number }>();
for (const c of compounds) {
  const entry = map.get(c.developerSlug);
  if (entry) entry.count += 1;
  else map.set(c.developerSlug, { name: c.developer, count: 1 });
}

// "Developer not listed" is a bucket, not a company: keep it out of the filter.
const NOT_A_DEVELOPER = new Set(["Developer not listed"]);

export const developers: Developer[] = Array.from(map.entries())
  .filter(([, v]) => !NOT_A_DEVELOPER.has(v.name))
  .map(([slug, v]) => ({
    slug,
    name: v.name,
    count: v.count,
    logo: verifiedLogo(slug),
    blurb:
      blurbs[v.name] ??
      `${v.name} — active developer with ${v.count} ${v.count === 1 ? "project" : "projects"} on Property Atlas.`,
    website: websiteMap[slug],
    foundingYear: foundingYears[slug],
    landBank: landBanks[slug],
    unitsDelivered: unitsDeliveredMap[slug],
    structure: structures[slug],
  }))
  .sort((a, b) => b.count - a.count);

export const developerBySlug = (slug: string) => developers.find((d) => d.slug === slug);
