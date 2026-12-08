export function Home() {
  return (
    <>
      <h1>Hello from Nitro + mono-jsx</h1>
      <button onClick={() => console.log("hello from client side")}>click me</button>
    </>
  );
}
