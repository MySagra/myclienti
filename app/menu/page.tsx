import Header from "@/components/Header";
import CategoryCard from "@/components/CategoryCard";
import { getCategories } from "@/services/category.service";
import { getBanners } from "@/services/banner.service";
import { BannerCarousel } from "@/components/BannerCarousel";
import type { BannerFood } from "@/schemas/banner";
import { redirect } from "next/navigation";
import { ERROR_PAGES } from "@/lib/api-errors";

export const dynamic = 'force-dynamic';

export default async function Menu() {
  return (
    <div className="h-dvh flex flex-col bg-background overflow-hidden">
      <Header />

      <main className="flex-1 overflow-y-auto scrollbar-hide relative">
        <div className="container max-w-lg mx-auto px-4 py-6">
          <MenuList />
        </div>

        {/* Bottom fade shadow */}
        <div className="fixed bottom-0 left-0 right-0 h-16 bg-linear-to-t from-background to-transparent pointer-events-none" />
      </main>
    </div>
  );
}

async function MenuList() {
  const [categories, banners] = await Promise.all([getCategories(), getBanners()]);
  const sortedCategories = [...categories].sort((a, b) => a.position - b.position);

  // No available categories: nothing to order, show the dedicated error page
  if (sortedCategories.length === 0) {
    redirect(ERROR_PAGES.emptyMenu);
  }

  // Categories come back filtered to available foods only, so a FOOD banner whose
  // food is missing here points to something the customer can't order: hide it.
  const foods: Record<string, BannerFood> = {};
  for (const category of sortedCategories) {
    for (const food of category.foods ?? []) {
      foods[food.id] = { name: food.name, price: Number(food.price), categoryName: category.name };
    }
  }
  const visibleBanners = banners.filter(
    (b) => b.type !== "FOOD" || (b.foodId != null && b.foodId in foods)
  );

  return (
    <div className="grid gap-4 pb-8">
      <BannerCarousel banners={visibleBanners} foods={foods} />
      {sortedCategories.map((category) => (
        <CategoryCard key={category.id} category={category} />
      ))}
    </div>
  );
}
