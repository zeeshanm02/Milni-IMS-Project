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

export interface RentalRecord {
  rentalNumber: string;
  customerName: string;
  customerId: string;
  pickupDate: string;
  returnDate: string;
  price: number;
  deposit: number;
  lateFee?: number;
  damageCharge?: number;
  employee: string;
  status: "Returned On Time" | "Returned Late" | "Upcoming" | "Active";
}

export interface CleaningRecord {
  date: string;
  type: string;
  assignedTo: string;
  cost: number;
  inspectionPassed: boolean;
  notes?: string;
}

export interface InventoryItem {
  id: string;
  sku: string;
  name: string;
  category: Category;
  gender: Gender;
  size: string;
  color: string;
  price: number;
  status: ItemStatus;
  condition: 1 | 2 | 3 | 4 | 5;
  rackLocation: string;
  createdAt: string;
  updatedAt: string;
  notes?: string;
  rentalHistory: RentalRecord[];
  cleaningHistory: CleaningRecord[];
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  measurements: string;
  preferredSizes: string[];
  preferredColors: string[];
  notes?: string;
}