"use client";

import { useState, useRef, useCallback, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { FoodItemCard } from "./foodItemCard";
import { Category } from "@/schemas/category";

interface CategoryViewProps {
  categories: Category[];
  initialName: string;
  /** Food to scroll to and highlight on first render (e.g. coming from a FOOD banner) */
  highlightFoodId?: string;
}

export function CategoryView({ categories, initialName, highlightFoodId }: CategoryViewProps) {
  const { t } = useTranslation();
  const initialIndex = categories.findIndex((cat) => cat.name === initialName);
  const [currentIndex, setCurrentIndex] = useState(initialIndex >= 0 ? initialIndex : 0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  const [highlightedId, setHighlightedId] = useState<string | undefined>(highlightFoodId);

  const category = categories[currentIndex];

  const goTo = useCallback(
    (index: number) => {
      if (index < 0 || index >= categories.length || isAnimating) return;
      setDirection(index > currentIndex ? "right" : "left");
      setIsAnimating(true);
      setCurrentIndex(index);
    },
    [currentIndex, categories.length, isAnimating]
  );

  const goPrev = () => goTo(currentIndex - 1);
  const goNext = () => goTo(currentIndex + 1);

  useEffect(() => {
    if (isAnimating) {
      const timer = setTimeout(() => {
        setIsAnimating(false);
        setDirection(null);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isAnimating]);

  // Scroll to the highlighted food once, then fade the highlight out
  useEffect(() => {
    if (!highlightFoodId) return;
    const el = document.getElementById(`food-${highlightFoodId}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    const timer = setTimeout(() => setHighlightedId(undefined), 2000);
    return () => clearTimeout(timer);
  }, [highlightFoodId]);

  // Update URL without navigation
  useEffect(() => {
    const newUrl = `/menu/${encodeURIComponent(categories[currentIndex].name)}`;
    window.history.replaceState(null, "", newUrl);
  }, [currentIndex, categories]);

  // Swipe support
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);
  const touchEndX = useRef(0);
  const isHorizontalSwipe = useRef(false);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    touchStartY.current = e.touches[0].clientY;
    touchEndX.current = e.touches[0].clientX;
    isHorizontalSwipe.current = false;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.touches[0].clientX;
    const diffX = Math.abs(e.touches[0].clientX - touchStartX.current);
    const diffY = Math.abs(e.touches[0].clientY - touchStartY.current);
    if (diffX > diffY && diffX > 10) {
      isHorizontalSwipe.current = true;
    }
  };

  const handleTouchEnd = () => {
    if (!isHorizontalSwipe.current) return;
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 50) {
      if (diff > 0) goNext();
      else goPrev();
    }
  };

  const getAnimationClass = () => {
    if (!isAnimating || !direction) return "animate-none";
    return direction === "right"
      ? "animate-[slideInRight_0.3s_ease-out]"
      : "animate-[slideInLeft_0.3s_ease-out]";
  };

  return (
    <div
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="flex flex-col h-full"
    >
      {/* Fixed category navigation */}
      <div className="flex flex-col shrink-0 items-center gap-2 pt-6 pb-4 bg-background relative z-10">
        <div className="flex items-center justify-between w-full">
          <button
            onClick={goPrev}
            disabled={currentIndex <= 0 || isAnimating}
            className={`p-2 rounded-full hover:bg-muted transition-colors ${currentIndex <= 0 ? "invisible" : ""}`}
            aria-label={t("menu.previousCategory")}
          >
            <ChevronLeft className="w-6 h-6 text-foreground" />
          </button>

          <h1
            key={currentIndex}
            className="text-3xl font-bold text-foreground"
            style={{ animation: "fadeIn 0.3s ease-out" }}
          >
            {category.name}
          </h1>

          <button
            onClick={goNext}
            disabled={currentIndex >= categories.length - 1 || isAnimating}
            className={`p-2 rounded-full hover:bg-muted transition-colors ${currentIndex >= categories.length - 1 ? "invisible" : ""}`}
            aria-label={t("menu.nextCategory")}
          >
            <ChevronRight className="w-6 h-6 text-foreground" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          {categories.map((cat, i) => (
            <button
              key={cat.id}
              onClick={() => goTo(i)}
              className="rounded-full transition-all duration-300 ease-in-out"
              style={{
                width: i === currentIndex ? 8 : 6,
                height: i === currentIndex ? 8 : 6,
                backgroundColor:
                  i === currentIndex
                    ? "var(--primary)"
                    : "color-mix(in srgb, var(--muted-foreground) 30%, transparent)",
              }}
              aria-label={cat.name}
            />
          ))}
        </div>

        {/* Shadow under category nav */}
        <div className="absolute bottom-0 left-0 right-0 h-4 translate-y-full bg-linear-to-b from-background/80 to-transparent pointer-events-none" />
      </div>

      {/* Scrollable food items */}
      <div
        ref={contentRef}
        className="flex-1 min-h-0 overflow-y-auto pb-8 -webkit-overflow-scrolling-touch"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <div
          key={currentIndex}
          className="space-y-3 pt-2"
          style={{
            animation: direction
              ? `${direction === "right" ? "slideInRight" : "slideInLeft"} 0.3s ease-out`
              : undefined,
          }}
        >
          {category.foods
            ? [...category.foods]
              .sort((a, b) => a.name.localeCompare(b.name, "it"))
              .map((food) => (
                <FoodItemCard key={food.id} food={food} highlighted={food.id === highlightedId} />
              ))
            : null}
        </div>
      </div>
    </div>
  );
}
