import { Category } from '@/schemas/category';
import { fetchApiOrRedirect } from '@/lib/api-errors';

export async function getCategories(): Promise<Category[]> {
  const res = await fetchApiOrRedirect(
    '/v1/categories?available=true&include=foods.ingredients&foodsAvailable=true',
    { tags: ['categories'], revalidate: 60 }
  );
  if (!res) return [];

  return res.json();
}
