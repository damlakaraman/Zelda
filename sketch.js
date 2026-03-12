let bgImg, hediyeImg, babaImg, bebekImg, babaBebekliImg, anneImg, anneBebekliImg;
let state = "GIRIS"; 
let babaX, anneX, hediyeY, bebekY, zoomFactor = 1.0;
let particles = [];
let positionsSet = false;
let gameMusic; 

function preload() {
  bgImg = loadImage('assets/background.png');
  hediyeImg = loadImage('assets/hedipe_paketi.png');
  babaImg = loadImage('assets/kubilay_abi.png');
  bebekImg = loadImage('assets/zelda_beybi.png');
  babaBebekliImg = loadImage('assets/bebekli_kubilay_abi.png');
  anneImg = loadImage('assets/ezgi_abla.png');
  anneBebekliImg = loadImage('assets/bebekli_ezgi_abla.png');
  
  soundFormats('mp3');
  gameMusic = loadSound('assets/theme.mp3');
}

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont("'Press Start 2P'"); 
  noSmooth(); 
  
  babaX = -300;
  anneX = width + 300; 
}

function draw() {
  if (!positionsSet && width > 0) {
    babaX = -300;
    anneX = width + 300;
    hediyeY = height * 0.75;
    bebekY = height * 1.5;
    positionsSet = true;
  }

  imageMode(CORNER);
  image(bgImg, 0, 0, width, height);
  imageMode(CENTER);

  if (state === "GIRIS") {
    if (babaX < width * 0.30) babaX += 8;
    if (anneX > width * 0.70) anneX -= 8;

    image(babaImg, babaX, height * 0.7, 220, 260);
    image(anneImg, anneX, height * 0.7, 220, 260);
    
    let bounce = sin(frameCount * 0.1) * 15;
    image(hediyeImg, width/2, hediyeY + bounce, 180, 180);
    
    drawPixelText("(MÜZİK İÇİN EKRANA TIKLA!)", width/2, height * 0.60, 14);
    drawPixelText("PAKETE TIKLA!", width/2, height * 0.95, 28);
  }

  if (state === "ANIMASYON" || state === "KUTLAMA") {
    drawStaticCharacters();
    
    if (state === "ANIMASYON") {
      if (bebekY > height * 0.58) bebekY -= 15;
      if (zoomFactor < 5.0) zoomFactor += 0.1;
      image(bebekImg, width/2, bebekY, 100 * zoomFactor, 120 * zoomFactor);
      
      if (bebekY <= height * 0.58 && zoomFactor >= 5.0) {
        state = "KUTLAMA";
        for(let i=0; i<150; i++) particles.push(new Particle());
      }
    }
    
    if (state === "KUTLAMA") {
      image(bebekImg, width/2, height * 0.62, 500, 600);
      for (let p of particles) { p.update(); p.show(); }
      drawBigTitle();
      drawPixelText("KUBILAY ABI'YE TIKLA!", width * 0.30, height * 0.92, 12);
      drawPixelText("EZGI ABLA'YA TIKLA!", width * 0.70, height * 0.92, 12);
    }
  }

  if (state === "BABA_MODU") {
    push();
    translate(width/2, height * 0.53);
    scale(-1, 1); 
    image(babaBebekliImg, 0, 0, 600, 700);
    pop();
    for (let p of particles) { p.update(); p.show(); }
    drawBigTitle();
    drawPixelText("GERI DONMEK ICIN TIKLA", width/2, height * 0.95, 15);
  }

  if (state === "ANNE_MODU") {
    push();
    translate(width/2, height * 0.53);
    image(anneBebekliImg, 0, 0, 600, 700);
    pop();
    for (let p of particles) { p.update(); p.show(); }
    drawBigTitle();
    drawPixelText("GERI DONMEK ICIN TIKLA", width/2, height * 0.95, 15);
  }
}

function drawStaticCharacters() {
  image(babaImg, width * 0.30, height * 0.7, 220, 260);
  image(anneImg, width * 0.70, height * 0.7, 220, 260);
}

function mousePressed() {
  if (gameMusic && !gameMusic.isPlaying()) {
    gameMusic.loop();
  }

  if (state === "GIRIS") {
    let d = dist(mouseX, mouseY, width/2, hediyeY);
    if (d < 100) state = "ANIMASYON";
  } else if (state === "KUTLAMA") {
    let dBaba = dist(mouseX, mouseY, width * 0.30, height * 0.7);
    let dAnne = dist(mouseX, mouseY, width * 0.70, height * 0.7);
    if (dBaba < 150) state = "BABA_MODU";
    if (dAnne < 150) state = "ANNE_MODU";
  } else if (state === "BABA_MODU" || state === "ANNE_MODU") {
    state = "KUTLAMA";
  }
}

function drawPixelText(msg, x, y, size) {
  textAlign(CENTER, CENTER);
  textSize(size);
  fill(0, 150);
  text(msg, x + 3, y + 3);
  stroke(255);
  strokeWeight(5); 
  fill(255, 105, 180);
  text(msg, x, y);
  noStroke();
}

function drawBigTitle() {
  drawPixelText("HOS GELDIN", width/2, height * 0.05, 45);
  drawPixelText("ZELDA BEBEK!", width/2, height * 0.14, 55);
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
  positionsSet = false;
}