
/**
 * Narrative - Maintenance Required
 * Jeremy Duverseau
 *
 * Displays narrative sequences and character dialogue
 * loaded from a JSON file.
 */

"use strict";

let narrative = {
  sequence: [],
  index: 0,
  nextState: "",

  bubble: {
    x: 0,
    y: 0,
    w: 800,
    h: 160,
    radius: 15
  },

  badge: {
    w: 200,
    h: 40
  },

  character: {
    w: 220,
    h: 320
  },

  backgrounds: {
    planet: "#202C3C",
    exterior: "#354650",
    station: "#68777D",
    maintenance: "#8A8D83"
  }
};


// Initialize a narrative sequence.
function setupNarrative(sequenceName, nextState) {

  // Retrieve the narrative sequence from the JSON file
  narrative.sequence = dialogueData[sequenceName];

  // Start at the first dialogue
  narrative.index = 0;

  // Store the next state
  narrative.nextState = nextState;

  // Position the speech bubble at the bottom center
  narrative.bubble.x =
    width / 2 - narrative.bubble.w / 2;

  narrative.bubble.y =
    height - narrative.bubble.h - 40;

  // Change the game state
  state = "narrative";
}


//Draw the current narrative screen.
function drawNarrative() {
  push();

  // Retrieve the current dialogue
  let dialogue = narrative.sequence[narrative.index];

  drawNarrativeBackground(dialogue);

  // Draw the character if one is specified
  if (dialogue.character !== "") {
    drawNarrativeCharacter(dialogue);
  }

  drawNarrativeBubble(dialogue);

  // Draw the name badge if someone is speaking
  if (dialogue.speaker !== "") {
    drawNarrativeBadge(dialogue);
  }

  pop();
}


// Draw the background of the current scene.
function drawNarrativeBackground(dialogue) {

  let bgColor = narrative.backgrounds[dialogue.background];

  background(bgColor);
}


// Draw the character behind the speech bubble.
function drawNarrativeCharacter(dialogue) {
  push();

  let bubble = narrative.bubble;
  let character = narrative.character;

  let x;

  // Position the handyman on the left
  if (dialogue.character === "handyman") {
    x = bubble.x + 40;
  }

  // Position the supervisor on the right
  else {
    x = bubble.x + bubble.w - character.w - 40;
  }

  // Position the character behind the bubble
  let y = bubble.y - character.h + 30;

  rectMode(CORNER);
  noStroke();

  // Temporary character colors
  if (dialogue.character === "handyman") {
    fill("#C8B48C");
  } else {
    fill("#AABEB4");
  }

  // Temporary character placeholder
  rect(
    x,
    y,
    character.w,
    character.h,
    10
  );

  // Temporary character label
  fill(40);
  textAlign(CENTER, CENTER);
  textSize(20);

  text(
    dialogue.character,
    x + character.w / 2,
    y + character.h / 2
  );

  pop();
}


// Draw the speech bubble and its text.
function drawNarrativeBubble(dialogue) {
  push();

  let bubble = narrative.bubble;

  rectMode(CORNER);

  // Speech bubble background
  fill(245);
  stroke(40);
  strokeWeight(2);

  rect(
    bubble.x,
    bubble.y,
    bubble.w,
    bubble.h,
    bubble.radius
  );

  // Dialogue text
  noStroke();
  fill(40);

  textAlign(LEFT, TOP);
  textSize(22);
  textLeading(30);

  text(
    dialogue.text,
    bubble.x + 30,
    bubble.y + 35,
    bubble.w - 60,
    bubble.h - 70
  );

  // Continue indicator
  fill(120);
  textSize(13);
  textAlign(RIGHT, BOTTOM);

  text(
    "Click to continue >",
    bubble.x + bubble.w - 20,
    bubble.y + bubble.h - 15
  );

  pop();
}


// Draw the speaker's name badge.
function drawNarrativeBadge(dialogue) {
  push();

  let bubble = narrative.bubble;
  let badge = narrative.badge;

  let x;

  // Position the supervisor's badge on the right
  if (dialogue.character === "supervisor") {
    x = bubble.x + bubble.w - badge.w - 20;
  }

  // Position the handyman's badge on the left
  else {
    x = bubble.x + 20;
  }

  // Make the badge overlap the top of the bubble
  let y = bubble.y - badge.h / 2;

  rectMode(CORNER);

  // Badge color depending on the speaker
  if (dialogue.character === "handyman") {
    fill("#C8B48C");
  } else {
    fill("#AABEB4");
  }

  stroke(40);
  strokeWeight(2);

  rect(
    x,
    y,
    badge.w,
    badge.h,
    8
  );

  // Speaker's name
  noStroke();
  fill(40);

  textAlign(CENTER, CENTER);
  textSize(18);

  text(
    dialogue.speaker,
    x + badge.w / 2,
    y + badge.h / 2
  );

  pop();
}


// Advance to the next dialogue when clicked.
function handleNarrative() {

  // Move to the next dialogue
  narrative.index++;

  // Check if the narrative sequence is finished
  if (narrative.index >= narrative.sequence.length) {

    // Initialize the upcoming minigame
    switch (narrative.nextState) {

      case "wiring":
        setupWiring();
        break;

      case "sorting":
        setupSorting();
        break;

      case "calibration":
        setupCalibration();
        break;
    }

    // Transition to the next state
    state = narrative.nextState;
  }
}
