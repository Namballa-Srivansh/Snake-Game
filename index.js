document.addEventListener("DOMContentLoaded", () =>{

    const gameArena = document.getElementById("game-arena");
    let scoreBoard = document.getElementById("score-board");
    let score = 0;
    const arenaSize = 600;
    const cellSize = 20;
    score = 0;
    let gameStarted = false;
    let food = {x: 300, y: 200};
    let snake = [{x: 160, y: 200}, {x: 140, y: 200}, {x: 120, y: 200}];
    let dx = cellSize
    let dy = 0;
    let startButton = document.getElementById("start-button");

    let gameSpeed = 200;

    function drawScoreBoard(){
        scoreBoard.textContent = `Score : ${score}`;
    }

    function drawDiv(x, y, className){

        const div = document.createElement('div');
        div.classList.add(className);
        div.style.top = `${y}px`;
        div.style.left = `${x}px`;
        return div;

    }

    function drawFoodAndSnake(){

        gameArena.innerHTML = '';

        snake.forEach((snakecell) => {
            const element = drawDiv(snakecell.x, snakecell.y, 'snake');
            gameArena.appendChild(element)
        })
        const foodElement = drawDiv(food.x, food.y, 'food');
        gameArena.appendChild(foodElement);

    }

    function moveFood(){
        let newX, newY;
        do{
            newX = Math.floor(Math.random() * ((arenaSize - cellSize) / cellSize)) * cellSize
            newY = Math.floor(Math.random() * ((arenaSize - cellSize) / cellSize)) * cellSize
        }
        while(snake.some(snakecell => snakecell.x === newX && snakecell.y === newY))

        food = {x : newX, y : newY};
    }

    function updateSnake(){
        
        const newHead = {x: snake[0].x + dx, y: snake[0].y + dy} ;
        snake.unshift(newHead);

        if(newHead.x == food.x && newHead.y == food.y){
            score += 5

            if(gameSpeed > 30){
                clearInterval(intervalID);
                gameSpeed -= 10;
                gameLoop()
            }
            
            moveFood()
        }
        else{
            snake.pop();
        }
        
    }

    function isGameOver() {
        for(let i = 1; i < snake.length; i++){
            if(snake[0].x == snake[i].x && snake[0].y == snake[i].y) return true;
        }

        const isHittingLeftWall = snake[0].x < 0;
        const isHittingTopWall = snake[0].y < 0;
        const isHittingRightWall = snake[0].x + cellSize >= arenaSize;
        const isHittingDownWall = snake[0].y + cellSize >= arenaSize;

        return isHittingLeftWall || isHittingTopWall || isHittingRightWall || isHittingDownWall;

    }

    function gameLoop(){

        intervalID = setInterval(() => {

            if(!gameStarted) return;

            if(isGameOver()) {
                gameStarted = false;
                alert(`Game over, Score = ${score}`);
                window.location.reload();
                return;
            }

            updateSnake();
            drawScoreBoard()
            drawFoodAndSnake()
            console.log(dx,dy)

        }, gameSpeed)
    }

    function changeDirection(e) {

        const LEFT_Key = 37;
        const RIGHT_Key = 39;
        const UP_Key = 38;
        const DOWN_Key = 40;
    
        const keyPressed = e.keyCode;
    
        const isGoingUp = dy === -cellSize;
        const isGoingDown = dy === cellSize;
        const isGoingLeft = dx === -cellSize;
        const isGoingRight = dx === cellSize;
    
        if (keyPressed === LEFT_Key && !isGoingRight) {
            dy = 0; dx = -cellSize;
        }
    
        if (keyPressed === RIGHT_Key && !isGoingLeft) {
            dy = 0; dx = cellSize;
        }
    
        if (keyPressed === UP_Key && !isGoingDown) {
            dy = -cellSize; dx = 0;
        }
    
        if (keyPressed === DOWN_Key && !isGoingUp) {
            dy = cellSize; dx = 0;
        }
    }
    

    function runGame() {

        if(!gameStarted) {
            
            gameStarted = true;
            gameLoop()
            document.addEventListener('keydown', changeDirection);
        }

    }


    function startGame (){
        
        startButton.addEventListener('click', () => {
            startButton.style.display = 'none';
            runGame()
        })

    }

        startGame();
    
});