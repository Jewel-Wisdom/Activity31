canvas = document.getElementById("myCanvas")
ctx = canvas.getContext("2d")
var rows = 10;
var col = 10;
var size = 40;
let brush = { row: 0, col: 0 }
let enemy = {rows:6, col:5, dir: 1}

painted= new Set()


let grid = [
    [0, 1,1,-1,1,0,0,0,1,1],
    [-1,1,0,0,0,1,0,0,1,-1],
    [0,1,1,-1,1,1,-1,1,1,1],
    [0,0,0,0,0,0,0,0,0,0],
    [-1,-1,-1,-1,0,1,0,1,0,-1],
    [0, 1, 1, -1, 1, 0, 0, 0, 1, 1],
    [-1, 1, 0, 0, 0, 1, 0, 0, 1, -1],
    [0, 1, 1, -1, 1, 1, -1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    [-1, -1, -1, -1, 0, 1, 0, 1, 0, -1],   
]

function drawgrid() {
    for (let r = 0; r <  rows; r++) {
        for (let c = 0; c < col; c++) {
           x = c * size
           y = r * size
           if (grid [r][c]==-1) {
             ctx.fillStyle ="gray"
           }
           else if (grid [r][c] == 1) {
              ctx.fillStyle = "green"
           }
           else {
            ctx.fillStyle = "white"
           }
           ctx.fillRect(x,y,size,size)
           ctx.strokeRect(x,y, size, size)
        }
    }
}

drawgrid()

function player() {
    let brush = {row:0, col:0}
    ctx.fillStyle = "pink"
    ctx.fillRect(brush.col*size+10, brush.row*size+10, 25, 25)
}

function  drawEnemy() {
    ctx.fillStyle = "red"
    ctx.fillRect(enemy.col*size + 10, enemy.row*size + 10, 20, 20)
}

function moveEnemy() {
    enemy.col += enemy.dir;
    if (enemy.col >= col -1 || enemy.col <= 0) {
        enemy.dir *= -1;  
    }

    
}

function CheckEnemyCollision() {
   if (player.row === enemy.row && player.col === enemy.col) {
    alert("Hit by a moving block");
    resetGame();
   }
    
}
player()

function moveplayer(newrow, newcol) {
    if (newrow < 0 || newrow > rows || newcol < 0 || newcol > col) {
        return
    }
    if ( grid[newrow][newcol] === -1){
        alert("block the tile")
        resetGame();
        return;
    }

    player.row = newrow;
    player.col = newcol;

    if (grid[newrow][newcol] === 1) {
        painted.add [newrow + "," + newcol]
    }
    draw()


}
 document.addEventListener("keydown", function(e){
    if (e.keyCode === 87)moveplayer (player.row -1, player.col)
    if (e.keyCode === 83)moveplayer (player.row +1, player.col)
    if (e.keyCode === 65)moveplayer (player.row, player.col -1)
    if (e.KeyCode === 68)moveplayer (player.row, player.col +1)
  })
    

function resetGame() {
    player= {row:0, col:0}
    enemy = {row:6, col:5, dir:1}
    painted.clear();
    draw();
}
 


