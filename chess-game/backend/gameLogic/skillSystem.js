const applySkill = (gameId, skill, ws, games) => {
    const game = games[gameId];
    switch (skill.type) {
        case 'extraLife':
            attachExtraLife(game, skill.target);
            break;
        case 'areaStun':
            applyAreaStun(game, skill.target);
            break;
        case 'undoMoves':
            undoLastMoves(game);
            break;
        case 'singlePieceStun':
            stunPiece(game, skill.target);
            break;
    }
    broadcastGameState(gameId, games);
};

const attachExtraLife = (game, target) => {
    // Add extra life to the target piece
};

const applyAreaStun = (game, target) => {
    // Stun pieces in a 1-square radius
};

const undoLastMoves = (game) => {
    // Undo last two moves
};

const stunPiece = (game, target) => {
    // Stun a single piece
};

module.exports = { applySkill };
