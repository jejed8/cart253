/**
 * Power Calibration - Maintenance Required
 * Jeremy Duverseau
 *
 * A timing-based minigame where the player must
 * stop a moving indicator inside a target zone.
 */

"use strict";

let calibration = {
  level: 1,
  maxLevel: 3,
  completed: false,
  stopped: false,
  success: false,

  gauge: {
    x: 0,
    y: 0,
    w: 80,
    h: 380,
  },

  indicator: {
    y: 0,
    speed: 3,
  },

  target: {
    y: 0,
    h: 80,
  },

  button: {
    x: 0,
    y: 0,
    w: 220,
    h: 52,
  },
};

// Initialize the calibration minigame.
function setupCalibration() {
  calibration.level = 1;
  calibration.completed = false;

  // Position the gauge
  calibration.gauge.x = width / 2 - calibration.gauge.w / 2;
  calibration.gauge.y = height / 2 - calibration.gauge.h / 2 - 5;

  // Position the button below the gauge
  calibration.button.x = width / 2 - calibration.button.w / 2;
  calibration.button.y = calibration.gauge.y + calibration.gauge.h + 42;

  setupCalibrationLevel();
}

// Initialize the current level.
function setupCalibrationLevel() {
  calibration.stopped = false;
  calibration.success = false;

  // Increase the speed with each level
  calibration.indicator.speed = 3 + (calibration.level - 1) * 2;

  // Reduce the target size with each level
  calibration.target.h = 80 - (calibration.level - 1) * 25;

  // Start the indicator at the top of the gauge
  calibration.indicator.y = calibration.gauge.y;

  // Randomly position the target inside the gauge
  calibration.target.y = random(
    calibration.gauge.y,
    calibration.gauge.y + calibration.gauge.h - calibration.target.h,
  );
}

// Display the calibration minigame.
function drawCalibration() {
  push();

  image(calibrationImages.background, 0, 0, width, height);

  updateCalibrationIndicator();

  drawCalibrationGauge();
  drawCalibrationIndicator();
  drawCalibrationButton();
  drawCalibrationInterface();

  if (calibration.completed) {
    drawCalibrationCompleted();
  }

  pop();
}

// Draw the gauge and its target zone.
function drawCalibrationGauge() {
  push();
  let gauge = calibration.gauge;
  let target = calibration.target;

  // Center the gauge illustration around the same invisible gameplay track.
  imageMode(CENTER);
  image(
    calibrationImages.gauge,
    width / 2,
    gauge.y + gauge.h / 2,
    110,
    gauge.h + 32
  );

  // The target remains a p5 shape, rather than another PNG.
  // Alpha transparency allows the gauge illustration to show through.
  rectMode(CORNER);
  noStroke();
  fill(40, 210, 130, 105);
  rect(gauge.x + 25, target.y, gauge.w - 50, target.h, 4);
  pop();
}

// Draw the custom indicator at its current vertical position.
function drawCalibrationIndicator() {
  push();
  imageMode(CENTER);
  image(
    calibrationImages.indicator,
    width / 2,
    calibration.indicator.y,
    124,
    28
  );
  pop();
}

//  Move the indicator up and down.
function updateCalibrationIndicator() {
  let gauge = calibration.gauge;
  let indicator = calibration.indicator;

  // Only move if the indicator has not been stopped
  if (!calibration.stopped && !calibration.completed) {
    indicator.y += indicator.speed;

    // Bounce at the bottom
    if (indicator.y >= gauge.y + gauge.h) {
      indicator.y = gauge.y + gauge.h;
      indicator.speed *= -1;
    }

    // Bounce at the top
    else if (indicator.y <= gauge.y) {
      indicator.y = gauge.y;
      indicator.speed *= -1;
    }
  }
}

// Draw the calibration button.
function drawCalibrationButton() {
  push();
  let button = calibration.button;

  imageMode(CORNER);
  image(calibrationImages.button, button.x, button.y, button.w, button.h);

  if (isCalibrationButtonHovered()) {
    // Subtle translucent highlight; the original red button remains visible.
    noStroke();
    fill(255, 35);
    rect(button.x + 4, button.y + 4, button.w - 8, button.h - 8, 12);
  }

  fill(255);
  stroke(70, 20, 20);
  strokeWeight(2);
  textAlign(CENTER, CENTER);
  textSize(17);
  textStyle(BOLD);

  let buttonText = "CALIBRATE";
  if (calibration.stopped) {
    buttonText = calibration.success ? "NEXT LEVEL" : "TRY AGAIN";
  }
  text(buttonText, button.x + button.w / 2, button.y + button.h / 2);
  pop();
}

// Check if the mouse is inside the button.
function isCalibrationButtonHovered() {
  let button = calibration.button;

  return (
    mouseX >= button.x &&
    mouseX <= button.x + button.w &&
    mouseY >= button.y &&
    mouseY <= button.y + button.h
  );
}

/**
 * Draw the title, level and feedback.
 */
function drawCalibrationInterface() {
  push();

  noStroke();
  fill(40);
  textAlign(CENTER, CENTER);

  textSize(30);
  text("Power Calibration", width / 2, 40);

  textSize(18);
  text(
    "Level " + calibration.level + " / " + calibration.maxLevel,
    width / 2,
    80,
  );

  textSize(16);

  if (!calibration.stopped) {
    fill(80);
    text("Stop the indicator inside the green zone.", width / 2, height - 35);
  } else if (calibration.success) {
    fill(40, 160, 100);
    text("Calibration successful!", width / 2, height - 35);
  } else {
    fill(200, 60, 60);
    text("Calibration failed!", width / 2, height - 35);
  }

  pop();
}

// Handle mouse interactions.
function handleCalibration() {
  // Continue to the ending after completion
  if (calibration.completed) {
    setupNarrative("outro", "ending");
    return;
  }

  // Ignore clicks outside the button
  if (!isCalibrationButtonHovered()) {
    return;
  }

  // Stop the moving indicator
  if (!calibration.stopped) {
    calibration.stopped = true;

    checkCalibration();
  }

  // Advance to the next level after a success
  else if (calibration.success) {
    calibration.level++;

    setupCalibrationLevel();
  }

  // Retry the current level after a failure
  else {
    setupCalibrationLevel();
  }
}

// Check if the indicator is inside the target zone.
function checkCalibration() {
  let indicator = calibration.indicator;
  let target = calibration.target;

  if (indicator.y >= target.y && indicator.y <= target.y + target.h) {
    calibration.success = true;

    // Complete the minigame after the final level
    if (calibration.level === calibration.maxLevel) {
      calibration.completed = true;
    }
  } else {
    calibration.success = false;
  }
}

// Display the completion screen.
function drawCalibrationCompleted() {
  push();

  rectMode(CORNER);
  noStroke();

  // Dark overlay
  fill(0, 200);
  rect(0, 0, width, height);

  // Completion message
  fill(255);
  textAlign(CENTER, CENTER);

  textSize(40);
  text("Power restored!", width / 2, height / 2);

  textSize(18);
  text("Click to continue", width / 2, height / 2 + 50);

  pop();
}
