/* jshint esversion: 8, module: true */
/* global loadImage, createCanvas, background, width, height,
          push, pop, fill, noStroke, textSize, textAlign, text, CENTER */

import { platforms, loadPlatformImages, startPlatforms, updateAndDrawPlatforms, scrollPlatforms } from "./Platforms.js";
import { Player } from "./player.js";

let playerSprite;
let player;
let score = 0;

async function setup() {
    playerSprite = await loadImage("asset/player.png");
    await loadPlatformImages();

    createCanvas(400, 600);
    startPlatforms();

    player = new Player(width / 2 - 32, height - 250, playerSprite);
}

function draw() {
    background(173, 216, 230);

    if (!player) {
        return;
    }

    player.move();
    player.applyGravity();
    checkPlatformCollision();
    cameraFollow();

    updateAndDrawPlatforms();
    player.show();
    drawScore();
}

function checkPlatformCollision() {
    for (let i = 0; i < platforms.length; i++) {
        let p = platforms[i];

        if (!p.broken && player.landsOn(p)) {
            if (p.type === "breaking") {
                p.broken = true;
            } else {
                player.bounce(p);

                // Each platform awards its point on the first bounce.
                if (!p.scored) {
                    score += 1;
                    p.scored = true;
                }
            }
        }
    }
}

function cameraFollow() {
    let limit = height / 2;

    if (player.y < limit) {
        let diff = limit - player.y;
        player.y = limit;
        scrollPlatforms(diff);
    }
}

function drawScore() {
    push();

    fill(30);
    noStroke();
    textSize(24);
    textAlign(CENTER, "TOP");
    text("Score: " + score, width / 2, 15);

    pop();
}