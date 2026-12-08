/* jshint esversion: 8, module: true */
/* global loadImage, createCanvas, background, round, width, height */

import { platforms, loadPlatformImages, startPlatforms, updateAndDrawPlatforms, scrollPlatforms } from "./Platforms.js";

import { Player } from "./player.js";

let playerSprite;
let player;
let score = 0;

async function setup() {
    playerSprite = await loadImage('asset/player.png');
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
}

function checkPlatformCollision() {
    for (let i = 0; i < platforms.length; i++) {
        let p = platforms[i];
        if (!p.broken && player.landsOn(p)) {
            if (p.type === "breaking") {
                p.broken = true;
            } else {
                player.bounce(p);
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
        score += round(diff);
    }
}
