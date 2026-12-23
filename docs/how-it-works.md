# How it works

## Follow one question through the code

You type "What is the policy around broken work equipment?" and choose Ask.

1. **`question-form`** sends out an `asked` event. It doesn't know what happens next.
2. **`ask-page.html`** passes that event to `store.ask()`. The page only connects things.
3. **`ask.store.ts`** checks that the question isn't empty, sets the state to `loading` and calls `AskApi`.
4. **`AskApi`** is only a contract: "give me a question, I return a reply". Today `MockAskApi` answers it.
   Later an HTTP version will.
5. **`ask.mapper.ts`** turns the backend's reply (a DTO) into what the screen needs. It builds the clause label and the
   PDF link, and uses `splitByQuote` to work out which words to highlight.
6. **`ask.store.ts`** saves the result as the new state: `answered`, `not-found` or `error`.
7. **`ask-page.html`** sees the new state and shows the matching component.

Data goes down into components and events come back up. Nothing skips a layer.

## Where to look when something is wrong

| Problem | Look in |
|---|---|
| Wrong colour, size or spacing | `styles.css`, or the component's `.html` |
| Wrong words highlighted | `split-by-quote.ts` |
| Wrong label or PDF link | `ask.mapper.ts` |
| Button enabled at the wrong time, stuck on loading | `ask.store.ts` |
| Wrong answer | The backend, or `mock-ask.api.ts` for now |

## Words worth knowing

- **DTO:** the exact shape of the JSON we exchange with the backend.
- **Store:** holds a screen's state and the rules for changing it.
- **Signal:** a value that tells Angular to update the screen when it changes.
- **Dependency injection:** a class asks for what it needs (`inject(AskApi)`) and Angular decides which version it gets.
