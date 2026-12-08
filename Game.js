/* jshint esversion: 8, module: true */
/* global loadImage, createCanvas, background, width, height,
          push, pop, fill, noStroke, textSize, textAlign, text, CENTER,
          rect, rectMode, CORNER, mouseX, mouseY */

import { platforms, loadPlatformImages, startPlatforms, updateAndDrawPlatforms, scrollPlatforms } from "./Platforms.js";
import { Player } from "./player.js";

let playerSprite;
let player;
let score = 0;
let gameOver = false;
let retryButton;

async function setup() {
    playerSprite = await loadImage("asset/player.png");
    await loadPlatformImages();

    createCanvas(400, 600);

    retryButton = {
        x: width / 2 - 80,
        y: height / 2 + 20,
        width: 160,
        height: 50
    };

    resetGame();
}

function resetGame() {
    score = 0;
    gameOver = false;

    startPlatforms();
    player = new Player(width / 2 - 32, height - 250, playerSprite);
}

function draw() {
    background(173, 216, 230);

    if (!player) {
        return;
    }

    // Show the menu while the game is over.
    if (gameOver) {
        drawGameOver();
        return;
    }

    player.move();
    player.applyGravity();

    // Trigger game over when the whole player falls below the canvas.
    if (player.y >= height) {
        gameOver = true;
        drawGameOver();
        return;
    }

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
            player.bounce(p);

            // Each platform awards its point on the first bounce.
            if (!p.scored) {
                score += 1;
                p.scored = true;
            }

            if (p.type === "breaking") {
                p.broken = true;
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
    textAlign(CENTER, "top");
    text("Score: " + score, width / 2, 15);

    pop();
}

function drawGameOver() {
    push();

    noStroke();
    textAlign(CENTER, CENTER);

    fill(30);
    textSize(36);
    text("Game Over", width / 2, height / 2 - 80);

    textSize(24);
    text("Final score: " + score, width / 2, height / 2 - 35);

    // Draw the retry button.
    rectMode(CORNER);
    fill(30);
    rect(
        retryButton.x,
        retryButton.y,
        retryButton.width,
        retryButton.height,
        8
    );

    fill(255);
    textSize(22);
    text(
        "Retry",
        retryButton.x + retryButton.width / 2,
        retryButton.y + retryButton.height / 2
    );

    pop();
}

function mousePressed() {
    if (!gameOver) {
        return;
    }

    // Check whether the click is inside the retry button.
    let clickedRetry =
        mouseX >= retryButton.x &&
        mouseX <= retryButton.x + retryButton.width &&
        mouseY >= retryButton.y &&
        mouseY <= retryButton.y + retryButton.height;

    if (clickedRetry) {
        resetGame();
    }
}