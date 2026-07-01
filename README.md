## How to run

### 1. Start the backend

```bash
cd back-end
npm install
npm run dev
```

The API is now running at `http://localhost:5000`.

### 2. Start the frontend

```bash
cd front-end
npm install
npm run dev
```

 **Usually it runs on `5173`, if not make sure to replace `CORS_PORT` in the server.ts file with your port number**

---

## Undo / Redo — how it works

Undo and redo use the **Memento pattern**, held inside the Zustand store at
[`front-end/src/stores/bundleStore.ts`](front-end/src/stores/bundleStore.ts).

### The idea

I used **memento** pattern, which is simply a full snapshot of that object at a moment in time.

We keep two stacks of snapshots:

- **`pastStack`** — snapshots we can go *back* to (undo).
- **`futureStack`** — snapshots we can go *forward* to (redo).

### What happens on each action

**1. Making a change** (`setPart`, `clearCategory`, `removePart`, `reset`)

Every change goes through one helper, `save`:

- push the **current** `selected` snapshot onto the front of `pastStack`
- set `selected` to the new value
- clear `futureStack` (a new change means there's nothing to redo anymore)

**2. Undo**

- take the newest snapshot off `pastStack`
- push the **current** `selected` onto `futureStack` (so redo can bring it back)
- make that snapshot the new `selected`

**3. Redo**

- take the newest snapshot off `futureStack`
- push the **current** `selected` onto `pastStack`
- make that snapshot the new `selected`
