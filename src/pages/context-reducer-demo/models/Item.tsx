export interface Item {
  id: string;
  name: string;
  description: string | undefined;
  price: number;
  discount: number | undefined;
}

export interface ItemState {
  itemCart: Item[],
  itemList: Item[],
};
