// ==========================================
// IDENTIDAD / CUADRADOS SONOROS
// p5.js + p5.sound
// ==========================================

let squares = [];
let draggedSquare = null;
let playing = false;

let zone = { x: 650, y: 110, w: 300, h: 350 };
let playButton = { x: 735, y: 505, w: 130, h: 48 };

const SQUARE_SIZE = 65;

const squareData = [
  { color: [255, 190, 70], freq: 293.66, type: "triangle" },
  { color: [90, 180, 220], freq: 164.81, type: "triangle" },
  { color: [190, 110, 220], freq: 220, type: "sine" },
  { color: [110, 200, 140], freq: 261.63, type: "triangle" }
];

function setup() {
  const canvas = createCanvas(1000, 600);
  canvas.parent("sketch-container");
  textFont("Arial");

  for (let i = 0; i < squareData.length; i++) {
    const data = squareData[i];
    const osc = new p5.Oscillator(data.type);
    osc.freq(data.freq);
    osc.amp(0);
    osc.start();

    squares.push({
      x: 65 + i * 125,
      y: 230,
      size: SQUARE_SIZE,
      color: data.color,
      inside: false,
      osc: osc
    });
  }
}

function draw() {
  background(25, 25, 29);
  drawInterface();
  drawZone();
  drawSquares();
  drawButton();
}

function drawInterface() {
  noStroke();
  fill(240);
  textSize(19);
  textAlign(LEFT, CENTER);
  text("IDENTIDAD", 40, 45);

  fill(150);
  textSize(12);
  text("Arrastrá los cuadrados elegidos hacia el área roja para activar sus sonidos.", 40, 75);
  text("ÁREA DE COMPOSICIÓN", zone.x, 75);
}

function drawZone() {
  noStroke();
  fill(100, 30, 35);
  rect(zone.x, zone.y, zone.w, zone.h, 8);

  noFill();
  stroke(230, 65, 75);
  strokeWeight(2);
  rect(zone.x, zone.y, zone.w, zone.h, 8);

  noStroke();
  fill(190);
  textAlign(CENTER, CENTER);
  textSize(11);
  text("Los cuadrados colocados aquí", zone.x + zone.w / 2, zone.y + zone.h - 35);
  text("forman la composición sonora", zone.x + zone.w / 2, zone.y + zone.h - 18);
}

function drawSquares() {
  for (const sq of squares) {
    noStroke();
    fill(0, 60);
    rect(sq.x + 4, sq.y + 4, sq.size, sq.size, 6);

    drawPatternSquare(sq);

    if (sq.inside && playing) {
      noFill();
      stroke(255);
      strokeWeight(2);
      rect(sq.x - 4, sq.y - 4, sq.size + 8, sq.size + 8, 8);
    }
  }
}

function drawPatternSquare(sq) {
  const cells = 8;
  const cellSize = sq.size / cells;
  const color1 = color(sq.color);
  const color2 = lerpColor(color1, color(255), 0.85);

  noStroke();
  for (let row = 0; row < cells; row++) {
    for (let col = 0; col < cells; col++) {
      fill((row + col) % 2 === 0 ? color1 : color2);
      rect(
        sq.x + col * cellSize,
        sq.y + row * cellSize,
        cellSize + 0.5,
        cellSize + 0.5
      );
    }
  }
}

function drawButton() {
  noStroke();
  fill(playing ? color(220, 75, 75) : color(80, 190, 130));
  rect(playButton.x, playButton.y, playButton.w, playButton.h, 8);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(15);
  text(
    playing ? "STOP" : "▶ PLAY",
    playButton.x + playButton.w / 2,
    playButton.y + playButton.h / 2
  );

  const count = squares.filter(sq => sq.inside).length;
  fill(190);
  textSize(12);
  text(
    count + " / " + squares.length + " cuadrados seleccionados",
    playButton.x + playButton.w / 2,
    playButton.y + 70
  );
}

function mousePressed() {
  if (
    mouseX > playButton.x && mouseX < playButton.x + playButton.w &&
    mouseY > playButton.y && mouseY < playButton.y + playButton.h
  ) {
    togglePlayback();
    return;
  }

  for (let i = squares.length - 1; i >= 0; i--) {
    const sq = squares[i];
    if (
      mouseX >= sq.x && mouseX <= sq.x + sq.size &&
      mouseY >= sq.y && mouseY <= sq.y + sq.size
    ) {
      draggedSquare = sq;
      draggedSquare.offsetX = mouseX - sq.x;
      draggedSquare.offsetY = mouseY - sq.y;
      squares.splice(i, 1);
      squares.push(sq);
      return;
    }
  }
}

function mouseDragged() {
  if (!draggedSquare) return;

  draggedSquare.x = constrain(mouseX - draggedSquare.offsetX, 0, width - draggedSquare.size);
  draggedSquare.y = constrain(mouseY - draggedSquare.offsetY, 0, height - draggedSquare.size);

  const centerX = draggedSquare.x + draggedSquare.size / 2;
  const centerY = draggedSquare.y + draggedSquare.size / 2;
  const wasInside = draggedSquare.inside;

  draggedSquare.inside =
    centerX > zone.x && centerX < zone.x + zone.w &&
    centerY > zone.y && centerY < zone.y + zone.h;

  if (wasInside !== draggedSquare.inside) {
    syncSounds();
    arrangeZone(draggedSquare);
  }
}

function mouseReleased() {
  if (!draggedSquare) return;
  arrangeZone();
  syncSounds();
  draggedSquare = null;
}

function arrangeZone(skipSquare = null) {
  const selected = squares.filter(sq => sq.inside && sq !== skipSquare);
  selected.forEach((sq, index) => {
    const col = index % 3;
    const row = Math.floor(index / 3);
    sq.x = zone.x + 20 + col * 90;
    sq.y = zone.y + 65 + row * 95;
  });
}

function togglePlayback() {
  userStartAudio();
  playing = !playing;
  syncSounds();
}

function syncSounds() {
  for (const sq of squares) {
    sq.osc.amp(sq.inside && playing ? 0.035 : 0, 0.15);
  }
}
