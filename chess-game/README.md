# 2D Online Multiplayer Chess Game

This project is a 2D online multiplayer chess game with unique skill cards and a progression system.

## Features

- **Standard Chess Rules**: Play chess with standard rules and piece movements.
- **Skill Card System**: Use unique skill cards to gain an advantage during matches.
- **Passive Perks**: Choose passive perks to enhance gameplay.
- **Progression System**: Earn points to unlock new skills and perks.
- **Real-Time Multiplayer**: Play against other players in real-time.

## Tech Stack

- **Frontend**: HTML5 Canvas, JavaScript
- **Backend**: Node.js, WebSocket
- **Database**: MongoDB

## Setup

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the server:
   ```bash
   node backend/server.js
   ```
4. Open `frontend/index.html` in a browser to play the game.

## How to Add New Skills or Perks

1. **Skills**: Add a new case in the `applySkill` function in `backend/gameLogic/skillSystem.js`.
2. **Perks**: Update the perk system logic in `backend/gameLogic/perkSystem.js`.

## License

This project is licensed under the MIT License.
