class Particle {
  constructor() {
    this.x = random(width);
    this.y = random(-800, -100);
    this.size = random(15, 30);
    this.speed = random(5, 10);
    this.color = color(255, random(100, 200), random(150, 255));
    this.isHeart = random() > 0.3;
  }

  update() {
    this.y += this.speed;
    this.x += sin(frameCount * 0.05) * 2;
    if (this.y > height) {
        this.y = -50;
        this.x = random(width);
    }
  }

  show() {
    noStroke();
    fill(this.color);
    if (!this.isHeart) {
      rectMode(CENTER);
      rect(this.x, this.y, this.size, this.size);
    } else {
      textAlign(CENTER, CENTER);
      textSize(this.size);
      text("❤️", this.x, this.y);
    }
  }
}