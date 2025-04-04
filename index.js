document.addEventListener("DOMContentLoaded", () =>{

    const gameArena = document.getElementById("game-arena");
    let scoreBoard = document.getElementById("score-board");
    let score = 0;
    const arenaSize = 700;
    const cellSize = 20;
    score = 0;
    let gameStarted = false;
    let food = {x: 300, y: 200};
    let snake = [{x: 160, y: 200}, {x: 140, y: 200}, {x: 120, y: 200}];
    let dx = cellSize
    let dy = 0;
    let container = document.getElementById("container");
    let startButton = document.getElementById("start-button");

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

    function updateSnake(){
        
        const newHead = {x: snake[0].x + dx, y: snake[0].y + dy} ;
        snake.unshift(newHead);

        if(newHead.x == food.x && newHead.y == food.y){
            score += 5
        }
        else{
            snake.pop();
        }
        
    }

    function gameLoop(){

        setInterval(() => {

            updateSnake();
            drawScoreBoard()
            drawFoodAndSnake()

        }, 1000)
    }

    function runGame() {

        gameStarted = true;
        gameLoop()
    }


    function startGame (){
        
        startButton.addEventListener('click', () => {
            startButton.style.display = 'none';
            runGame()
        })

    }

        startGame();
    
});