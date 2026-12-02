import { useContext, useReducer } from "react";
import { itemContext } from "./context/ItemContext";
import { itemReducer } from "./reducer/ItemReducer";
import type { CartItem, Item } from "./models/Item";
import { v4 as uuidv4 } from "uuid";
import { ADD_ITEM_TO_CART, ADD_ITEM_TO_LIST } from "./constants/actions";

/**
 * Allowing users to input new items into the item list above
 * Allowing users to add items from the list into a cart
 * The cart displays the number of items
 * How the connection works:
 * - Component to reducer
 * - Reducer to context
 */
const ContextReducerDemoPage = () => {
  const useItemContext = useContext(itemContext);
  const [state, dispatch] = useReducer(itemReducer, useItemContext);

  const handleSubmission = (formData: FormData) => {
    const item: Item = {
      id: uuidv4(),
      name: formData.get("name") as string,
      description: formData.get("description") as string,
      price: Number(formData.get("price")),
      discount: Number(formData.get("discount")),
    };

    dispatch({ type: ADD_ITEM_TO_LIST, payload: item });
  };

  const addToCart = (item: Item) => {
    dispatch({ type: ADD_ITEM_TO_CART, payload: { ...item } });
  };

  const getCartAmount = () => {
    let amount = 0;

    for (const cartItem of state.cart) {
      amount += cartItem.amount;
    }

    return amount;
  };

  return (
    <>
      <h1>Context + Reducer Demo</h1>

      <h2>Cart</h2>
      <pre>Amount: {getCartAmount().toString()}</pre>
      <div className="item-cart-container">
        {state.cart.map((cartItem: CartItem) => {
          const { id, name, description, price, discount, amount } = cartItem;

          return (
            <div key={id} className="item">
              <div className="info">
                <div className="name">{name}</div>
                <div>{description}</div>
                <div className="price">${price}</div>
                <div className="discount">{discount}%</div>
                <h5>{amount}</h5>
              </div>
            </div>
          );
        })}
      </div>

      <h2>Items</h2>
      <div className="item-list-container">
        {state.list.map((item: Item) => {
          const { id, name, description, price, discount } = item;

          return (
            <div key={id} className="item">
              <div className="info">
                <div className="name">{name}</div>
                <div>{description}</div>
                <div className="price">${price}</div>
                <div className="discount">{discount}%</div>
              </div>
              <div className="actions">
                <button onClick={() => addToCart(item)}>Add to Cart</button>
              </div>
            </div>
          );
        })}
      </div>
      <form className="form-container" action={handleSubmission}>
        <div className="form">
          <label>Item name: </label>
          <input name="name" />
        </div>
        <div className="form">
          <label>Description: </label>
          <input name="description" />
        </div>
        <div className="form">
          <label>Price: </label>
          <input type="number" name="price" />
        </div>
        <div className="form">
          <label>Discount: </label>
          <input type="number" name="discount" />
        </div>
        <div className="actions">
          <button type="submit">Submit</button>
        </div>
      </form>
    </>
  );
};

export default ContextReducerDemoPage;
