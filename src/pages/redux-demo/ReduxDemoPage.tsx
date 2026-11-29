import { useDispatch, useSelector } from "react-redux";
import { change, decrement, increment } from "../../redux/counterSlice";

const ReduxDemoPage = () => {
  const count = useSelector((state: any) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Redux Demo</h1>
      <div>
        <button onClick={() => dispatch(increment())}>Increment</button>
        <input
          value={count}
          onChange={(e: any) => dispatch(change(e.target.value))}
        />
        <button onClick={() => dispatch(decrement())}>Decrement</button>
      </div>
    </>
  );
};

export default ReduxDemoPage;
