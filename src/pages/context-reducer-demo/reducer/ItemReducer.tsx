import { ADD_ITEM_TO_LIST, ADD_ITEM_TO_CART } from "../constants/actions";
import type { CartItem, Item, ItemState } from "../models/Item";

const itemReducer = (state: ItemState, action: any) => {
  switch (action.type) {
    default:
      return state;
    case ADD_ITEM_TO_LIST: {
      console.log(1);
      const newList: Item[] = [];
      for (const item of state.list) {
        const newItem = { ...item };
        newList.push(newItem);
      }

      newList.push(action.payload);

      return { ...state, list: newList };
    }
    case ADD_ITEM_TO_CART: {
      const newCart: CartItem[] = [];
      for (const cartItem of state.cart) {
        const newCartItem = { ...cartItem };
        newCart.push(newCartItem);
      }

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
