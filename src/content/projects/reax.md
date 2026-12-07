---
title: reax
summary: Fine-grained reactive UI library powered by RxJS where components run once on mount and signals stream updates directly to DOM nodes.
category: Frontend & Libraries
tools: [TypeScript, RxJS, JSX, Signals]
featured: true
order: 3
year: "2026"
image: /projects/reax.png
repo: https://github.com/snoofox/reax
live: https://snoofox.github.io/reax/
---

`reax` pairs JSX syntax with RxJS observables so state primitives and UI updates share a single reactive model—without a virtual DOM or component re-render loops.

## Highlights

- **RxJS-Native Signals**: Every `signal` and `computed` inherits from `Observable`, giving direct access to operators like `debounceTime`, `switchMap`, `filter`, and `combineLatest` without extra state libraries.
- **Direct DOM Bindings**: Dynamic expressions subscribe to individual text nodes and attributes, updating only what changed while component setup functions run once.
- **Automatic Cleanup**: Subscriptions inside components, `<Show>`, and `<For>` tear down automatically when branches unmount.

```tsx
import { render, signal, computed } from "@snoofox/reax";

function Counter() {
  const count = signal(0);
  const doubled = computed(() => count() * 2);

  return (
    <button onClick={() => count((c) => c + 1)}>
      {count} (x2 = {doubled})
    </button>
  );
}

render(<Counter />, document.getElementById("root")!);
```
