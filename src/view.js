// View Class
class View {
    static color = {
        "1": "#00f5ff", // Cyan - I piece
        "2": "#0000ff", // Blue - J piece  
        "3": "#ffa500", // Orange - L piece
        "4": "#ffff00", // Yellow - O piece
        "5": "#00ff00", // Green - S piece
        "6": "#800080", // Purple - T piece
        "7": "#ff0000"  // Red - Z piece
    }

    constructor(element, width, height, rows, columns) {
        this.element = element  
        this.width = width 
        this.height = height

        const existingCanvas = this.element.querySelector('canvas')
        if (existingCanvas) {
            existingCanvas.remove()
        }

        this.canvas = document.createElement('canvas')
        this.canvas.width = this.width
        this.canvas.height = this.height
        this.context = this.canvas.getContext('2d')

        this.blockWidth = this.width / columns
        this.blockHeight = this.height / rows

        this.element.appendChild(this.canvas)
    }

    render({ playField }) {
        this.clearScreen()
        this.renderPlayfield(playField)
    }

    clearScreen() {
        this.context.clearRect(0, 0, this.width, this.height)
    }

    renderBlock(x, y, width, height, color) {
        this.context.fillStyle = color
        this.context.fillRect(x, y, width, height)
        
        this.context.strokeStyle = "#000"
        this.context.lineWidth = 1
        this.context.strokeRect(x, y, width, height)
    }

    renderPlayfield(playField) {
    
        this.context.strokeStyle = "#000"
        this.context.lineWidth = 1
        
    
        for (let x = 0; x <= 10; x++) {
            this.context.beginPath()
            this.context.moveTo(x * this.blockWidth, 0)
            this.context.lineTo(x * this.blockWidth, this.height)
            this.context.stroke()
        }
   
        for (let y = 0; y <= 20; y++) {
            this.context.beginPath()
            this.context.moveTo(0, y * this.blockHeight)
            this.context.lineTo(this.width, y * this.blockHeight)
            this.context.stroke()
        }
        

        for (let y = 0; y < playField.length; y++) {
            let line = playField[y]
            for (let x = 0; x < line.length; x++) {
                let block = line[x]
                if (block) {
                    this.renderBlock(
                        x * this.blockWidth, 
                        y * this.blockHeight, 
                        this.blockWidth, 
                        this.blockHeight,
                        View.color[block]
                    )
                }
            }
        }
    }
}