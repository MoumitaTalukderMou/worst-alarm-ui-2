const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");
canvas.width = 300;
canvas.height = 300;

const status = document.getElementById("status");

// Maze config
const rows = 6;
const cols = 6;
let maze = [];
const ballRadius = 15;

// Balls
let hourBall = {x: 0, y: 0, value: 12};
let minuteBall = {x: 0, y: 0, value: 45};
let dragging = null;

// ---------- Helpers ----------
function cellSize() { return canvas.width / cols; }

function distance(touch, ball){
    const rect = canvas.getBoundingClientRect();
    let dx = touch.clientX - rect.left - ball.x;
    let dy = touch.clientY - rect.top - ball.y;
    return Math.sqrt(dx*dx + dy*dy);
}

function drawBall(ball, color){
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ballRadius, 0, Math.PI*2);
    if(color==="hotpink") ctx.fillStyle = "#ff69b4";
    else if(color==="cyan") ctx.fillStyle = "#00ffff";
    ctx.fill();
    ctx.font = "16px Comic Sans MS";
    ctx.fillStyle = "white";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(ball.value, ball.x, ball.y);
}

function drawMaze(){
    ctx.clearRect(0,0,canvas.width,canvas.height);

    // Draw walls
    for(let r=0;r<rows;r++){
        for(let c=0;c<cols;c++){
            if(maze[r][c]===1){
                ctx.fillStyle = "#888"; // soft gray
                ctx.fillRect(c*cellSize(), r*cellSize(), cellSize(), cellSize());
            }
        }
    }

    drawBall(hourBall,"hotpink");
    drawBall(minuteBall,"cyan");
}

// ---------- Initialize Maze ----------
function initMaze() {
    maze = [];
    for(let r=0;r<rows;r++){
        let row=[];
        for(let c=0;c<cols;c++){
            if(Math.random()>0.7 && !(r===0 && c===0)) row.push(1);
            else row.push(0);
        }
        maze.push(row);
    }

    // Ensure start positions are free
    maze[0][0]=0;
    maze[rows-1][cols-1]=0;

    // Ball positions
    hourBall.x = 0.5*cellSize();
    hourBall.y = 0.5*cellSize();
    minuteBall.x = 0.5*cellSize();
    minuteBall.y = 0.5*cellSize();
}

// ---------- Dragging ----------
canvas.addEventListener("touchstart", e=>{
    const touch = e.touches[0];
    if(distance(touch, hourBall)<ballRadius) dragging = hourBall;
    else if(distance(touch, minuteBall)<ballRadius) dragging = minuteBall;
});

canvas.addEventListener("touchmove", e=>{
    if(!dragging) return;
    e.preventDefault();
    const touch = e.touches[0];
    dragging.x = touch.clientX - canvas.getBoundingClientRect().left;
    dragging.y = touch.clientY - canvas.getBoundingClientRect().top;

    // Check collision with walls
    let c = Math.floor(dragging.x/cellSize());
    let r = Math.floor(dragging.y/cellSize());
    if(maze[r] && maze[r][c]===1){
        dragging.x -= 5;
        dragging.y -= 5;
    }

    drawMaze();
});

canvas.addEventListener("touchend", e=>{
    dragging = null;
});

// ---------- Maze Random Shift ----------
setInterval(()=>{
    for(let r=0;r<rows;r++){
        for(let c=0;c<cols;c++){
            if(Math.random()>0.98) maze[r][c] = maze[r][c]?0:1;
        }
    }
    drawMaze();
}, 1500);

// ---------- Long Press Set ----------
let holdStart = 0;
const setBtn = document.getElementById("setAlarm");

setBtn.addEventListener("touchstart", ()=> holdStart = Date.now());
setBtn.addEventListener("touchend", ()=>{
    let duration = Date.now()-holdStart;
    if(duration>2000 && duration<7000){
        status.innerText = "Alarm set… maybe!";
    } else {
        status.innerText = "Failed! Maze shifts too much!";
    }
});

// ---------- Initialize ----------
initMaze();
drawMaze();