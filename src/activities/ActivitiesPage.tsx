import { useEffect, useState } from "react";

const ActivitiesPage = () => {
  const [count, setCount] = useState<number>(0);
  const [isAlert, setIsAlert] = useState<boolean>(false);

  const increment = () => {
    const newCount = count + 1;

    setCount(newCount);
  };

  const decrement = () => {
    const newCount = count - 1;

    setCount(newCount);
  };

  useEffect(() => {
    if (count < -2 || count > 2) {
      setIsAlert(true);
    } else {
      setIsAlert(false);
    }
  }, [count]);

  return (
    <>
      <h1>Activities</h1>
      {isAlert ? (
        <h2 className="alert">ALERT!!!</h2>
      ) : (
        <h2 className="safe">Should be between -2 and 2</h2>
      )}
      <h2>{count}</h2>
      <div>
        <button onClick={increment}>+ Increase count</button>
        <button onClick={decrement}>- Decrease count</button>
      </div>
    </>
  );
};

export default ActivitiesPage;
