import type { InventoryItem, Category, Gender, RentalRecord, CleaningRecord } from "../types";
import { customers } from "./customers";

const womenFirstNames = ["Aashu", "Aashumi", "Aayu", "Aisha", "Roshni", "Sravya", "Anjali", "Hima", "Kalki", "Jessie"];
const menFirstNames = ["Aditya", "Nasir", "Sagar", "Rohan", "Imran", "Farhan"];
const lehengaColors = ["Rose Gold", "Emerald", "Blush Pink", "Royal Blue", "Maroon", "Gold", "Hot Pink", "Dark Blue"];
const sherwaniColors = ["Beige", "Green", "Dark Blue", "Maroon", "Ivory"];
const sizesWomen = ["XS", "S", "S (Petite)", "M", "M (Tall)", "L", "XL", "XS-M"];
const sizesMen = ["38", "40", "42", "44", "46", "48"];
const racks = ["A-1", "A-2", "B-3", "B-4", "C-1", "C-2", "D-5"];

const employees = ["Simran", "Zoya", "Aaliyah", "Devika", "Noor"];
const cleaningVendors = ["Elegant Cleaners", "Silk & Shine Cleaners", "Aayka In-House Care", "Premier Garment Care"];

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

let rentalCounter = 10001;

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function randomDateBetween(start: Date, end: Date): string {
  const t = start.getTime() + Math.random() * (end.getTime() - start.getTime());
  return new Date(t).toISOString().slice(0, 10);
}

function addDays(dateStr: string, days: number): string {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

function generateHistory(createdAt: string, basePrice: number, status: InventoryItem["status"], todayStr: string) {
  const rentalHistory: RentalRecord[] = [];
  const cleaningHistory: CleaningRecord[] = [];

  const count = Math.floor(Math.random() * 5) + 2; // 2-6 past rentals
  let cursor = createdAt;

  for (let i = 0; i < count; i++) {
    cursor = addDays(cursor, Math.floor(Math.random() * 40) + 10);
    if (cursor > todayStr) break;

    const duration = Math.floor(Math.random() * 4) + 3; // 3-6 days
    const pickupDate = cursor;
    const returnDate = addDays(pickupDate, duration);
    const hadLateFee = Math.random() < 0.15;
    const hadDamage = Math.random() < 0.12;
    const customer = randomFrom(customers);

    rentalHistory.push({
      rentalNumber: `R-${rentalCounter++}`,
      customerName: customer.name,
      customerId: customer.id,
      pickupDate,
      returnDate,
      price: basePrice,
      deposit: Math.round((basePrice * 1.4) / 10) * 10,
      lateFee: hadLateFee ? Math.round(Math.random() * 50 + 25) : undefined,
      damageCharge: hadDamage ? Math.round(Math.random() * 70 + 20) : undefined,
      employee: randomFrom(employees),
      status: hadLateFee ? "Returned Late" : "Returned On Time",
    });

    const cleanDate = addDays(returnDate, 1);
    cleaningHistory.push({
      date: cleanDate,
      type: "Dry Clean",
      assignedTo: randomFrom(cleaningVendors),
      cost: Math.round(Math.random() * 20 + 20),
      inspectionPassed: Math.random() > 0.05,
      notes: hadDamage ? "Minor repair completed before return to inventory" : undefined,
    });

    cursor = cleanDate;
  }

  // Extra record reflecting the item's current live status
  if (status === "Rented") {
    const customer = randomFrom(customers);
    const pickupDate = addDays(todayStr, -(Math.floor(Math.random() * 5) + 1));
    const duration = Math.floor(Math.random() * 4) + 3;
    const returnDate = addDays(pickupDate, duration);
    rentalHistory.push({
      rentalNumber: `R-${rentalCounter++}`,
      customerName: customer.name,
      customerId: customer.id,
      pickupDate,
      returnDate,
      price: basePrice,
      deposit: Math.round((basePrice * 1.4) / 10) * 10,
      employee: randomFrom(employees),
      status: "Active",
    });
  } else if (status === "Reserved") {
    const customer = randomFrom(customers);
    const pickupDate = addDays(todayStr, Math.floor(Math.random() * 10) + 1);
    const duration = Math.floor(Math.random() * 4) + 3;
    const returnDate = addDays(pickupDate, duration);
    rentalHistory.push({
      rentalNumber: `R-${rentalCounter++}`,
      customerName: customer.name,
      customerId: customer.id,
      pickupDate,
      returnDate,
      price: basePrice,
      deposit: Math.round((basePrice * 1.4) / 10) * 10,
      employee: randomFrom(employees),
      status: "Upcoming",
    });
  }

  return { rentalHistory, cleaningHistory };
}

export function generateItems(): InventoryItem[] {
  const items: InventoryItem[] = [];
  const today = new Date();
  const todayStr = today.toISOString().slice(0, 10);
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
      const updated = randomDateBetween(new Date(created), today);
      const status = randomFrom(statuses);

      const { rentalHistory, cleaningHistory } = generateHistory(created, price, status, todayStr);

      items.push({
        id,
        sku: id,
        name: `${name} ${cfg.category} (${color})`,
        category: cfg.category,
        gender: cfg.gender,
        size,
        color,
        price,
        status,
        condition: (Math.floor(Math.random() * 3) + 3) as InventoryItem["condition"],
        rackLocation: `Rack ${randomFrom(racks)}`,
        createdAt: created,
        updatedAt: updated,
        rentalHistory,
        cleaningHistory,
      });
      counter++;
    }
  }

  return items;
}