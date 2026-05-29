// Game initialization
const root = document.querySelector("#root")
const scoreElement = document.getElementById("score")
const linesElement = document.getElementById("lines")
const levelElement = document.getElementById("level")
const gameOverElement = document.getElementById("gameOver")
const finalScoreElement = document.getElementById("finalScore")
const restartBtn = document.getElementById("restartBtn")

let game = new Game()
let view = new View(root, 320, 640, 20, 10)
let gameRunning = true
let lastTime = 0
let dropTime = 0

function gameLoop(time = 0) {
    const deltaTime = time - lastTime
    lastTime = time
    
    if (gameRunning) {
        dropTime += deltaTime
        
        if (dropTime > game.getDropInterval()) {
            game.movePieceDown()
            dropTime = 0
        }
        
        updateUI()
        view.render(game.getState())
        
        if (game.isGameOver()) {
            gameRunning = false
            showGameOver()
        }
    }
    
    requestAnimationFrame(gameLoop)
}

function updateUI() {
    scoreElement.textContent = game.score
    linesElement.textContent = game.lines
    levelElement.textContent = game.level
}

function showGameOver() {
    finalScoreElement.textContent = game.score
    gameOverElement.style.display = "block"
}

function restartGame() {
    game = new Game()
    view = new View(root, 320, 640, 20, 10)
    gameRunning = true
    dropTime = 0
    gameOverElement.style.display = "none"
    updateUI()
}

// Keyboard controls (ПК)
document.addEventListener("keydown", event => {
    if (!gameRunning) return
    
    switch (event.keyCode) {
        case 37: // Left arrow
            game.movePieceLeft()
            break
        case 39: // Right arrow
            game.movePieceRight()
            break
        case 38: // Up arrow
            game.rotatePiece()
            break
        case 40: // Down arrow
            game.movePieceDown()
            dropTime = 0
            break
        case 32: // Space - hard drop
            game.hardDrop()
            dropTime = 0
            break
    }
})

// --- МОБИЛЬНОЕ СЕНСОРНОЕ УПРАВЛЕНИЕ ---
function addTouchControl(buttonId, action) {
    const btn = document.getElementById(buttonId);
    if (!btn) return;

    btn.addEventListener("touchstart", event => {
        event.preventDefault(); // Останавливает скролл страницы и зум
        if (!gameRunning) return;
        
        action();
        updateUI();
        view.render(game.getState()); // Мгновенно обновляем экран после нажатия
    }, { passive: false });
}

// Привязываем методы Тетриса к экранным кнопкам
addTouchControl("btn-left", () => game.movePieceLeft());
addTouchControl("btn-right", () => game.movePieceRight());
addTouchControl("btn-rotate", () => game.rotatePiece());
addTouchControl("btn-down", () => {
    game.movePieceDown();
    dropTime = 0;
});
addTouchControl("btn-drop", () => {
    game.hardDrop();
    dropTime = 0;
});


// Restart button
restartBtn.addEventListener("click", restartGame)

// Добавление текстовой справки для ПК версии
const controlsInfo = document.createElement("div")
controlsInfo.className = "controls-info"
controlsInfo.innerHTML = `
    <p>Управление:</p>
    <p>← → Движение | ↑ Поворот | ↓ Быстрее | Пробел Падение</p>
`
root.appendChild(controlsInfo)

// Start the game
updateUI()
gameLoop()

console.log("Игра Тетрис запущена! Мобильное и клавиатурное управление готово.");