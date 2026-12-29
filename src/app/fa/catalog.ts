import { projects, publications, profiles } from "./content";
export const cv = "/Ahmad-Dehghan-fa.pdf";
export const digits = (s: string | number) =>
  String(s).replace(/[0-9]/g, (n) => "۰۱۲۳۴۵۶۷۸۹"[+n]);
export const dates = (s: string) => digits(s.replace("–", " تا "));
export const github = profiles.github.url + "/";
export const studies = projects.map((p, i) => ({
  ...p,
  path:
    "/fa/research/" + ["gastric-cancer", "bloch-sphere", "llm-reasoning"][i],
  status: ["چکیدهٔ همایش", "شبیه‌سازی", "پایان‌نامه"][i],
  question: [
    "آیا ترکیب بیان ژن و داده‌های بالینی به تفکیک گروه‌های خطر کمک می‌کند؟",
    "چطور می‌توان داده‌هایی با ساختار متفاوت را به حالت یک کیوبیت نگاشت؟",
    "چطور می‌توان پاسخ ساختاریافته را از متن پراکندهٔ پیام‌ها استخراج کرد؟",
  ][i],
  result: [
    "برای مقایسهٔ مدل‌ها، نمونه‌ها را به پنج بخش تقسیم کردم و تفکیک گروه‌های خطر را با منحنی‌های بقا بررسی کردم.",
    "در شبیه‌سازی بیشینه‌برش، نسبت تقریب گزارش‌شده در رزومه با تغییر عمق الگوریتم از یک به دو، از ۰٫۷ به ۰٫۹ رسید.",
    "برای پایان‌نامه، مدل GPT-3.5 را برای پاسخ‌گویی به پرسش‌های مالی با استفاده از پیام‌های تلگرام تنظیم دقیق کردم.",
  ][i],
  limit: [
    "این تحلیل پژوهشی است. برای استفادهٔ بالینی باید مدل روی جمعیت مستقل هم ارزیابی شود.",
    "این دو مقدار مربوط به شبیه‌سازی‌اند. بدون مشخصات گراف و تنظیمات اجرا نمی‌توان نتیجه را به سخت‌افزار واقعی تعمیم داد.",
    "پایان‌نامه به داده‌های مالی محدود است و نتایج آن معیار عملکرد همهٔ آزمایش‌های استدلال نیست.",
  ][i],
}));
export const groups = ["داوری‌شده", "همایش", "پیش‌چاپ", "ارسال‌شده"];
export const topics = ["انرژی", "زیست‌پزشکی", "کوانتوم", "مدل‌های زبانی"];
export const works = publications
  .flatMap(({ items }, kind) =>
    items.map((p, j) => {
      const id = kind + "-" + j;
      const project = (
        {
          "1-1": 0,
          "3-0": 0,
          "3-1": 2,
          "2-0": 1,
          "2-1": 1,
          "2-2": 1,
        } as Record<string, number>
      )[id];
      const topic =
        kind === 2 || id === "3-2"
          ? 2
          : id === "3-1"
            ? 3
            : project === 0 || id === "1-0"
              ? 1
              : 0;
      const venue =
        kind === 2
          ? "Preprint"
          : id === "1-2"
            ? p.venue.split(",")[0]
            : p.venue;
      return {
        ...p,
        id,
        kind,
        venue,
        topic,
        project,
        doi: p.url?.split("doi.org/")[1],
      };
    }),
  )
  .sort((a, b) => +b.year - +a.year);
