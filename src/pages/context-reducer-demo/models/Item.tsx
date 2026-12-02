export interface Item {
  id: string;
  name: string;
  description: string | undefined;
  price: number;
  discount: number | undefined;
}

export interface CartItem {
  id: string;
  name: string;
  description: string | undefined;
  price: number;
  discount: number | undefined;
  amount: number;
}

export interface ItemState {
  cart: CartItem[];
  list: Item[];
}
