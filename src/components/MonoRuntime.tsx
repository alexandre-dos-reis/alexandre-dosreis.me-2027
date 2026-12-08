// Uses every mono-jsx client feature so each page ships the full runtime on first load:
// client-side navigations then only need to run the new page's data (see src/client/main.ts).
export function MonoRuntime(this: FC<{ on: boolean }>) {
  this.on = false;
  this.effect(() => {});
  return (
    <div hidden class={this.$(() => [{ on: this.on }])} style={this.$(() => ({ opacity: this.on ? 1 : 0 }))} onClick={() => {}}>
      <show when={this.on}>.</show>
      <switch value={this.on}>.</switch>
    </div>
  );
}
