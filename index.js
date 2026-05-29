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

// Управление с клавиатуры (ПК)
document.addEventListener("keydown", event => {
    if (!gameRunning) return
    
    switch (event.keyCode) {
        case 37: game.movePieceLeft(); break;
        case 39: game.movePieceRight(); break;
        case 38: game.rotatePiece(); break;
        case 40: game.movePieceDown(); dropTime = 0; break;
        case 32: game.hardDrop(); dropTime = 0; break;
    }
})

// --- НАДЕЖНОЕ МОБИЛЬНОЕ УПРАВЛЕНИЕ ---
function initMobileControls() {
    const controls = {
        "btn-left": () => game.movePieceLeft(),
        "btn-right": () => game.movePieceRight(),
        "btn-rotate": () => game.rotatePiece(),
        "btn-down": () => { game.movePieceDown(); dropTime = 0; },
        "btn-drop": () => { game.hardDrop(); dropTime = 0; }
    };

    Object.keys(controls).forEach(id => {
        const btn = document.getElementById(id);
        if (btn) {
            // Используем 'pointerdown' — он работает идеально и на iOS, и на Android, и при клике мышкой
            btn.addEventListener("pointerdown", event => {
                event.preventDefault();
                if (!gameRunning) return;
                
                controls[id]();
                updateUI();
                view.render(game.getState());
            }, { passive: false });
        }
    });
}

// Запускаем привязку кнопок только после полной загрузки HTML
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initMobileControls);
} else {
    initMobileControls();
}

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