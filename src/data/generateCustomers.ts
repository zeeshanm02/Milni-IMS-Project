import type { Customer } from "../types";

const names = [
  "Priya Patel", "Aisha Khan", "Fatima Ali", "Zara Ahmed", "Meera Shah",
  "Nadia Hussain", "Rhea Malhotra", "Sana Iqbal", "Divya Reddy",
  "Farah Siddiqui", "Kavya Nair", "Alia Baig", "Simone Roy", "Tara Bhatt",
];

const sizes = ["XS", "S", "S (Petite)", "M", "M (Tall)", "L", "XL"];
const colors = ["Emerald", "Rose Gold", "Royal Blue", "Maroon", "Blush Pink", "Gold", "Ivory"];

const noteOptions = [
  "Usually rents for wedding receptions.",
  "Prefers emerald green.",
  "Needs extra sleeve length.",
  "Regular during engagement season.",
  "Always books a fitting appointment first.",
  "Referred by a previous client.",
  "Prefers heavier embroidery styles.",
  "Prefers lighter fabrics for summer events.",
];

function randomFrom<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function pickN<T>(arr: T[], n: number): T[] {
  const copy = [...arr];
  const out: T[] = [];
  for (let i = 0; i < n && copy.length; i++) {
    const idx = Math.floor(Math.random() * copy.length);
    out.push(copy.splice(idx, 1)[0]);
  }
  return out;
}

function phoneFor(index: number): string {
  return `(347) 555-${String(1000 + index).slice(-4)}`;
}

function emailFor(name: string): string {
  return `${name.toLowerCase().replace(/[^a-z]+/g, ".")}@gmail.com`;
}

export function generateCustomers(): Customer[] {
  return names.map((name, i) => ({
    id: `CUST-${String(i + 1).padStart(4, "0")}`,
    name,
    phone: phoneFor(i),
    email: emailFor(name),
    measurements: `Bust ${32 + (i % 6) * 2}", Waist ${24 + (i % 6) * 2}", Hips ${34 + (i % 6) * 2}"`,
    preferredSizes: pickN(sizes, 2),
    preferredColors: pickN(colors, 2),
    notes: randomFrom(noteOptions),
  }));
}