<div align="center">

# Musaa Mohammad Younus

**My portfolio, where every project can be played with.**

[![CI](https://github.com/musayounus/portfolio-site/actions/workflows/ci.yml/badge.svg)](https://github.com/musayounus/portfolio-site/actions/workflows/ci.yml)
[![Next.js](https://img.shields.io/badge/Next.js-16-000000?logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)

[Live site](https://musayounus.vercel.app) · [My work](https://musayounus.vercel.app/work) · [CV](https://musayounus.vercel.app/Musaa-Mohammad-Younus-CV.pdf) · [LinkedIn](https://www.linkedin.com/in/musaa-mohammad-younus/)

<a href="https://musayounus.vercel.app"><img src="app/opengraph-image.png" alt="The opening screen: I build products that hold up when everyone clicks at once" width="800"></a>

</div>

I'm a full-stack engineer in Jeddah. I wanted my portfolio to show how my projects
behave, not only describe them, so I built small simulations of the problem each one
solves. A crowd of 990 dots runs through the home page and turns into each project as
you scroll.

## What you can try

| Project | In the browser | What it shows |
|---|---|---|
| **[SmartCart](https://musayounus.vercel.app/work/smartcart)** | Send 990 shoppers after 8 items, then switch the row lock off | Why checkout needs a lock: with it, 8 sell. Without it, the shop oversells |
| **[DrinkChime](https://musayounus.vercel.app/work/drinkchime)** | Move the clock, or drink some water | A reminder that speaks up only when you fall behind |
| **[Makhzan](https://musayounus.vercel.app/work/makhzan)** | Cut the signal, keep scanning rugs, reconnect | A count that stays right when scans arrive backwards or twice |
| **[Wordle League](https://musayounus.vercel.app/work/wordle-bot)** | Pick how many guesses you usually need | 990 recorded games, one dot each |

## Highlights

- **Tested rules.** The logic behind the SmartCart, DrinkChime and Makhzan simulations is
  plain functions with no interface code, and each has its own tests.
- **One canvas, no animation library.** Every dot is drawn on a single 2D canvas, and the
  dots come to rest when nobody is moving.
- **Usable by everyone.** The demos work by keyboard and touch, results are announced to
  screen readers, and visitors who ask for less motion get still pictures.
- **Static pages.** Everything is built ahead of time, so there is no server or database
  to wait for.

## Getting started

You need [Node.js](https://nodejs.org/) 24 or newer.

```bash
git clone https://github.com/musayounus/portfolio-site.git
cd portfolio-site
npm install
npm run dev
```

Then open <http://localhost:3100>.

| Command | What it does |
|---|---|
| `npm run dev` | Starts the site on port 3100 |
| `npm test` | Runs the simulation tests |
| `npm run typecheck` | Checks the types |
| `npm run lint` | Checks the code style |
| `npm run build` | Makes the production build |

GitHub Actions runs the last four on every pull request and every push to `main`.

## Project structure

```text
app/                 Pages: home, work, and one page per project
components/
  Stage.tsx          Moves and draws the dots
  play/              The controls for each project's demo
lib/
  race.ts            SmartCart: who gets the last 8 items
  pace.ts            DrinkChime: when the next reminder is due
  sync.ts            Makhzan: counting scans once, in any order
  shapes.ts          Where each dot goes in every scene
  content.ts         Project, experience and education text
public/              Screenshots and my CV
```

## Contact

I'm at [musayounus95@gmail.com](mailto:musayounus95@gmail.com) and on
[LinkedIn](https://www.linkedin.com/in/musaa-mohammad-younus/).
