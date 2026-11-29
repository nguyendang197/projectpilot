import axios from "axios";
import { useEffect } from "react";

const ApiDemoPage = () => {
  const fetchData = () => {
    axios
      .get("http://localhost:2330/springboot/hello")
      .then((response: any) => response.data)
      .then((data: any) => console.log(data));
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <>
      <h1>API Demo</h1>
    </>
  );
};

export default ApiDemoPage;
