function GreeterPage(props: any) {
  console.log(props);

  return (
    <>
      <h1>Hello, {props.first}</h1>
    </>
  );
}

export default GreeterPage;
