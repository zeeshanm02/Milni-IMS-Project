// types.ts

export type Category =
  | "Lehenga"
  | "Sari"
  | "Kurta"
  | "Sherwani"
  | "Semi Formal"
  | "Jewelry"
  | "Jodhpuri";

export type Gender = "Women" | "Men" | "Unisex";

export type ItemStatus =
  | "Available"
  | "Reserved"
  | "Rented"
  | "Cleaning"
  | "Alterations"
  | "Retired";

export interface InventoryItem {
  id: string;               // e.g. "AYK-000001"
  sku: string;               // same as id, kept separate in case SKU ever diverges
  name: string;               // "Aashu Lehenga (Rose Gold)"
  category: Category;
  gender: Gender;
  size: string;               // messy on purpose: "M", "S (Petite)", "42", "XS-M"
  color: string;
  price: number;               // rental price, USD
  status: ItemStatus;
  condition: 1 | 2 | 3 | 4 | 5; // condition score
  rackLocation: string;         // "Rack B-4"
  createdAt: string;             // ISO date
  updatedAt: string;             // ISO date
  notes?: string;
}