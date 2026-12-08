export function About(this: FC) {
  this.effect(() => {
    console.log("JS client de la page about");
  });
  return <h1>About</h1>;
}
