/**
 * Narrative - Maintenance Required
 * Displays JSON-driven scenes with portraits for Handycat and Captain Cow.
 */
"use strict";

let narrative = {
  sequence: [],
  index: 0,
  nextState: "",
  bubble: { x: 0, y: 0, w: 800, h: 160, radius: 15 },
  badge: { w: 200, h: 40 },
  character: { h: 240 }
};

function setupNarrative(sequenceName, nextState) {
  narrative.sequence = dialogueData[sequenceName] || [];
  narrative.index = 0;
  narrative.nextState = nextState;
  narrative.bubble.x = width / 2 - narrative.bubble.w / 2;
  narrative.bubble.y = height - narrative.bubble.h - 40;
  state = "narrative";
}

function drawNarrative() {
  let dialogue = narrative.sequence[narrative.index];
  if (!dialogue) return;

  push();
  drawNarrativeBackground(dialogue);
  if (dialogue.character) drawNarrativeCharacter(dialogue);
  drawNarrativeBubble(dialogue);
  if (dialogue.speaker) drawNarrativeBadge(dialogue);
  pop();
}

function drawNarrativeBackground(dialogue) {
  // The opening planet scene uses space.png; all station scenes use dialogue.png.
  let artwork = dialogue.background === "planet"
    ? narrativeImages.backgrounds.planet
    : narrativeImages.backgrounds.dialogue;
  imageMode(CORNER);
  image(artwork, 0, 0, width, height);
}

function drawNarrativeCharacter(dialogue) {
  let sprite = narrativeImages.characters[dialogue.character];
  if (!sprite) return;

  // Keep the head illustration's original proportions.
  let displayH = narrative.character.h;
  let displayW = displayH * sprite.width / sprite.height;
  let bubble = narrative.bubble;
  let leftSide = dialogue.character === "handycat";
  let x = leftSide
    ? bubble.x + 35
    : bubble.x + bubble.w - 35 - displayW;
  // Keep the entire head above the speech bubble instead of hiding its lower edge.
  let y = bubble.y - displayH - 4;

  push();
  imageMode(CORNER);
  image(sprite, x, y, displayW, displayH);
  pop();
}

function drawNarrativeBubble(dialogue) {
  let b = narrative.bubble;
  push();
  rectMode(CORNER);
  stroke(40);
  strokeWeight(2);
  fill(245);
  rect(b.x, b.y, b.w, b.h, b.radius);

  noStroke();
  fill(40);
  textAlign(LEFT, TOP);
  textSize(22);
  textLeading(30);
  text(dialogue.text, b.x + 30, b.y + 35, b.w - 60, b.h - 70);

  fill(120);
  textSize(13);
  textAlign(RIGHT, BOTTOM);
  text("Click to continue >", b.x + b.w - 20, b.y + b.h - 15);
  pop();
}

function drawNarrativeBadge(dialogue) {
  let b = narrative.bubble;
  let badge = narrative.badge;
  let rightSide = dialogue.character === "captainCow";
  let x = rightSide ? b.x + b.w - badge.w - 20 : b.x + 20;
  let y = b.y - badge.h / 2;

  push();
  rectMode(CORNER);
  fill(rightSide ? "#D6E4D5" : "#E5C39A");
  stroke(40);
  strokeWeight(2);
  rect(x, y, badge.w, badge.h, 8);
  noStroke();
  fill(40);
  textAlign(CENTER, CENTER);
  textSize(18);
  text(dialogue.speaker, x + badge.w / 2, y + badge.h / 2);
  pop();
}

function handleNarrative() {
  narrative.index++;
  if (narrative.index < narrative.sequence.length) return;

  switch (narrative.nextState) {
    case "wiring": setupWiring(); break;
    case "sorting": setupSorting(); break;
    case "calibration": setupCalibration(); break;
  }
  state = narrative.nextState;
}
