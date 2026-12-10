/**
 * Required Maintenance
 * Jeremy Duverseau
 *
 * This is the main script, its purpose is to switch between the different levels of the game.
 */

"use strict";

let dialogueData;

// Shared images for the three minigames.
let wiringImages = {};
let sortingImages = { objects: {}, containers: {} };
let calibrationImages = {};
let narrativeImages = { backgrounds: {}, characters: {} };
let state = "title";

// Load the game assets
function preload() {
  dialogueData = loadJSON("js/dialogue.json");

  wiringImages.background = loadImage("assets/images/wiring/wiring-background.png");
  wiringImages.outlet = loadImage("assets/images/wiring/outlet-1.png");

  sortingImages.background = loadImage("assets/images/sorting/sorting-background.png");
  sortingImages.objects["Nails"] = loadImage("assets/images/sorting/nail-trim.png");
  sortingImages.objects["Nuts"] = loadImage("assets/images/sorting/nut-trim.png");
  sortingImages.objects["Paper clips"] = loadImage("assets/images/sorting/paperClip-trim.png");
  sortingImages.containers["Nails"] = loadImage("assets/images/sorting/nails-container.png");
  sortingImages.containers["Nuts"] = loadImage("assets/images/sorting/nuts-container.png");
  sortingImages.containers["Paper clips"] = loadImage("assets/images/sorting/clips-container.png");

  calibrationImages.background = loadImage("assets/images/calibration/calibration-background.png");
  calibrationImages.gauge = loadImage("assets/images/calibration/gauge.png");
  calibrationImages.indicator = loadImage("assets/images/calibration/indicator.png");
  calibrationImages.button = loadImage("assets/images/calibration/calibrate-button.png");

  // Narrative, character portraits, and title screen assets.
  narrativeImages.backgrounds.planet = loadImage("assets/images/space.png");
  narrativeImages.backgrounds.dialogue = loadImage("assets/images/dialogue.png");
  narrativeImages.characters.handycat = loadImage("assets/images/characters/handycat.png");
  narrativeImages.characters.captainCow = loadImage("assets/images/characters/captainCow.png");
}

// Initialize the game
function setup() {
  createCanvas(1000, 700);
}

// displays the current state of the game
function draw() {
  background(0);

  switch (state) {
    case "title":
      drawTitle();
      break;

    case "narrative":
      drawNarrative();
      break;

    case "wiring":
      drawWiring();
      break;

    case "sorting":
      drawSorting();
      break;

    case "calibration":
      drawCalibration();
      break;

    case "ending":
      drawEnding();
      break;
  }
}

//display title screen
function drawTitle() {
  push();

  // The planet artwork is shared with the opening narrative scene.
  imageMode(CORNER);
  image(narrativeImages.backgrounds.planet, 0, 0, width, height);

  // A subtle overlay keeps the title readable over the illustration.
  noStroke();
  fill(0, 0, 0, 75);
  rect(0, 0, width, height);

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(48);
  text("Maintenance Required", width / 2, height / 2);
  textSize(18);
  text("Click to start", width / 2, height / 2 + 60);

  pop();
}

//display ending screen
function drawEnding() {
  push();

  fill(255);
  textAlign(CENTER, CENTER);
  textSize(48);
  text("Maintenance Complete", width / 2, height / 2);

  pop();
}

// Handles mouse interactions depending on the current state.

function mousePressed() {
  switch (state) {
    case "title":
      setupNarrative("intro", "wiring");
      break;

    case "narrative":
      handleNarrative();
      break;

    case "wiring":
      handleWiring();
      break;

    case "sorting":
      handleSortingPressed();
      break;

    case "calibration":
      handleCalibration();
      break;

    case "ending":
      state = "title";
      break;
  }
}

function mouseReleased() {
  if (state === "sorting") {
    handleSortingReleased();
  }
}
