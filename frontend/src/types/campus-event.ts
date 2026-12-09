// src/types/campus-event.ts

export type Category = "Seminer" | "Atölye" | "Söyleşi" | "Yarışma";

export interface User {
  _id: string;
  name: string;
  email: string;
}

export interface CampusEvent {
  _id: string;
  title: string;
  category: Category;
  capacity: number;
  date: string; // "GG-AA-YYYY"
  time: string;
  location: string;
  description: string;
  owner: string;
  image?: string;
}

export interface EventPayload {
  title: string;
  category: Category;
  capacity: number;
  date: string; // "GG-AA-YYYY"
  time: string;
  location: string;
  description: string;
}

export interface EventFormData {
  title: string;
  category: Category | "";
  capacity: string;
  date: string; // "YYYY-AA-GG" (input type="date")
  time: string;
  location: string;
  description: string;
}

export interface EventFormErrors {
  title?: string;
  category?: string;
  capacity?: string;
  date?: string;
  time?: string;
  location?: string;
  description?: string;
}
