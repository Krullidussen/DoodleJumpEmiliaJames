/* jshint esversion: 8, module: true */
/* global keyIsDown, LEFT_ARROW, RIGHT_ARROW, constrain, width,
          push, pop, translate, scale, image */

export class Player {
  constructor(x, y, sprite) {
    this.x = x;
    this.y = y;
    this.sprite = sprite;

    this.width = 64;
    this.height = this.width * (sprite.height / sprite.width);

    this.velocityY = 0;
    this.facing = 1; // 1 = right, -1 = left
    this.previousFeet = this.y + this.height;
  }

  move() {
    const speed = 5;
    const previousX = this.x;

    if (keyIsDown(LEFT_ARROW)) {
      this.x -= speed;
    }

    if (keyIsDown(RIGHT_ARROW)) {
      this.x += speed;
    }

    this.x = constrain(this.x, 0, width - this.width);

    // Remember the last direction she moved.
    if (this.x < previousX) {
      this.facing = -1;
    } else if (this.x > previousX) {
      this.facing = 1;
    }
  }

  show() {
    push();

    // Flip around the horizontal center of the sprite.
    translate(this.x + this.width / 2, this.y);
    scale(this.facing, 1);
    image(this.sprite, -this.width / 2, 0, this.width, this.height);

    pop();
  }

  // Gravity: runs once per frame
  applyGravity() {
    this.previousFeet = this.y + this.height;
    this.velocityY += 0.4;
    this.y += this.velocityY;
  }

  // Did she land on this platform?
  landsOn(platform) {
    const currentFeet = this.y + this.height;

    const overlapsHorizontally =
      this.x < platform.x + platform.width &&
      this.x + this.width > platform.x;

    const crossedPlatformTop =
      this.previousFeet <= platform.y && currentFeet >= platform.y;
  
    return this.velocityY > 0 && overlapsHorizontally && crossedPlatformTop;
  }

  // Bounce when her feet cross the platform's top on the way down.
    bounce(platform) {
      this.y = platform.y - this.height;
      this.velocityY = -12;
  }
}
