const GreeterPage = (props: any) => {
  const { first, last } = props;

  return (
    <>
      <h1>Hello, {first}</h1>
    </>
  );
};

export default GreeterPage;
