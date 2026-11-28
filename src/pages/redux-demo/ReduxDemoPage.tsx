import { useDispatch, useSelector } from "react-redux";
import { decrement, increment } from "../../redux/counterSlice";

const ReduxDemoPage = () => {
  const count = useSelector((state: any) => state.value);
  const dispatch = useDispatch();

  return (
    <>
      <h1>Redux Demo</h1>
      <div className="container">
        <button onClick={() => dispatch(increment())}>Increment</button>
        <label>{count}</label>
        <button onClick={() => dispatch(decrement())}>Decrement</button>
      </div>
    </>
  )
}

export default ReduxDemoPage;
