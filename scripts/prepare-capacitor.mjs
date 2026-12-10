import { existsSync, copyFileSync } from "node:fs";

const shell = ".output/public/_shell.html";
const index = ".output/public/index.html";

if (!existsSync(shell)) {
  console.error("خطأ: ملف _shell.html غير موجود. تأكد من نجاح البناء.");
  process.exit(1);
}

copyFileSync(shell, index);
console.log("تم تجهيز index.html لتطبيق Capacitor.");
