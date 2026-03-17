let bird;
let pipes;
let score;
let gameState; // 'start', 'playing', 'gameover'

function setup() {
  createCanvas(400, 600);
  resetGame();
}

function resetGame() {
  bird = {
    x: 80,
    y: height / 2,
    velocity: 0,
    gravity: 0.5,
    jump: -8,
    radius: 15
  };
  pipes = [];
  score = 0;
  gameState = 'start';
}

function draw() {
  // Background
  background(70, 130, 180);
  
  // Draw clouds
  drawClouds();
  
  if (gameState === 'start') {
    drawStartScreen();
  } else if (gameState === 'playing') {
    updateGame();
    drawGame();
  } else if (gameState === 'gameover') {
    drawGame();
    drawGameOverScreen();
  }
}

function drawClouds() {
  fill(255, 255, 255, 200);
  noStroke();
  ellipse(100, 100, 60, 40);
  ellipse(140, 110, 70, 50);
  ellipse(80, 110, 50, 35);
  
  ellipse(280, 150, 60, 40);
  ellipse(320, 160, 70, 50);
  ellipse(260, 160, 50, 35);
}

function drawStartScreen() {
  // Draw ground
  fill(139, 90, 43);
  rect(0, height - 50, width, 50);
  
  // Draw grass
  fill(34, 139, 34);
  rect(0, height - 60, width, 15);
  
  // Title
  fill(255, 255, 255);
  textSize(48);
  textAlign(CENTER, CENTER);
  text('Clappy Bird', width / 2, height / 2 - 50);
  
  // Instructions
  textSize(20);
  text('Click or Press Space', width / 2, height / 2 + 20);
  text('to Start', width / 2, height / 2 + 50);
  
  // Draw bird preview
  drawBird(bird.x, height / 2 - 100);
}

function drawGameOverScreen() {
  // Semi-transparent overlay
  fill(0, 0, 0, 150);
  rect(0, 0, width, height);
  
  // Game Over text
  fill(255, 255, 255);
  textSize(48);
  textAlign(CENTER, CENTER);
  text('Game Over', width / 2, height / 2 - 50);
  
  // Score
  textSize(28);
  text('Score: ' + score, width / 2, height / 2);
  
  // Restart instruction
  textSize(20);
  text('Click or Press Space', width / 2, height / 2 + 60);
  text('to Restart', width / 2, height / 2 + 90);
}

function updateGame() {
  // Update bird
  bird.velocity += bird.gravity;
  bird.y += bird.velocity;
  
  // Check floor collision
  if (bird.y + bird.radius > height - 50) {
    bird.y = height - 50 - bird.radius;
    gameState = 'gameover';
  }
  
  // Check ceiling collision
  if (bird.y - bird.radius < 0) {
    bird.y = bird.radius;
    bird.velocity = 0;
  }
  
  // Generate pipes
  if (frameCount % 90 === 0) {
    let gapHeight = random(120, 200);
    let gapY = random(100, height - 150);
    pipes.push({
      x: width,
      gapY: gapY,
      gapHeight: gapHeight,
      width: 60,
      passed: false
    });
  }
  
  // Update pipes
  for (let i = pipes.length - 1; i >= 0; i--) {
    pipes[i].x -= 3;
    
    // Remove off-screen pipes
    if (pipes[i].x + pipes[i].width < 0) {
      pipes.splice(i, 1);
      continue;
    }
    
    // Check collision
    if (checkPipeCollision(pipes[i])) {
      gameState = 'gameover';
    }
    
    // Check score
    if (!pipes[i].passed && pipes[i].x + pipes[i].width < bird.x) {
      pipes[i].passed = true;
      score++;
    }
  }
}

function checkPipeCollision(pipe) {
  // Check if bird is within pipe's x range
  if (bird.x + bird.radius > pipe.x && bird.x - bird.radius < pipe.x + pipe.width) {
    // Check top pipe collision
    if (bird.y - bird.radius < pipe.gapY - pipe.gapHeight / 2) {
      return true;
    }
    // Check bottom pipe collision
    if (bird.y + bird.radius > pipe.gapY + pipe.gapHeight / 2) {
      return true;
    }
  }
  return false;
}

function drawGame() {
  // Draw pipes
  for (let pipe of pipes) {
    drawPipe(pipe);
  }
  
  // Draw ground
  fill(139, 90, 43);
  rect(0, height - 50, width, 50);
  
  // Draw grass
  fill(34, 139, 34);
  rect(0, height - 60, width, 15);
  
  // Draw bird
  drawBird(bird.x, bird.y);
  
  // Draw score
  fill(255, 255, 255);
  stroke(0, 0, 0);
  textSize(36);
  textAlign(LEFT, TOP);
  text('Score: ' + score, 20, 20);
  noStroke();
}

function drawPipe(pipe) {
  fill(100, 200, 100);
  stroke(50, 150, 50);
  strokeWeight(3);
  
  // Top pipe
  let topHeight = pipe.gapY - pipe.gapHeight / 2;
  rect(pipe.x, 0, pipe.width, topHeight);
  
  // Bottom pipe
  let bottomY = pipe.gapY + pipe.gapHeight / 2;
  let bottomHeight = height - bottomY - 50;
  rect(pipe.x, bottomY, pipe.width, bottomHeight);
  
  // Pipe caps
  fill(80, 180, 80);
  rect(pipe.x - 5, topHeight - 30, pipe.width + 10, 30);
  rect(pipe.x - 5, bottomY, pipe.width + 10, 30);
  
  noStroke();
}

function drawBird(x, y) {
  push();
  translate(x, y);
  
  // Body
  fill(255, 200, 0);
  stroke(200, 150, 0);
  strokeWeight(2);
  ellipse(0, 0, bird.radius * 2);
  
  // Eye
  fill(255, 255, 255);
  noStroke();
  ellipse(5, -5, 12, 12);
  fill(0, 0, 0);
  ellipse(7, -5, 6, 6);
  
  // Beak
  fill(255, 100, 0);
  triangle(10, 0, 25, 5, 10, 10);
  
  // Wing
  fill(255, 180, 0);
  stroke(200, 150, 0);
  ellipse(-5, 5, 15, 10);
  
  pop();
}

function jump() {
  if (gameState === 'start') {
    gameState = 'playing';
    bird.velocity = bird.jump;
  } else if (gameState === 'playing') {
    bird.velocity = bird.jump;
  } else if (gameState === 'gameover') {
    resetGame();
  }
}

function mousePressed() {
  jump();
}

function keyPressed() {
  if (key === ' ') {
    jump();
  }
}
