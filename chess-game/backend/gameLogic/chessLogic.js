const initializeGame = () => {
    return {
        board: createInitialBoard(),
        players: [],
        turn: 'white',
        skillCards: { white: [], black: [] },
    };
};

const handleMove = (gameId, move, ws, games) => {
    const game = games[gameId];
    if (isValidMove(game.board, move, game.turn)) {
        updateBoard(game.board, move);
        game.turn = game.turn === 'white' ? 'black' : 'white';
        broadcastGameState(gameId, games);
    } else {
        ws.send(JSON.stringify({ type: 'error', message: 'Invalid move' }));
    }
};

const isValidMove = (board, move, turn) => {
    // Implement chess rules here
    return true;
};

const updateBoard = (board, move) => {
    // Update board state
};

const broadcastGameState = (gameId, games) => {
    const game = games[gameId];
    game.players.forEach((player) => {
        player.ws.send(JSON.stringify({ type: 'update', game }));
    });
};

module.exports = { initializeGame, handleMove };
