// أوقات الإقامة: عدد الدقائق بعد الأذان لكل صلاة.
 // لإضافة مسجد أضف سطرًا جديدًا بمعرّف فريد.

export type Offsets = {
  fajr: number;
  dhuhr: number;
  asr: number;
  maghrib: number;
  isha: number;
};

export type Mosque = {
  id: string;
  name: string;
  offsets: Offsets;
  image?: string | undefined;
};

// صور المساجد المحلية داخل public/assets/mosques/
const IMAGES: Record<string, string> = {
  "omar-khattab": "/assets/mosques/omar-khattab.jpg",
  saeed: "/assets/mosques/saeed.png",
  noor: "/assets/mosques/noor.png",
  furqan: "/assets/mosques/furqan.webp",
  huda: "/assets/mosques/huda.png",
  bakheet: "/assets/mosques/bakheet.jpg",
  iman: "/assets/mosques/iman.png",
  omar: "/assets/mosques/omar.png",
  salahuddin: "/assets/mosques/salahuddin.png",
  shaheer: "/assets/mosques/shaheer.png",
  ahmed: "/assets/mosques/ahmed.png",
  bahameed: "/assets/mosques/bahameed.png",
  aisha: "/assets/mosques/aisha.png",
  "rahma-shaamila": "/assets/mosques/rahma-shaamila.png",
  abubakr: "/assets/mosques/abubakr.webp",
  zainab: "/assets/mosques/zainab.png",
  rayyan: "/assets/mosques/rayyan.webp",
  janna: "/assets/mosques/janna.webp",
  "taleb-alrizq": "/assets/mosques/taleb-alrizq.webp",
  saber: "/assets/mosques/saber.webp",
  rahma: "/assets/mosques/rahma.webp",
  banwair: "/assets/mosques/banwair.webp",
  "um-hatem": "/assets/mosques/um-hatem.webp",
  rahman: "/assets/mosques/rahman.webp",
};

// إنشاء بيانات المسجد
const m = (
  id: string,
  name: string,
  o: [number, number, number, number, number]
): Mosque => ({
  id,
  name,
  image: IMAGES[id],
  offsets: {
    fajr: o[0],
    dhuhr: o[1],
    asr: o[2],
    maghrib: o[3],
    isha: o[4],
  },
});

// قائمة المساجد وأوقات الإقامة
export const MOSQUES: Mosque[] = [
  m("shaheer", "جامع شحير", [15, 25, 25, 5, 25]),
  m("abubakr", "جامع أبي بكر الصديق", [15, 25, 25, 4, 25]),
  m("saber", "جامع صابر", [15, 25, 25, 5, 25]),
  m("banwair", "جامع بانوير", [15, 25, 25, 5, 25]),
  m("rahma-shaamila", "جامع الرحمة بجول الشعاملة", [15, 30, 30, 8, 30]),
  m("rahman", "جامع الرحمن", [15, 25, 25, 5, 25]),
  m("aisha", "جامع عائشة", [15, 25, 25, 5, 20]),
  m("rayyan", "جامع الريان القديم", [20, 25, 25, 5, 25]),
  m("huda", "جامع الهدى الشقق", [20, 25, 25, 5, 25]),
  m("taleb-alrizq", "مسجد طالب الرزق", [15, 25, 25, 5, 25]),
  m("bahameed", "مسجد باحميد", [15, 25, 25, 5, 25]),
  m("rahma", "مسجد الرحمة", [15, 25, 25, 5, 25]),
  m("um-hatem", "مسجد أم حاتم", [15, 25, 25, 5, 5]),
  m("ahmed", "مسجد أحمد", [15, 25, 25, 5, 30]),
  m("salahuddin", "مسجد صلاح الدين", [20, 25, 25, 5, 10]),
  m("bakheet", "مسجد بخيت (السموح)", [15, 25, 25, 5, 25]),
  m("noor", "مسجد النور", [20, 25, 25, 5, 25]),
  m("janna", "مسجد الجنة", [15, 25, 25, 5, 25]),
  m("omar-khattab", "مسجد عمر بن الخطاب", [30, 25, 25, 5, 25]),
  m("saeed", "مسجد السعيد", [15, 25, 25, 3, 20]),
  m("zainab", "مسجد زينب", [18, 25, 25, 5, 25]),
  m("iman", "مسجد الإيمان", [15, 25, 25, 7, 25]),
  m("furqan", "مسجد الفرقان", [20, 25, 25, 5, 25]),
  m("omar", "مسجد عمر", [15, 25, 25, 5, 25]),
];
