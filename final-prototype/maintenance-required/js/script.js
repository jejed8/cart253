/**
 * Required Maintenance 
 * Jeremy Duverseau
 * 
 * This is the main script, its purpose is to switch between the different levels of the game.
 */

"use strict";

let dialogueData;

function preload() {
  dialogueData = loadJSON("assets/data/dialogue.json");
}

//current game state
let state = "title";

//loads the game assets
function preload() {

}


// Initialize the game
function setup() {
    createCanvas(1000, 700);
    //setupCalibration();
    //setupSorting();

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
            //state = "narrative";
            setupWiring();
            state = "wiring";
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