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
  unitOfMeasureId: number;
  unitOfMeasure: UnitOfMeasure;
}
