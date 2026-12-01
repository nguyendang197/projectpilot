import { ADD_ITEM_TO_LIST, ADD_ITEM_TO_CART } from "../constants/actions";
import type { ItemState } from "../models/Item";

const itemReducer = (state: ItemState, action: any) => {
  switch (action.type) {
    default:
      return state;
    case ADD_ITEM_TO_LIST: {
      const newItemList = [...state.itemList];
      newItemList.push(action.payload);

      return { ...state, itemList: newItemList };
    }
    case ADD_ITEM_TO_CART: {
      const newItemCart = [...state.itemCart];
      newItemCart.push(action.payload);

      return { ...state, itemCart: newItemCart };
    }
  }
};

export { itemReducer };
