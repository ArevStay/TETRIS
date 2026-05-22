// Game Class
class Game {
    constructor() {
        this.score = 0
        this.lines = 0
        this.level = 1
        this.playField = this.createPlayfield()
        this.activePiece = this.createPiece()
        this.nextPiece = this.createPiece()
        this.gameOver = false
    }

    getState() {
        let playField = this.createPlayfield()
        for (let y = 0; y < this.playField.length; y++) {
            for (let x = 0; x < this.playField[y].length; x++) {
                playField[y][x] = this.playField[y][x]
            }
        }

        if (this.activePiece && !this.gameOver) {
            for (let y = 0; y < this.activePiece.block.length; y++) {
                for (let x = 0; x < this.activePiece.block[y].length; x++) {
                    if (this.activePiece.block[y][x] && 
                        this.activePiece.y + y >= 0 && 
                        this.activePiece.y + y < playField.length &&
                        this.activePiece.x + x >= 0 && 
                        this.activePiece.x + x < playField[0].length) {
                        playField[this.activePiece.y + y][this.activePiece.x + x] = this.activePiece.block[y][x]
                    }
                }
            }
        }

        return { playField }
    }

    createPlayfield() {
        let playField = []
        for (let y = 0; y < 20; y++) {
            playField[y] = []
            for (let x = 0; x < 10; x++) {
                playField[y][x] = 0
            }
        }
        return playField
    }

    movePieceLeft() {
        if (this.gameOver) return
        this.activePiece.x -= 1
        if (this.hasCollision()) {
            this.activePiece.x += 1
        }
    }

    movePieceRight() {
        if (this.gameOver) return
        this.activePiece.x += 1
        if (this.hasCollision()) {
            this.activePiece.x -= 1
        }
    }

    movePieceDown() {
        if (this.gameOver) return
        this.activePiece.y += 1
        
        if (this.hasCollision()) {
            this.activePiece.y -= 1
            this.lockPiece()
            this.clearLines()
            this.updatePiece()
        }
    }

    hardDrop() {
        if (this.gameOver) return
        while (!this.hasCollision()) {
            this.activePiece.y += 1
            this.score += 2
        }
        this.activePiece.y -= 1
        this.lockPiece()
        this.clearLines()
        this.updatePiece()
    }

    rotatePiece() {
        if (this.gameOver) return
        let block = this.activePiece.block
        const length = block.length

        let temp = []
        for (let i = 0; i < length; i++) {
            temp[i] = new Array(length).fill(0)
        }

        for (let y = 0; y < length; y++) {
            for (let x = 0; x < length; x++) {
                temp[x][length - 1 - y] = block[y][x]
            }
        }

        let originalBlock = this.activePiece.block
        this.activePiece.block = temp

        if (this.hasCollision()) {
            this.activePiece.block = originalBlock
        }
    }

    hasCollision() {
        const playField = this.playField
        const { y: pieceY, x: pieceX, block } = this.activePiece

        for (let y = 0; y < block.length; y++) {
            for (let x = 0; x < block[y].length; x++) {
                if (block[y][x] &&
                    (pieceY + y < 0 ||
                     pieceY + y >= playField.length ||
                     pieceX + x < 0 ||
                     pieceX + x >= playField[0].length ||
                     playField[pieceY + y][pieceX + x])) {
                    return true
                }
            }
        }
        return false
    }

    lockPiece() {
        const playField = this.playField
        const { y: pieceY, x: pieceX, block } = this.activePiece

        for (let y = 0; y < block.length; y++) {
            for (let x = 0; x < block[y].length; x++) {
                if (block[y][x]) {
                    if (pieceY + y < 0) {
                        this.gameOver = true
                        return
                    }
                    playField[pieceY + y][pieceX + x] = block[y][x]
                }
            }
        }
    }

    clearLines() {
        let linesCleared = 0
        
        for (let y = this.playField.length - 1; y >= 0; y--) {
            let isLineFull = true
            for (let x = 0; x < this.playField[y].length; x++) {
                if (!this.playField[y][x]) {
                    isLineFull = false
                    break
                }
            }
            
            if (isLineFull) {
                this.playField.splice(y, 1)
                this.playField.unshift(new Array(10).fill(0))
                linesCleared++
                y++
            }
        }
        
        if (linesCleared > 0) {
            this.lines += linesCleared
            const lineScores = [0, 100, 300, 500, 800]
            this.score += lineScores[linesCleared] * this.level
            this.level = Math.floor(this.lines / 10) + 1
        }
    }

    updatePiece() {
        this.activePiece = this.nextPiece
        this.nextPiece = this.createPiece()
        
        if (this.hasCollision()) {
            this.gameOver = true
        }
    }

    createPiece() {
        const index = Math.floor(Math.random() * 7)
        const type = "IJLOSTZ"[index]
        const piece = {}

        switch (type) {
            case "I":
                piece.block = [
                    [0, 0, 0, 0],
                    [1, 1, 1, 1],
                    [0, 0, 0, 0],
                    [0, 0, 0, 0]
                ]
                break
            case "J":
                piece.block = [
                    [2, 0, 0],
                    [2, 2, 2],
                    [0, 0, 0]
                ]
                break
            case "L":
                piece.block = [
                    [0, 0, 3],
                    [3, 3, 3],
                    [0, 0, 0]
                ]
                break
            case "O":
                piece.block = [
                    [4, 4],
                    [4, 4]
                ]
                break
            case "S":
                piece.block = [
                    [0, 5, 5],
                    [5, 5, 0],
                    [0, 0, 0]
                ]
                break
            case "T":
                piece.block = [
                    [0, 6, 0],
                    [6, 6, 6],
                    [0, 0, 0]
                ]
                break
            case "Z":
                piece.block = [
                    [7, 7, 0],
                    [0, 7, 7],
                    [0, 0, 0]
                ]
                break
        }

        piece.x = Math.floor((this.playField[0].length - piece.block[0].length) / 2)
        piece.y = 0
        return piece
    }

    getDropInterval() {
        return Math.max(50, 1000 - (this.level - 1) * 100)
    }

    isGameOver() {
        return this.gameOver
    }
}