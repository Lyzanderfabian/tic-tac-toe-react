# Tic-Tac-Toe

A two-player turn-based Tic-Tac-Toe game.

## How to run it

Clone the repo and install dependencies:

```bash
git clone https://github.com/your-username/tic-tac-toe-react.git
cd tic-tac-toe-react
npm install
```

Then run it:

```bash
npm run dev
```

Then open the local URL printed in your terminal.

## Features

- Classic 3x3 tile two-player Tic-Tac-Toe gameplay
- Have Win and Draw detectioon
- Turn indicator showing whose move it is
- Game reset once the match ends

## How It Works

- The board state is a 9-slot array, with each slot holding `null`, `1` (Player 1), or `2` (Player 2).
- A win is checked after every move by comparing the checking the current possible winning lines.
- Resetting the game is handled by changing a `key` prop on the `Game` component, which forces App componen to make a fresh Game component.

## Tech Stack

- [React](https://react.dev/) — for UI and logic
- [Vite](https://vitejs.dev/) — build tool and dev server
- [Tailwind CSS](https://tailwindcss.com/) — styling

