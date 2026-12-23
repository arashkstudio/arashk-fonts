import { PageHead } from '../components/common';
import { CategoryTiles } from './Home';

export function Categories() {
  return (
    <div className="wrap">
      <PageHead eyebrow="CATEGORIES" title="دسته‌بندی فونت‌ها">هر دسته حال‌وهوا و کاربرد خودش را دارد.</PageHead>
      <h2 className="sr-only">فهرست دسته‌ها</h2>
      <CategoryTiles />
    </div>
  );
}
