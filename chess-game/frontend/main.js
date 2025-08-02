import { drawBoard, drawPieces } from './ui/board.js';
import { renderSkillCards } from './ui/skillCards.js';

const canvas = document.getElementById('chess-board');
const ctx = canvas.getContext('2d');
canvas.width = 400;
canvas.height = 400;

drawBoard(ctx);

const gameState = {
    board: [], // Initialize with actual board state
    skillCards: [
        { name: 'Extra Life' },
        { name: 'Area Stun' },
    ],
};

drawPieces(ctx, gameState.board);
renderSkillCards(gameState.skillCards);
