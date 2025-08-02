const drawBoard = (ctx) => {
    for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
            ctx.fillStyle = (i + j) % 2 === 0 ? '#fff' : '#000';
            ctx.fillRect(i * 50, j * 50, 50, 50);
        }
    }
};

const drawPieces = (ctx, board) => {
    // Draw pieces based on board state
};

export { drawBoard, drawPieces };
