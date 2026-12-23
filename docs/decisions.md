# Design decisions

Each entry says what we chose, why, and what it costs. We add to this file with every step.

## 1. Components only display
**Why:** a component with no logic can be reused, and changing the design can't break the rules.
**Cost:** more small files.

## 2. One store per screen, using signals
**Why:** all of a screen's logic is in one place and can be tested without a browser. The Ask screen doesn't share its
state with other screens, so a global library such as NgRx would add work without helping.
**Cost:** if screens later need to share a lot of state, we'll need to rethink this.

## 3. The screen is always in exactly one state
`AskState` is `idle`, `loading`, `answered`, `not-found` or `error`.
**Why:** with separate flags such as `isLoading` and `hasError`, both could be true at once. Here that can't happen.
**Cost:** none worth mentioning.

## 4. `AskApi` is a contract with swappable versions
**Why:** we can build and test the screen before the backend exists. Going live means changing one line in
`app.config.ts`.
**Cost:** the mock can drift from the real backend, so we'll check the two against each other when we connect them.

## 5. DTOs are kept apart from what the screen uses
**Why:** if the backend renames a field, only `ask.mapper.ts` changes, not every component.
**Cost:** one extra mapping step.

## 6. The highlighter shows nothing rather than guessing
`splitByQuote` only highlights an exact match.
**Why:** marking the wrong words would make a wrong answer look trustworthy.
**Cost:** the backend must send the quote exactly as it appears in the clause.

## 7. Tailwind with design tokens
**Why:** Stitch designs in Tailwind, so we keep its look. Colours and sizes have names (`primary`, `highlight`) in one
file, so a rebrand is a small change.
**Cost:** long class lists in the HTML.
