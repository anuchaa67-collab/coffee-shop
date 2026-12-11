import type { Coffee } from "./coffee.ts";
import {
  calculateAveragePrice,
  countByType,
  filterByPriceRange,
  filterByType,
  findCoffeeById,
  getAvailableCoffees,
  sortByPrice,
} from "./menu-functions.ts";
import { CoffeeMenu } from "./coffee-menu.ts";
import { loadMenuFromJson } from "./load-menu.ts";

const initialMenu: Coffee[] = [
  { id: 1, name: "Americano", type: "hot", price: 55, available: true },
  { id: 2, name: "Iced Latte", type: "iced", price: 65, available: true },
  { id: 3, name: "Espresso", type: "hot", price: 50, available: false },
  { id: 4, name: "Mocha Frappe", type: "frappe", price: 80, available: true },
];

// ==================================================
console.log("=== ส่วนที่ 1: ฟังก์ชันจัดการเมนู ===");
// ==================================================
console.log("เมนูที่พร้อมขาย:", getAvailableCoffees(initialMenu));
console.log("เมนูแบบ iced:", filterByType(initialMenu, "iced"));
console.log("ค้นหาเมนูรหัส 2:", findCoffeeById(initialMenu, 2));
console.log("เรียงราคาจากน้อยไปมาก:", sortByPrice(initialMenu, "asc"));
console.log(
  "ราคาเฉลี่ยทั้งหมด:",
  `${calculateAveragePrice(initialMenu).toFixed(2)} บาท`
);

// ==================================================
console.log("\n=== ส่วนที่ 2: คลาส CoffeeMenu ===");
// ==================================================
const menu = new CoffeeMenu(initialMenu);

menu.add({
  id: 5,
  name: "Thai Tea Frappe",
  type: "frappe",
  price: 70,
  available: true,
});

console.log("จำนวนเมนูในคลาสหลังเพิ่ม:", menu.size);
console.log("จำนวนใน initialMenu เดิม (ต้องยังเป็น 4):", initialMenu.length);
console.log("ยอดรวมออเดอร์ [1, 2, 2]:", `${menu.orderTotal([1, 2, 2])} บาท`);

try {
  menu.orderTotal([1, 999]);
} catch (error: unknown) {
  console.log(
    "ทดสอบสั่งรหัสที่ไม่มี:",
    error instanceof Error ? error.message : String(error)
  );
}

try {
  menu.orderTotal([1, 3]);
} catch (error: unknown) {
  console.log(
    "ทดสอบสั่งเมนูที่ไม่พร้อมขาย:",
    error instanceof Error ? error.message : String(error)
  );
}

// ==================================================
console.log("\n=== ส่วนที่ 3: โหลดเมนูจากไฟล์ JSON ===");
// ==================================================
async function runJsonSection(): Promise<void> {
  try {
    const jsonUrl = new URL("../data/menu.json", import.meta.url);
    const loadedItems = await loadMenuFromJson(jsonUrl);

    console.log(`โหลดเมนูที่ถูกต้องสำเร็จ: ${loadedItems.length} รายการ`);
    console.log(
      "เมนูราคา 60-80 บาท:",
      filterByPriceRange(loadedItems, 60, 80)
    );
    console.log("จำนวนเมนูแยกตามประเภท:", countByType(loadedItems));
  } catch (error: unknown) {
    console.error(
      "เกิดข้อผิดพลาดในการโหลดไฟล์ JSON:",
      error instanceof Error ? error.message : String(error)
    );
  }
}

await runJsonSection();