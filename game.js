class Tetris {
    constructor() {
        this.canvas = document.getElementById('canvas');
        this.ctx = this.canvas.getContext('2d');
        this.board = [];
        for(var i = 0; i < 20; i++) {
            this.board[i] = [];
            for(var j = 0; j < 10; j++) {
                this.board[i][j] = 0;
            }
        }
        this.pieces = [
            [[1,1,1,1]],
            [[1,1],[1,1]],
            [[0,1,0],[1,1,1]],
            [[1,0,0],[1,1,1]],
            [[0,0,1],[1,1,1]],
            [[0,1,1],[1,1,0]],
            [[1,1,0],[0,1,1]]
        ];
        this.piece = null;
        this.x = 0;
        this.y = 0;
        this.newPiece();
    }

    newPiece() {
        this.piece = this.pieces[Math.floor(Math.random() * this.pieces.length)];
        this.x = 3;
        this.y = 0;
    }

    draw() {
        this.ctx.fillStyle = '#eee';
        this.ctx.fillRect(0, 0, 200, 400);
        for(var y = 0; y < 20; y++) {
            for(var x = 0; x < 10; x++) {
                if(this.board[y][x]) {
                    this.ctx.fillStyle = 'gray';
                    this.ctx.fillRect(x*20, y*20, 19, 19);
                }
            }
        }
        this.ctx.fillStyle = 'black';
        for(var y = 0; y < this.piece.length; y++) {
            for(var x = 0; x < this.piece[y].length; x++) {
                if(this.piece[y][x]) {
                    this.ctx.fillRect((this.x+x)*20, (this.y+y)*20, 19, 19);
                }
            }
        }
    }
}

var game = new Tetris();
game.draw();
