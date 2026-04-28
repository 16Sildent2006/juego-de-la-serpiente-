const palyBoard = document.querySelector(".play-board");
const scoreElements = document.querySelector(".score")
const highScoreElements = document.querySelector(".high-score")

let directionChanged = false;
let gameOver = false;
let foodX, foodY;
let snakeX = 5, snakeY = 10;
let velx = 0, vely = 0;
let snakebody = [];
let setIntervalId;
let score = 0;
let xDown = null;
let yDown = null;

let highScore = localStorage.getItem(".high-score") || 0;
highScoreElements.innerHTML = `high-score ${highScore}`;
//let scoreElements = localStorage.getItem("")

const generateFood = () => {
    foodX = Math.floor(Math.random() * 30) + 1;
    foodY = Math.floor(Math.random() * 30) + 1;
}

const handleGameOver = () => {
    clearInterval(setIntervalId);
    alert("Game Over! Press OK to replay...");
    location.reload();
}

const changeDirection = (e) => {
    //console.log(e.key);

    if (e.key === "ArrowUp" && vely != 1) {
        velx = 0; 
        vely = -1;
        directionChanged = true;
    }else if (e.key === "ArrowDown" && vely != -1) {
        velx = 0; 
        vely = 1;
        directionChanged = true;
    
    }else if (e.key === "ArrowLeft" && velx != 1) {
        velx = -1; vely = 0;
        directionChanged = true;
    }else if (e.key === "ArrowRight" && velx != -1) {
        velx = 1; vely = 0;
        directionChanged = true;

    }
}

const initGame = () => {
    if (gameOver) return handleGameOver();
    let htmlMarkup = `<div class="food" style="grid-area: ${foodY} / ${foodX}"></div>`;

    if (snakeX === foodX && snakeY === foodY) {
        generateFood();
        snakebody.push([foodX, foodY]);
        console.log(snakebody);
        score++;
        
        highScore = score >= highScore ? score : highScore;
        localStorage.setItem(".high-score", highScore)
        scoreElements.innerHTML = `Score ${score}`

        highScoreElements.innerHTML = `high-score ${highScore}`;
    }

    snakeX += velx;
    snakeY += vely;

    if (snakeX <= 0 || snakeX > 30 || snakeY <= 0 || snakeY > 30) {
        gameOver = true;
    }

    for (let i = snakebody.length - 1; i > 0; i--) {
        snakebody[i] = snakebody[i - 1];
    }

    snakebody[0] = [snakeX, snakeY];

    for (let i = 0; i < snakebody.length; i++) {
        htmlMarkup += `<div class="head" style="grid-area: ${snakebody[i][1]} / ${snakebody[i][0]}"></div>`;
    }
    
    if (snakebody.length > 1) {
        for (let i = 1; i < snakebody.length; i++) {
            if (snakeX === snakebody[i][0] && snakeY === snakebody[i][1]) {
                gameOver = true;
            }
        }
    }

    directionChanged = false;
    htmlMarkup += `<div class="head" style="grid-area: ${snakeY} / ${snakeX}"></div>`;
    palyBoard.innerHTML = htmlMarkup;
}

generateFood();
initGame();
setIntervalId = setInterval(initGame, 125);
document.addEventListener("keydown", changeDirection);

// Captura el inicio del toque
document.addEventListener('touchstart', (e) => {
    xDown = e.touches[0].clientX;
    yDown = e.touches[0].clientY;
}, { passive: false });

// Calcula la dirección del deslizamiento
document.addEventListener('touchmove', (e) => {
    if (!xDown || !yDown) return;

    // Evita que la página haga scroll mientras juegas
    e.preventDefault();

    let xUp = e.touches[0].clientX;
    let yUp = e.touches[0].clientY;

    let xDiff = xDown - xUp;
    let yDiff = yDown - yUp;

    // Determinamos si el gesto fue más horizontal o vertical
    if (Math.abs(xDiff) > Math.abs(yDiff)) {
        /* Movimiento Horizontal */
        if (xDiff > 0 && velx !== 1) { // Swipe Izquierda
            velx = -1;
            vely = 0;
            directionChanged = true;
        } else if (xDiff < 0 && velx !== -1) { // Swipe Derecha
            velx = 1;
            vely = 0;
            directionChanged = true;
        }
    } else {
        /* Movimiento Vertical */
        if (yDiff > 0 && vely !== 1) { // Swipe Arriba
            velx = 0;
            vely = -1;
            directionChanged = true;
        } else if (yDiff < 0 && vely !== -1) { // Swipe Abajo
            velx = 0;
            vely = 1;
            directionChanged = true;
        }
    }

    /* Resetear valores para el siguiente gesto */
    xDown = null;
    yDown = null;
}, { passive: false });