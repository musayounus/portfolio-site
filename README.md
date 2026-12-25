# Portfolio

The personal site of Musaa Mohammad Younus, a full-stack engineer in Jeddah.

The opening screen runs a small simulation of a real problem from
[SmartCart](https://github.com/musayounus/SmartCart): 20 shoppers trying to buy the
last 8 items at once. With the row lock on, exactly 8 succeed. Switch it off and the
shop oversells.

The simulation is a pure function in [`lib/race.ts`](lib/race.ts), tested in
[`lib/race.test.ts`](lib/race.test.ts). The component only plays back what it returns.

## Run it

Needs Node.js 24 or newer.

```bash
npm install
npm run dev
```

Then open <http://localhost:3100>.

## Checks

```bash
npm run typecheck
npm run lint
npm test
npm run build
```

Built with Next.js, React and TypeScript.
