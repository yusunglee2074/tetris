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
        this.gameover = false;
        this.newPiece();
        this.setupInput();
        this.start();
    }

    newPiece() {
        this.piece = this.pieces[Math.floor(Math.random() * this.pieces.length)];
        this.x = 3;
        this.y = 0;
        if(this.collision(this.x, this.y, this.piece)) {
            this.gameover = true;
            alert('게임오버');
        }
    }

    collision(px, py, piece) {
        for(var y = 0; y < piece.length; y++) {
            for(var x = 0; x < piece[y].length; x++) {
                if(piece[y][x]) {
                    var nx = px + x;
                    var ny = py + y;
                    if(nx < 0 || nx >= 10 || ny >= 20) return true;
                    if(ny >= 0 && this.board[ny][nx]) return true;
                }
            }
        }
        return false;
    }

    merge() {
        for(var y = 0; y < this.piece.length; y++) {
            for(var x = 0; x < this.piece[y].length; x++) {
                if(this.piece[y][x]) {
                    this.board[this.y+y][this.x+x] = 1;
                }
            }
        }
    }

    rotate(piece) {
        var newPiece = [];
        for(var x = 0; x < piece[0].length; x++) {
            newPiece[x] = [];
            for(var y = piece.length - 1; y >= 0; y--) {
                newPiece[x][piece.length - 1 - y] = piece[y][x];
            }
        }
        return newPiece;
    }

    clearLines() {
        for(var y = 19; y >= 0; y--) {
            var full = true;
            for(var x = 0; x < 10; x++) {
                if(!this.board[y][x]) { full = false; break; }
            }
            if(full) {
                this.board.splice(y, 1);
                this.board.unshift([0,0,0,0,0,0,0,0,0,0]);
                y++;
            }
        }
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

    setupInput() {
        var self = this;
        document.addEventListener('keydown', function(e) {
            if(self.gameover) return;
            if(e.keyCode == 37 && !self.collision(self.x-1, self.y, self.piece)) self.x--;
            if(e.keyCode == 39 && !self.collision(self.x+1, self.y, self.piece)) self.x++;
            if(e.keyCode == 40 && !self.collision(self.x, self.y+1, self.piece)) self.y++;
            if(e.keyCode == 38) {
                var rotated = self.rotate(self.piece);
                if(!self.collision(self.x, self.y, rotated)) self.piece = rotated;
            }
            self.draw();
        });
    }

    update() {
        if(this.gameover) return;
        if(!this.collision(this.x, this.y+1, this.piece)) {
            this.y++;
        } else {
            this.merge();
            this.clearLines();
            this.newPiece();
        }
        this.draw();
    }

    start() {
        var self = this;
        setInterval(function() { self.update(); }, 500);
    }
}

var game = new Tetris();
