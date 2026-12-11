export function listByPriceRange(
  menu: Coffee[],
  min: number,
  max: number
): Coffee[] {
  return menu
    .filter((item) => item.price >= min && item.price <= max)
    .toSorted((a, b) => a.price - b.price);
}

export function countByType(
  menu: Coffee[]
): { hot: number; iced: number; frappe: number } {
  const counts = { hot: 0, iced: 0, frappe: 0 };
  for (const item of menu) {
    counts[item.type] += 1;
  }
  return counts;

}
import type { Coffee, CoffeeType } from "./coffee.ts";

export function getAvailableCoffees(menu: readonly Coffee[]): Coffee[] {
  return menu
    .filter((coffee) => coffee.available)
    .map((coffee) => ({ ...coffee }));
}

export function filterByType(
  menu: readonly Coffee[],
  type: CoffeeType
): Coffee[] {
  return menu
    .filter((coffee) => coffee.type === type)
    .map((coffee) => ({ ...coffee }));
}

export function filterByPriceRange(
  menu: readonly Coffee[],
  min: number,
  max: number
): Coffee[] {
  return menu
    .filter((coffee) => coffee.price >= min && coffee.price <= max)
    .map((coffee) => ({ ...coffee }));
}

export function findCoffeeById(
  menu: readonly Coffee[],
  id: number
): Coffee | undefined {
  const found = menu.find((coffee) => coffee.id === id);
  return found ? { ...found } : undefined;
}

export function sortByPrice(
  menu: readonly Coffee[],
  direction: "asc" | "desc" = "asc"
): Coffee[] {
  const sorted = menu.map((coffee) => ({ ...coffee }));
  const multiplier = direction === "desc" ? -1 : 1;
  return sorted.sort((a, b) => (a.price - b.price) * multiplier);
}

export function calculateAveragePrice(menu: readonly Coffee[]): number {
  if (menu.length === 0) {
    return 0;
  }
  return menu.reduce((total, coffee) => total + coffee.price, 0) / menu.length;
}
