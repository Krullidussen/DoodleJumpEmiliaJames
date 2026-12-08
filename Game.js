/* jshint esversion: 8, module: true */
/* global loadImage, createCanvas, background, width, height,
          push, pop, fill, noStroke, textSize, textAlign, text, CENTER,
          rect, rectMode, CORNER, mouseX, mouseY */

import { platforms, loadPlatformImages, startPlatforms, updateAndDrawPlatforms, scrollPlatforms } from "./Platforms.js";
import { Player } from "./player.js";

let playerSprite;
let player;
let score = 0;
let gameState = "start";
let menuButton;

async function setup() {
    playerSprite = await loadImage("asset/player.png");
    await loadPlatformImages();

    createCanvas(400, 600);

    menuButton = {
        x: width / 2 - 80,
        y: height / 2 + 20,
        width: 160,
        height: 50
    };
}

function resetGame() {
    score = 0;
    startPlatforms();
    player = new Player(width / 2 - 32, height - 250, playerSprite);
    gameState = "playing";
}

function draw() {
    background(173, 216, 230);

    // Wait until setup has finished loading the images.
    if (!menuButton) {
        return;
    }

    if (gameState === "start") {
        drawStartScreen();
        return;
    }

    if (gameState === "gameOver") {
        drawGameOver();
        return;
    }

    player.move();
    player.applyGravity();

    if (player.y >= height) {
        gameState = "gameOver";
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

function drawStartScreen() {
    push();

    noStroke();
    fill(30);
    textAlign(CENTER, CENTER);
    textSize(36);
    text("Doodle Jump", width / 2, height / 2 - 60);

    pop();

    drawMenuButton("Play");
}

function drawGameOver() {
    push();

    noStroke();
    fill(30);
    textAlign(CENTER, CENTER);

    textSize(36);
    text("Game Over", width / 2, height / 2 - 80);

    textSize(24);
    text("Final score: " + score, width / 2, height / 2 - 35);

    pop();

    drawMenuButton("Retry");
}

// Shared drawing function for the Play and Retry buttons.
function drawMenuButton(label) {
    push();

    noStroke();
    rectMode(CORNER);
    fill(30);
    rect(
        menuButton.x,
        menuButton.y,
        menuButton.width,
        menuButton.height,
        8
    );

    fill(255);
    textSize(22);
    textAlign(CENTER, CENTER);
    text(
        label,
        menuButton.x + menuButton.width / 2,
        menuButton.y + menuButton.height / 2
    );

    pop();
}

function mousePressed() {
    if (!menuButton || gameState === "playing") {
        return;
    }

    let clickedButton =
        mouseX >= menuButton.x &&
        mouseX <= menuButton.x + menuButton.width &&
        mouseY >= menuButton.y &&
        mouseY <= menuButton.y + menuButton.height;

    if (clickedButton) {
        resetGame();
    }
}