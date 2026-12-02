import { createContext } from "react";
import type { ItemState } from "../models/Item";

const itemContext = createContext<ItemState>({
  cart: [],
  list: [],
});

export { itemContext };
