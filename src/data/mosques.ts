// أوقات الإقامة: عدد الدقائق بعد الأذان لكل صلاة. لإضافة مسجد أضف سطرًا جديدًا بمعرّف فريد.
export type Offsets = { fajr: number; dhuhr: number; asr: number; maghrib: number; isha: number };
import bahameedImg from "@/assets/mosques/bahameed.png";
import aishaImg from "@/assets/mosques/aisha.png";
import rahmaShaamilaImg from "@/assets/mosques/rahma-shaamila.png";
import abubakrImg from "@/assets/mosques/abubakr.webp";
import zainabImg from "@/assets/mosques/zainab.png";
import rayyanImg from "@/assets/mosques/rayyan.webp";
import jannaImg from "@/assets/mosques/janna.webp";
import talebAlrizqImg from "@/assets/mosques/taleb-alrizq.webp";
import saberImg from "@/assets/mosques/saber.webp";
import rahmaImg from "@/assets/mosques/rahma.webp";
import banwairImg from "@/assets/mosques/banwair.webp";
import umHatemImg from "@/assets/mosques/um-hatem.webp";
import rahmanImg from "@/assets/mosques/rahman.webp";
import imanImg from "@/assets/mosques/iman.png";
import omarImg from "@/assets/mosques/omar.png";
import salahuddinImg from "@/assets/mosques/salahuddin.png";
import shaheerImg from "@/assets/mosques/shaheer.png";
import ahmedImg from "@/assets/mosques/ahmed.png";

import omarKhattabImg from "@/assets/mosques/omar-khattab.jpg";
import saeedImg from "@/assets/mosques/saeed.png";
import noorImg from "@/assets/mosques/noor.png";
import furqanImg from "@/assets/mosques/furqan.png";
import hudaImg from "@/assets/mosques/huda.png";
import bakheetImg from "@/assets/mosques/bakheet.jpg";

export type Mosque = { id: string; name: string; offsets: Offsets; image?: string | undefined };

// صور المساجد (اختياري): أضف معرّف المسجد ورابط صورته هنا.
const IMAGES: Record<string, string> = {
  "omar-khattab": omarKhattabImg.url,
  "saeed": saeedImg.url,
  "noor": noorImg.url,
  "furqan": furqanImg.url,
  "huda": hudaImg.url,
  "bakheet": bakheetImg.url,
  iman: imanImg.url,
  omar: omarImg.url,
  salahuddin: salahuddinImg.url,
  shaheer: shaheerImg.url,
  ahmed: ahmedImg.url,
  bahameed: bahameedImg.url,
  aisha: aishaImg.url,
  "rahma-shaamila": rahmaShaamilaImg.url,
  abubakr: abubakrImg.url,
  zainab: zainabImg.url,
  rayyan: rayyanImg.url,
  janna: jannaImg.url,
  "taleb-alrizq": talebAlrizqImg.url,
  saber: saberImg.url,
  rahma: rahmaImg.url,
  banwair: banwairImg.url,
  "um-hatem": umHatemImg.url,
  rahman: rahmanImg.url,
};

const m = (id: string, name: string, o: [number, number, number, number, number]): Mosque => ({
  id, name, image: IMAGES[id], offsets: { fajr: o[0], dhuhr: o[1], asr: o[2], maghrib: o[3], isha: o[4] },
});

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
