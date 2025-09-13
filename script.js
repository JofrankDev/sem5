const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
let audio = new Audio("pop.mp3"); // tu archivo de audio
//Jugador 
const player = {
x:50,
y:100,
w:10,
h:30,
color:'yellow',
speed: 5
};
  // Objeto para rastrear teclas presionadas
let keys = {}
document.addEventListener('keydown', (e) => keys[e.key] = true);
document.addEventListener('keyup', (e) => keys[e.key] = false);


function playEffect() {
    let effect = audio; // tu archivo de audio
    effect.play();
  }
 // Definición de los niveles con obstáculos y monedas 
 const levels = [
    {
        obstacles: [
            { x: 100, y: 150, w: 400, h: 20 },
            { x: 300, y: 250, w: 20, h: 100 }
        ],
        coins: [
            { x: 500, y: 50, collected: false },
            { x: 50, y: 300, collected: false }
        ]
    },
    {
        obstacles: [
            { x: 200, y: 100, w: 200, h: 20 },
            { x: 200, y: 200, w: 20, h: 100 },
            { x: 400, y: 200, w: 20, h: 100 }
        ],
        coins: [
            { x: 50, y: 50, collected: false },
            { x: 550, y: 350, collected: false },
            { x: 300, y: 180, collected: false }
        ]
    },
    {
        obstacles: [
            { x: 300, y: 250, w: 200, h: 15 },
            { x: 110, y: 320, w: 20, h: 200 }
        ],
        coins: [
            { x: 200, y: 70, collected: false },
            { x: 20, y: 250, collected: false }
        ]
    }
];

// Índice del nivel actual
let currentLevel = 0;

// Función para detectar colisiones entre dos rectángulos
function rectsCollide(a, b) {
    return (
        a.x < b.x + b.w &&
        a.x + a.w > b.x &&
        a.y < b.y + b.h &&
        a.y + a.h > b.y
    );
}

// Function que actualiza la lógica del juego
function update() {
    const level = levels[currentLevel];

    // Movimiento del jugador según las teclas presionadas
    if (keys['ArrowUp']) player.y -= player.speed;
    if (keys['ArrowDown']) player.y += player.speed;
    if (keys['ArrowLeft']) player.x -= player.speed;
    if (keys['ArrowRight']) player.x += player.speed;

    // Comprobación de colisión con obstáculos y retroceso del movimiento
    for (let obs of level.obstacles) {
        if (rectsCollide(player, obs)) {
            playEffect();
            if (keys['ArrowUp']) player.y += player.speed;
            if (keys['ArrowDown']) player.y -= player.speed;
            if (keys['ArrowLeft']) player.x += player.speed;
            if (keys['ArrowRight']) player.x -= player.speed;
        }
    
      // Limitar al jugador dentro del canvas
      if (player.x < 0) player.x = 0;
      if (player.y < 0) player.y = 0;
      if (player.x + player.w > canvas.width) player.x = canvas.width - player.w;
      if (player.y + player.h > canvas.height) player.y = canvas.height - player.h;

    }

    // Comprobación de colisión con monedas y recolección
    for (let coin of level.coins) {
        if (!coin.collected) {
            if (
                player.x < coin.x + 15 &&
                player.x + player.w > coin.x &&
                player.y < coin.y + 15 &&
                player.y + player.h > coin.y
            )   {
                coin.collected = true; // Marca la moneda como recogida
            }
        }
    }
     // Verifica si todas las monedas del nivel han sido recogidas
  const allCollected = level.coins.every(c => c.collected);
  if (allCollected) {
      if (currentLevel < levels.length - 1) {
          currentLevel++; // Avanza al siguiente nivel
          resetLevel(); // Reinicia la posición del jugador y monedas
      } else {
          // Fin del juego: muestra mensaje y reinicia
          alert("¡Has completado todos los niveles! Franco Vergara Seminario");
          keys = {};
          currentLevel = 0;
          resetLevel();
      }
  }

    
}


 


// Function para reiniciar la posición del jugador y el estado de las monedas
function resetLevel() {
  player.x = 50;
  player.y = 50;
  levels[currentLevel].coins.forEach(c => c.collected = false);
}
function drawRect(obj){
ctx.fillStyle = obj.color || 'green';
ctx.fillRect(obj.x, obj.y, obj.w, obj.h);
}
function draw(){
//limpiar el lienzo
ctx.clearRect(0,0, canvas.width, canvas.height);
//dibujar al jugador
drawRect(player);
const level = levels[currentLevel];
     // Dibuja los obstáculos
     for (let obs of level.obstacles) {
        drawRect({
            ...obs, color: 'red' });
    }

    // Dibuja las monedas no recogidas
    for (let coin of level.coins) {
        if (!coin.collected) {
            ctx.fillStyle = 'blue';
            ctx.beginPath();
            ctx.arc(coin.x + 7.5, coin.y + 7.5, 7.5, 0, Math.PI * 2);
            ctx.fill();
        }
    }
//muestra el no del nivel actual
ctx.fillStyle = 'green';
ctx.fillText(`Nivel: ${currentLevel + 1}`,10,20);
}



function gameLoop() {
update(); 
draw();
requestAnimationFrame(gameLoop);
}
resetLevel();
gameLoop();