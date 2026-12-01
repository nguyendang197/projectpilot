import { createContext, useContext, useState } from "react";
import ObjectDisplayer from "./ObjectDisplayer";

interface SharedInfo {
  sharedNumber: number | undefined;
  sharedTrait: string | undefined;
}

// Context
const SharedInfoContext = createContext<SharedInfo>({
  sharedNumber: 0,
  sharedTrait: "",
});

// Custom hook
// Currently not working due to having a problem
// Why is () => {} different from {}?
const useSharedInfo = () => {
  return useContext<SharedInfo>(SharedInfoContext);
};

const ContextDemoPage = () => {
  const [sharedNumber, setSharedNumber] = useState<number>(123);
  const [sharedTrait, setSharedTrait] = useState<string>("abc");

  return (
    // Provider
    <SharedInfoContext.Provider value={{ sharedNumber, sharedTrait }}>
      <h1>Context Demo</h1>

      <ObjectDisplayer></ObjectDisplayer>
    </SharedInfoContext.Provider>
  );
};

export {useSharedInfo, SharedInfoContext}

export default ContextDemoPage;
