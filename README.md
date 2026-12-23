# Ask Policy

Employees ask a question and get a short answer from the company's policies, with the exact words it comes from.

## Run the frontend

Needs Node 22.22.3 or later, 24.15 or later, or 26.

```
cd frontend
npm install
npm start
```

Open http://localhost:4200. Answers are fixed samples until the backend exists.
Run the tests with `npm test`.

## Where code goes

| Folder in `frontend/src/app` | Holds | Must not contain |
|---|---|---|
| `features/<name>/components` | Display components: inputs in, events out | Services, HTTP calls, decisions |
| `features/<name>/<name>-page` | Connects the store to the components | Logic |
| `features/<name>/state` | The store: all the screen's logic | HTML, HTTP details |
| `features/<name>/data` | API contract, backend JSON types, mapping | Anything about display |
| `shared` | Pieces used by more than one feature | Anything about one feature |
| `layout` | Header and page frame | Feature code |

Colours, sizes and spacing live in `frontend/src/styles.css`.
