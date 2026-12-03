// Modèles de données partagés (compatibles BAMA GROW Light ↔ Android)

export interface User {
  id: string;
  email: string;
  role: "user" | "admin";
  createdAt: string;
}

export interface Variety {
  product_id: number;
  name: string;
  slug: string;
  type: "Auto" | "Fem" | "Reg" | "Regulars";
  status: "available" | "out_of_stock";
  file: string;
  scene: string;
}

export interface Lot {
  id: string;
  varietyId: number;
  userId: string;
  batchCode: string;
  status: "active" | "archived" | "consumed";
  createdAt: string;
  notes?: string;
}

export interface Document {
  id: string;
  lotId?: string;
  userId: string;
  type: "photo" | "pdf" | "note";
  url: string;
  createdAt: string;
}

export interface JournalEntry {
  id: string;
  lotId: string;
  userId: string;
  date: string;
  observation: string;
  createdAt: string;
}

export interface AuthSession {
  userId: string;
  token: string;
  expiresAt: string;
}
