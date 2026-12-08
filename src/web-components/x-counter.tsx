/** @jsxImportSource #wc */
import { useComputed, useEffect, useSignal } from "./_runtime.ts";

export default function XCounter(props: { start?: number }) {
  const count = useSignal(props.start ?? 0);
  const many = useComputed(() => count.value > 2);
  useEffect(() => console.log("count =", count.value));

  return (
    <div class="flex items-center gap-3">
      <button class="rounded bg-blue-600 px-3 py-1 text-white hover:bg-blue-700" onClick={() => count.value++}>
        +1
      </button>
      <output class="font-mono">{count}</output>
      <p class={() => (many.value ? "text-green-700" : "hidden")}>Plus de 2 clics !</p>
    </div>
  );
}
