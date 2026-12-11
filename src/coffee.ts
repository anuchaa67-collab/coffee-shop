export type CoffeeType = "hot" | "iced" | "frappe";

export interface Coffee {
  id: number;
  name: string;
  type: CoffeeType;
  price: number;
  available: boolean;
}

export function isCoffeeType(value: unknown): value is CoffeeType {
  return value === "hot" || value === "iced" || value === "frappe";
}

export function isCoffee(value: unknown): value is Coffee {
  if (typeof value !== "object" || value === null) {
    return false;
  }

  if (
    !("id" in value) ||
    !("name" in value) ||
    !("type" in value) ||
    !("price" in value) ||
    !("available" in value)
  ) {
    return false;
  }

  return (
    typeof value.id === "number" &&
    Number.isInteger(value.id) &&
    value.id > 0 &&
    typeof value.name === "string" &&
    value.name.trim().length > 0 &&
    isCoffeeType(value.type) &&
    typeof value.price === "number" &&
    Number.isFinite(value.price) &&
    value.price > 0 &&
    typeof value.available === "boolean"
  );
}