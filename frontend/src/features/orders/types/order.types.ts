export interface Client {
  id: number;
  name: string;
}

export interface UnitOfMeasure {
  id: number;
  name: string;
  symbol: string;
}

export interface Product {
  id: number;
  name: string;
  defaultPrice: number;
  unitOfMeasureId: number | null;
  unitOfMeasure?: UnitOfMeasure | null;
}

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "in_progress"
  | "completed"
  | "cancelled";

export const orderStatusOptions = [
  { value: "pending", label: "Pendente" },
  { value: "confirmed", label: "Confirmado" },
  { value: "in_progress", label: "Em andamento" },
  { value: "completed", label: "Concluído" },
  { value: "cancelled", label: "Cancelado" },
] satisfies { value: OrderStatus; label: string }[];
