import type { CategoryId, StyleId, TraitId } from '../lib/types';

export const CATEGORIES: { id: CategoryId; title: string; blurb: string; specimen: string; face: string }[] = [
  { id: 'edu', title: 'آموزشی و زیرنویس', blurb: 'خوانایی در اولویت: کلاس، ارائه و زیرنویس ویدیو.', specimen: 'الف ب پ', face: 'vazirmatn' },
  { id: 'title', title: 'تیتر و کاور', blurb: 'حروفی که از دور دیده می‌شوند.', specimen: 'تیتر', face: 'lalezar' },
  { id: 'fun', title: 'فانتزی و طنز', blurb: 'گرد، رنگی و بازیگوش.', specimen: 'خنده', face: 'marhey' },
  { id: 'hand', title: 'دست‌نویس و احساسی', blurb: 'ردّ قلم، شعر و نقل‌قول.', specimen: 'دل‌نوشته', face: 'arefruqaa' },
  { id: 'modern', title: 'مدرن و مینیمال', blurb: 'خط‌های پاک برای برند و رابط کاربری.', specimen: 'نو', face: 'alexandria' },
  { id: 'formal', title: 'رسمی و اداری', blurb: 'متین و استاندارد برای سند و گزارش.', specimen: 'سند', face: 'amiri' },
];

export const STYLES: Record<StyleId, string> = {
  sans: 'بدون سریف', naskh: 'نسخ', kufi: 'کوفی', nastaliq: 'نستعلیق',
  ruqaa: 'رقعه', display: 'نمایشی', hand: 'دست‌خط', mono: 'تک‌عرض',
};

export const TRAITS: Record<TraitId, string> = {
  readable: 'خوانا در متن', geometric: 'هندسی', calligraphic: 'خوشنویسانه', rounded: 'گرد',
  bold: 'سنگین', thin: 'ظریف', color: 'رنگی', inline: 'توخالی', pixel: 'پیکسلی',
};

export const WEIGHT_NAMES: Record<number, string> = {
  100: 'بسیار نازک', 200: 'خیلی نازک', 300: 'نازک', 400: 'معمولی', 500: 'متوسط',
  600: 'نیمه‌ضخیم', 700: 'ضخیم', 800: 'خیلی ضخیم', 900: 'سیاه', 1000: 'فوق سیاه',
};
