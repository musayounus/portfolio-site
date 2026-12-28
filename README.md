# Portfolio

The personal site of Musaa Mohammad Younus, a full-stack engineer in Jeddah.
See it live at **[musayounus.vercel.app](https://musayounus.vercel.app)**.

990 dots run through the home page and turn into each project, and every project can
be played with:

- **[SmartCart](https://github.com/musayounus/SmartCart):** 990 shoppers go after 8
  items. With the row lock on, exactly 8 succeed. Switch it off and the shop oversells.
- **DrinkChime:** move the clock or drink some water, and see when the phone speaks up.
- **Makhzan:** cut the signal, keep scanning rugs, and reconnect. The count stays right
  even when scans arrive backwards or twice.
- **Wordle League:** one dot for each of 990 recorded games.

## How it's put together

- [`lib/race.ts`](lib/race.ts), [`lib/pace.ts`](lib/pace.ts) and
  [`lib/sync.ts`](lib/sync.ts) hold the rules behind the simulations. They're pure
  functions with tests beside them.
- [`lib/shapes.ts`](lib/shapes.ts) says where each dot wants to be.
- [`components/Stage.tsx`](components/Stage.tsx) moves the dots on a single canvas. It
  uses no animation library, and shows still pictures to visitors who ask for less motion.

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
