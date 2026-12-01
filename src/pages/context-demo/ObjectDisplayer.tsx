import { useContext } from "react";
import { SharedInfoContext, useSharedInfo } from "./ContextDemoPage";

const ObjectDisplayer = () => {
  // This line: () => {} is not the same as {}. Why?
  // const { sharedNumber, sharedTrait } = useSharedInfo;

  const { sharedNumber, sharedTrait } = useContext(SharedInfoContext);

  return (
    <>
      <pre>{sharedNumber}</pre>
      <pre>{sharedTrait}</pre>
    </>
  );
};

export default ObjectDisplayer;
