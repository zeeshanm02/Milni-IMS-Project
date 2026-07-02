import type { InventoryItem, Category, Gender } from "../types";

const womenFirstNames = ["Aashu", "Aashumi", "Aayu", "Aisha", "Roshni", "Sravya", "Anjali", "Hima", "Kalki", "Jessie"];
const menFirstNames = ["Aditya", "Nasir", "Sagar", "Rohan", "Imran", "Farhan"];
const lehengaColors = ["Rose Gold", "Emerald", "Blush Pink", "Royal Blue", "Maroon", "Gold", "Hot Pink", "Dark Blue"];
const sherwaniColors = ["Beige", "Green", "Dark Blue", "Maroon", "Ivory"];
const sizesWomen = ["XS", "S", "S (Petite)", "M", "M (Tall)", "L", "XL", "XS-M"];
const sizesMen = ["38", "40", "42", "44", "46", "48"];
const racks = ["A-1", "A-2", "B-3", "B-4", "C-1", "C-2", "D-5"];

const categoryConfig: { category: Category; gender: Gender; count: number; priceRange: [number, number] }[] = [
  { category: "Lehenga", gender: "Women", count: 18, priceRange: [140, 400] },
  { category: "Jewelry", gender: "Women", count: 14, priceRange: [40, 150] },
  { category: "Kurta", gender: "Men", count: 12, priceRange: [80, 160] },
  { category: "Semi Formal", gender: "Women", count: 6, priceRange: [120, 220] },
  { category: "Sari", gender: "Women", count: 5, priceRange: [100, 250] },
  { category: "Sherwani", gender: "Men", count: 4, priceRange: [135, 150] },
  { category: "Jodhpuri", gender: "Men", count: 1, priceRange: [150, 180] },
];

const statuses: InventoryItem["status"][] = ["Available", "Available", "Available", "Reserved", "Rented", "Cleaning", "Alterations"];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDateBetween(start: Date, end: Date): string {
  const t = start.getTime() + Math.random() * (end.getTime() - start.getTime());
  return new Date(t).toISOString().slice(0, 10);
}

export function generateItems(): InventoryItem[] {
  const items: InventoryItem[] = [];
  let counter = 1;

  for (const cfg of categoryConfig) {
    for (let i = 0; i < cfg.count; i++) {
      const isWomen = cfg.gender === "Women";
      const name = isWomen ? randomFrom(womenFirstNames) : randomFrom(menFirstNames);
      const color = isWomen ? randomFrom(lehengaColors) : randomFrom(sherwaniColors);
      const size = isWomen ? randomFrom(sizesWomen) : randomFrom(sizesMen);
      const price = Math.round((cfg.priceRange[0] + Math.random() * (cfg.priceRange[1] - cfg.priceRange[0])) / 5) * 5;
      const id = `AYK-${String(counter).padStart(6, "0")}`;
      const created = randomDateBetween(new Date("2021-01-01"), new Date("2025-06-01"));

      items.push({
        id,
        sku: id,
        name: `${name} ${cfg.category} (${color})`,
        category: cfg.category,
        gender: cfg.gender,
        size,
        color,
        price,
        status: randomFrom(statuses),
        condition: (Math.floor(Math.random() * 3) + 3) as InventoryItem["condition"],
        rackLocation: `Rack ${randomFrom(racks)}`,
        createdAt: created,
        updatedAt: randomDateBetween(new Date(created), new Date()),
      });
      counter++;
    }
  }

  return items;
}