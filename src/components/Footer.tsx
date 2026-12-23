import { Logo } from './Logo';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div>
          <Logo />
          <p className="slogan">فونت مناسب، هویت متفاوت.</p>
          <p className="muted">دنیای فونت‌های فارسی، رایگان برای همه</p>
        </div>
        <nav aria-label="پیوندهای پایین صفحه">
          <a href="#library">کتابخانهٔ فونت</a>
          <a href="#playground">آزمایشگاه قلم</a>
          <a href="#compare">استودیوی مقایسه</a>
          <a href="#guide">راهنمای نصب</a>
        </nav>
        <p className="muted fine">
          ساخته و طراحی برند: <bdi>ARASHK IRANMANESH</bdi><br />
          ARASHK FONTS فایل فونتی میزبانی نمی‌کند. هر فونت متعلق به طراحان آن است و تحت مجوز خودش منتشر شده است.
        </p>
      </div>
    </footer>
  );
}
