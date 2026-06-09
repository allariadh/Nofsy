export type SpecialistType = "psychology" | "speech-therapy" | "development";

export type Specialist = {
  id: string;
  name: string;
  type: SpecialistType;
  specialty: string;
  photo: string;
  bio: string;
  years: number;
  rating: number;
  reviews: number;
  price: number;
  mode: "online" | "in-person" | "both";
};

export type Course = {
  id: string;
  title: string;
  trainer: string;
  rating: number;
  price: number;
};

export type Appointment = {
  id: string;
  specialistName: string;
  date: string;
  time: string;
  type: "online" | "in-person";
  status: "مؤكد" | "قيد الانتظار" | "منجز";
};

const photo = (seed: string) => `https://i.pravatar.cc/200?u=${encodeURIComponent(seed)}`;

export const psychologists: Specialist[] = [
  { id: "p1", name: "د. سارة بن علي", type: "psychology", specialty: "علاج نفسي", photo: photo("p1"), bio: "متخصصة في علاج القلق والاكتئاب بأساليب معرفية سلوكية حديثة.", years: 8, rating: 4.8, reviews: 124, price: 3500, mode: "both" },
  { id: "p2", name: "د. أحمد مرابط", type: "psychology", specialty: "علاج نفسي", photo: photo("p2"), bio: "خبير في الإرشاد الأسري وعلاج الصدمات النفسية.", years: 12, rating: 4.9, reviews: 210, price: 4000, mode: "online" },
  { id: "p3", name: "د. ليلى حداد", type: "psychology", specialty: "علاج نفسي", photo: photo("p3"), bio: "متخصصة في الصحة النفسية للمراهقين والشباب.", years: 6, rating: 4.7, reviews: 89, price: 3000, mode: "both" },
  { id: "p4", name: "د. يوسف العربي", type: "psychology", specialty: "علاج نفسي", photo: photo("p4"), bio: "علاج الوسواس القهري واضطرابات النوم.", years: 10, rating: 4.6, reviews: 142, price: 3500, mode: "in-person" },
  { id: "p5", name: "د. أمينة قاسمي", type: "psychology", specialty: "علاج نفسي", photo: photo("p5"), bio: "متخصصة في علاج الاكتئاب بعد الولادة ودعم الأمهات.", years: 9, rating: 4.9, reviews: 178, price: 3800, mode: "both" },
  { id: "p6", name: "د. كريم بوعزة", type: "psychology", specialty: "علاج نفسي", photo: photo("p6"), bio: "خبرة في العلاج الجماعي وإدارة التوتر.", years: 7, rating: 4.5, reviews: 67, price: 3200, mode: "online" },
];

export const speechTherapists: Specialist[] = [
  { id: "s1", name: "د. نور بلقاسم", type: "speech-therapy", specialty: "أرطفونيا", photo: photo("s1"), bio: "متخصصة في اضطرابات النطق لدى الأطفال ومرافقة التوحد.", years: 6, rating: 4.8, reviews: 92, price: 2800, mode: "both" },
  { id: "s2", name: "د. هشام زروقي", type: "speech-therapy", specialty: "أرطفونيا", photo: photo("s2"), bio: "تأهيل صعوبات التعلم ومتلازمة داون.", years: 9, rating: 4.7, reviews: 134, price: 3000, mode: "in-person" },
  { id: "s3", name: "د. ريم عواد", type: "speech-therapy", specialty: "أرطفونيا", photo: photo("s3"), bio: "علاج التأتأة واضطرابات الصوت لدى البالغين.", years: 5, rating: 4.6, reviews: 58, price: 2700, mode: "online" },
  { id: "s4", name: "د. مالك بن صالح", type: "speech-therapy", specialty: "أرطفونيا", photo: photo("s4"), bio: "متخصص في تأخر اللغة عند الأطفال.", years: 7, rating: 4.8, reviews: 101, price: 2900, mode: "both" },
];

export const devCoaches: Specialist[] = [
  { id: "d1", name: "أ. سفيان مرزوق", type: "development", specialty: "تطوير ذات", photo: photo("d1"), bio: "مدرب معتمد في بناء الثقة بالنفس والقيادة.", years: 10, rating: 4.9, reviews: 245, price: 2500, mode: "online" },
  { id: "d2", name: "أ. هدى شريف", type: "development", specialty: "تطوير ذات", photo: photo("d2"), bio: "خبيرة في إدارة الوقت وتحقيق الأهداف.", years: 8, rating: 4.7, reviews: 167, price: 2300, mode: "both" },
  { id: "d3", name: "أ. وليد عثماني", type: "development", specialty: "تطوير ذات", photo: photo("d3"), bio: "مدرب تنمية بشرية متخصص في ريادة الأعمال.", years: 6, rating: 4.6, reviews: 89, price: 2200, mode: "online" },
  { id: "d4", name: "أ. سلمى رياش", type: "development", specialty: "تطوير ذات", photo: photo("d4"), bio: "مرافقة شخصية لتجاوز الإحباط وبناء العادات الإيجابية.", years: 5, rating: 4.8, reviews: 112, price: 2400, mode: "both" },
];

export const allSpecialists = [...psychologists, ...speechTherapists, ...devCoaches];

export const courses: Course[] = [
  { id: "c1", title: "بناء الثقة بالنفس", trainer: "أ. سفيان مرزوق", rating: 4.9, price: 1500 },
  { id: "c2", title: "إدارة الوقت بفعالية", trainer: "أ. هدى شريف", rating: 4.7, price: 1200 },
  { id: "c3", title: "تحفيز الذات والإنجاز", trainer: "أ. سلمى رياش", rating: 4.8, price: 1300 },
];

export const upcomingAppointments: Appointment[] = [
  { id: "a1", specialistName: "د. سارة بن علي", date: "2026-06-12", time: "10:00", type: "online", status: "مؤكد" },
  { id: "a2", specialistName: "د. نور بلقاسم", date: "2026-06-15", time: "14:30", type: "in-person", status: "قيد الانتظار" },
  { id: "a3", specialistName: "أ. سفيان مرزوق", date: "2026-06-18", time: "17:00", type: "online", status: "مؤكد" },
  { id: "a4", specialistName: "د. ليلى حداد", date: "2026-06-22", time: "11:00", type: "online", status: "مؤكد" },
  { id: "a5", specialistName: "د. أحمد مرابط", date: "2026-06-25", time: "09:30", type: "online", status: "قيد الانتظار" },
];

export const typeLabels: Record<SpecialistType, string> = {
  "psychology": "العلاج النفسي",
  "speech-therapy": "الأرطفونيا",
  "development": "تنمية الذات",
};

export function getSpecialistsByType(t: SpecialistType): Specialist[] {
  if (t === "psychology") return psychologists;
  if (t === "speech-therapy") return speechTherapists;
  return devCoaches;
}

export function getSpecialistById(id: string): Specialist | undefined {
  return allSpecialists.find((s) => s.id === id);
}
