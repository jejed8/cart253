/**
 * Fix the wiring - Maintenance Required
 * Jeremy Duverseau
 *
 * A color-matching minigame where the player connects
 * matching outlets on opposing sides across five levels.
 */

"use strict";

let wiring = {
  outlets: [],
  level: 1,
  maxLevel: 5,
  selectedOutlet: null,
  connections: [],
  completed: false,
};

/**
 * Initialize and reset the wiring minigame.
 */
function setupWiring() {
  wiring.level = 1;
  wiring.selectedOutlet = null;
  wiring.connections = [];
  wiring.completed = false;

  generateWiringOutlets();
}

/**
 * Draw the wiring minigame.
 */
function drawWiring() {
  push();

  image(wiringImages.background, 0, 0, width, height);

  let leftCount = 0;
  let rightCount = 0;

  // Define the spacing between the outlets
  let spacing = height / (wiring.level + 1);

  // Draw the outlets
  for (let i = 0; i < wiring.outlets.length; i++) {
    let outlet = wiring.outlets[i];

    // Position outlets depending on their side property
    if (outlet.side === "left") {
      outlet.x = 100;
      leftCount++;
      outlet.y = leftCount * spacing;
    } else {
      outlet.x = width - 100;
      rightCount++;
      outlet.y = rightCount * spacing;
    }

    drawWiringOutlet(outlet.x, outlet.y, outlet.size, outlet.color);
  }

  // Draw a temporary line following the mouse
  if (wiring.selectedOutlet !== null) {
    push();
    colorMode(HSB);
    stroke(wiring.selectedOutlet.color, 100, 100);
    strokeWeight(5);
    line(wiring.selectedOutlet.x, wiring.selectedOutlet.y, mouseX, mouseY);

    pop();
  }

  // Draw completed connections
  for (let i = 0; i < wiring.connections.length; i++) {
    let connection = wiring.connections[i];

    push();

    colorMode(HSB);
    stroke(connection.first.color, 100, 100);
    strokeWeight(5);

    line(
      connection.first.x,
      connection.first.y,
      connection.second.x,
      connection.second.y,
    );

    pop();
  }

  // Display the current level
  fill(0);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(20);

  text("Level " + wiring.level + " / " + wiring.maxLevel, width / 2, 30);

  // Display the completion screen
  if (wiring.completed) {
    drawWiringCompleted();
  }

  pop();
}

// Draw 1 outlet
function drawWiringOutlet(x, y, size, color) {
  push();

  // The original outlet illustration is greyscale, so RGB tint produces
  // a colored version while retaining its light and shadow details.
  let outletColor = colorToRgb(color);
  imageMode(CENTER);
  tint(outletColor[0], outletColor[1], outletColor[2]);
  image(wiringImages.outlet, x, y, size, size);
  noTint();

  pop();
}

// Convert the HSB hue used for matching into an RGB tint.
function colorToRgb(hue) {
  let h = ((hue % 360) + 360) % 360;
  let c = 255;
  let x = c * (1 - Math.abs((h / 60) % 2 - 1));
  if (h < 60) return [c, x, 0];
  if (h < 120) return [x, c, 0];
  if (h < 180) return [0, c, x];
  if (h < 240) return [0, x, c];
  if (h < 300) return [x, 0, c];
  return [c, 0, x];
}

// Generate pairs of color-matching outlets
function generateWiringOutlets() {
  wiring.outlets = [];

  for (let i = 0; i < wiring.level; i++) {
    let hue = (i * 137.5) % 360;

    wiring.outlets.push({
      side: "left",
      color: hue,
      size: 66,
      connected: false,
    });

    wiring.outlets.push({
      side: "right",
      color: hue,
      size: 66,
      connected: false,
    });
  }

  // Separate the outlets depending on their side
  let leftOutlets = wiring.outlets.filter((outlet) => outlet.side === "left");

  let rightOutlets = wiring.outlets.filter((outlet) => outlet.side === "right");

  // Randomize the order of each side independently
  shuffle(leftOutlets, true);
  shuffle(rightOutlets, true);

  // Combine the shuffled outlets into one array
  wiring.outlets = [...leftOutlets, ...rightOutlets];
}

// Handle mouse interactions within the wiring minigame
function handleWiring() {
  // Continue to the next part of the game once completed
  if (wiring.completed) {
    setupNarrative("afterWiring", "sorting");
    return;
  }

  // Check which outlet the player clicked
  for (let i = 0; i < wiring.outlets.length; i++) {
    let outlet = wiring.outlets[i];

    let distance = dist(mouseX, mouseY, outlet.x, outlet.y);

    if (distance < outlet.size / 2) {
      // Ignore outlets that are already connected
      if (outlet.connected) {
        wiring.selectedOutlet = null;
        return;
      }

      // Select the first outlet
      if (wiring.selectedOutlet === null) {
        wiring.selectedOutlet = outlet;
      } else {
        // Check if the outlets match
        if (
          wiring.selectedOutlet.color === outlet.color &&
          wiring.selectedOutlet.side !== outlet.side
        ) {
          wiring.connections.push({
            first: wiring.selectedOutlet,
            second: outlet,
          });

          wiring.selectedOutlet.connected = true;
          outlet.connected = true;

          wiring.selectedOutlet = null;

          // Check if all pairs have been connected
          if (wiring.connections.length === wiring.level) {
            advanceWiringLevel();
          }
        } else {
          // Cancel the connection if the outlets don't match
          wiring.selectedOutlet = null;
        }
      }

      return;
    }
  }

  // Cancel the connection when clicking empty space
  wiring.selectedOutlet = null;
}

// Advance to the next level or complete the minigame
function advanceWiringLevel() {
  if (wiring.level < wiring.maxLevel) {
    wiring.level++;
    wiring.connections = [];
    generateWiringOutlets();
  } else {
    wiring.completed = true;
  }
}

// Display a message when all levels are completed
function drawWiringCompleted() {
  push();

  // Dark overlay
  noStroke();
  fill(0, 200);
  rect(0, 0, width, height);

  // Completion message
  fill(255);
  textAlign(CENTER, CENTER);

  textSize(40);
  text("Wiring repaired!", width / 2, height / 2);

  textSize(18);
  text("Click to continue", width / 2, height / 2 + 50);

  pop();
}
