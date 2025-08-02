const WebSocket = require('ws');
const http = require('http');
const { initializeGame, handleMove, applySkill } = require('./gameLogic/chessLogic');
const { matchPlayers } = require('./gameLogic/matchmaking');
const db = require('./database/db');

const server = http.createServer();
const wss = new WebSocket.Server({ server });

let games = {}; // Store active games

wss.on('connection', (ws) => {
    ws.on('message', (message) => {
        const data = JSON.parse(message);
        switch (data.type) {
            case 'matchmaking':
                matchPlayers(ws, wss, games);
                break;
            case 'move':
                handleMove(data.gameId, data.move, ws, games);
                break;
            case 'skill':
                applySkill(data.gameId, data.skill, ws, games);
                break;
        }
    });
});

server.listen(8080, () => console.log('Server running on port 8080'));
