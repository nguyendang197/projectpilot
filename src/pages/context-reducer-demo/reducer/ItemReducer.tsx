import { ADD_ITEM_TO_LIST, ADD_ITEM_TO_CART } from "../constants/actions";
import type { CartItem, Item, ItemState } from "../models/Item";

const itemReducer = (state: ItemState, action: any) => {
  switch (action.type) {
    default:
      return state;
    case ADD_ITEM_TO_LIST: {
      const newList: Item[] = [...state.list];
      newList.push(action.payload);

      return { ...state, list: newList };
    }
    case ADD_ITEM_TO_CART: {
      const newCart: CartItem[] = [...state.cart];

      if (newCart.length > 0) {
        const index = newCart.findIndex(
          (cartItem: CartItem) => cartItem.id === action.payload.id,
        );

        if (index > -1) {
          newCart.map((cartItem: CartItem) => {
            if (cartItem.id === action.payload.id) {
              cartItem.amount++;
            }
          });
        } else {
          const cartItem: CartItem = {
            ...action.payload,
            amount: 1,
          };
          newCart.push(cartItem);
        }
      } else {
        const cartItem: CartItem = {
          ...action.payload,
          amount: 1,
        };
        newCart.push(cartItem);
      }

      return { ...state, cart: newCart };
    }
  }
};

export { itemReducer };
