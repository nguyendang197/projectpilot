import { useReducer, useState } from "react";

interface ShoppingItem {
  id: number;
  name: string;
  description: string | undefined;
  price: number;
  discount: number | undefined;
}

const initialState: ShoppingItem[] = [];

const cartReducer = (state: ShoppingItem[], action: any) => {
  switch (action.type) {
    default:
      return state;
    case "addToCart":
      return [...state, action.payload];
    case "removeFromCart":
      const newState = state.filter((item: ShoppingItem) => {
        return item.id !== action.payload;
      });

      return newState;
  }
};

const ReducerDemoPage = () => {
  const [items, setItems] = useState([
    {
      id: new Date().getTime(),
      name: "Watch",
      description: "This is a watch",
      price: 100,
      discount: 5,
    },
  ]);
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addToCart = () => {
    const item = {
      id: new Date().getTime(),
      name: "Bag",
      description: "This is a bag",
      price: 100,
      discount: 5,
    };

    dispatch({ type: "addToCart", payload: item });
  };

  return (
    <>
      <h1>Reducer Demo</h1>
      <div className="cart">{state.length}</div>
      <div className="item-list">
        {items.map((item: ShoppingItem) => {
          const { id, name, description, price, discount } = item;

          return (
            <div key={id}>
              <h3>{name}</h3>
              <textarea value={description} onChange={() => {}}></textarea>
              <h4>${price}</h4>
              <span>{discount}%</span>
              <div className="actions">
                <button onClick={addToCart}>Add to Cart</button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default ReducerDemoPage;
