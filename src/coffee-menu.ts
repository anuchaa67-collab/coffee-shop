import type { Coffee, CoffeeType } from "./coffee.ts";

export class CoffeeMenu {
  #items: Coffee[];

  constructor(initialItems: readonly Coffee[] = []) {
    this.#items = initialItems.map((item) => ({ ...item }));
  }

  get size(): number {
    return this.#items.length;
  }

  getAll(): Coffee[] {
    return this.#items.map((item) => ({ ...item }));
  }

  add(coffee: Coffee): void {
    const exists = this.#items.some((item) => item.id === coffee.id);
    if (exists) {
      throw new Error(`มีเมนูรหัส ${coffee.id} อยู่ในระบบแล้ว`);
    }
    this.#items.push({ ...coffee });
  }

  findById(id: number): Coffee | undefined {
    const found = this.#items.find((item) => item.id === id);
    return found ? { ...found } : undefined;
  }

  setAvailability(id: number, available: boolean): void {
    const item = this.#items.find((coffee) => coffee.id === id);
    if (!item) {
      throw new Error(`ไม่พบเมนูรหัส ${id}`);
    }
    item.available = available;
  }

  remove(id: number): boolean {
    const index = this.#items.findIndex((item) => item.id === id);
    if (index === -1) {
      return false;
    }
    this.#items.splice(index, 1);
    return true;
  }

  filterByType(type: CoffeeType): Coffee[] {
    return this.#items
      .filter((item) => item.type === type)
      .map((item) => ({ ...item }));
  }

  filterByPriceRange(minPrice: number, maxPrice: number): Coffee[] {
    return this.#items
      .filter((item) => item.price >= minPrice && item.price <= maxPrice)
      .map((item) => ({ ...item }));
  }

  countByType(): Record<CoffeeType, number> {
    return this.#items.reduce<Record<CoffeeType, number>>(
      (counts, item) => {
        counts[item.type] += 1;
        return counts;
      },
      { hot: 0, iced: 0, frappe: 0 }
    );
  }

  orderTotal(ids: readonly number[]): number {
    return ids.reduce((total, id) => {
      const coffee = this.#items.find((item) => item.id === id);
      if (!coffee) {
        throw new Error(`ไม่พบเมนูรหัส ${id}`);
      }
      if (!coffee.available) {
        throw new Error(`เมนู "${coffee.name}" (รหัส ${id}) ไม่พร้อมขาย`);
      }
      return total + coffee.price;
    }, 0);
  }
}