/**
 * Sorting - Maintenance Required
 * Jeremy Duverseau
 *
 * A sorting minigame where the player must organize
 * scattered hardware into the correct containers.
 */

"use strict";

let sorting = {
  objects: [],
  containers: [],

  types: [
    { name: "Nails", color: "#D47C65" },
    { name: "Nuts", color: "#6D9BBD" },
    { name: "Paper clips", color: "#C8AD5E" },
  ],

  objectsPerType: 5,
  objectSize: 56,

  selectedObject: null,
  sortedCount: 0,
  completed: false,
};

// Initialize the sorting minigame.
function setupSorting() {
  sorting.objects = [];
  sorting.containers = [];
  sorting.selectedObject = null;
  sorting.sortedCount = 0;
  sorting.completed = false;

  generateSortingObjects();
  generateSortingContainers();
}

// Display the sorting minigame.
function drawSorting() {
  push();

  image(sortingImages.background, 0, 0, width, height);

  updateSortingObjects();

  drawSortingContainers();
  drawSortingObjects();
  drawSortingInterface();

  if (sorting.completed) {
    drawSortingCompleted();
  }

  pop();
}

// Generate the scattered objects.
function generateSortingObjects() {
  for (let type of sorting.types) {
    for (let i = 0; i < sorting.objectsPerType; i++) {
      let object = {
        x: random(70, width - 70),
        y: random(110, height - 245),
        size: sorting.objectSize,
        type: type.name,
        color: type.color,
        sorted: false,

        // Previous position before dragging
        previousX: 0,
        previousY: 0,
      };

      // Avoid stacking objects on top of each other at the start.
      for (let attempt = 0; attempt < 80; attempt++) {
        let overlap = sorting.objects.some((other) =>
          dist(object.x, object.y, other.x, other.y) < object.size * 1.15
        );
        if (!overlap) break;
        object.x = random(70, width - 70);
        object.y = random(110, height - 245);
      }
      sorting.objects.push(object);
    }
  }
}

// Generate the three containers at the bottom.
function generateSortingContainers() {
  let containerWidth = 220;
  let containerHeight = 116;
  let gap = 22;

  // Calculate the total width of the row
  let totalWidth = containerWidth * 3 + gap * 2;

  // Center the row horizontally
  let startX = (width - totalWidth) / 2;

  for (let i = 0; i < sorting.types.length; i++) {
    let container = {
      x: startX + i * (containerWidth + gap),
      y: height - containerHeight - 50,
      w: containerWidth,
      h: containerHeight,
      type: sorting.types[i].name,
      color: sorting.types[i].color,
      count: 0,
    };

    sorting.containers.push(container);
  }
}

// Draw the scattered objects.
function drawSortingObjects() {
  push();

  imageMode(CENTER);

  for (let object of sorting.objects) {
    // Only display unsorted objects
    // that are not currently being dragged
    if (!object.sorted && object !== sorting.selectedObject) {
      drawSortingObjectImage(object);
    }
  }

  // Draw the selected object last so that
  // it appears above the other objects
  if (sorting.selectedObject !== null) {
    let object = sorting.selectedObject;

    drawSortingObjectImage(object);
  }

  pop();
}

// Draw an object illustration at its current position.
function drawSortingObjectImage(object) {
  let sprite = sortingImages.objects[object.type];
  if (!sprite) return;

  // Maintain aspect ratio inside hit area.
  let scale = object.size / Math.max(sprite.width, sprite.height);
  image(sprite, object.x, object.y, sprite.width * scale, sprite.height * scale);
}

// Draw the three sorting containers.
function drawSortingContainers() {
  push();
  imageMode(CORNER);
  textAlign(CENTER, CENTER);

  for (let container of sorting.containers) {
    image(
      sortingImages.containers[container.type],
      container.x, container.y, container.w, container.h
    );

    // Keep the counter visible even though the label is now on the artwork.
    noStroke();
    fill(30);
    textSize(16);
    text(
      container.count + " / " + sorting.objectsPerType,
      container.x + container.w / 2,
      container.y + container.h + 14
    );
  }
  pop();
}

// Make the selected object follow the mouse.
function updateSortingObjects() {
  if (sorting.selectedObject !== null) {
    sorting.selectedObject.x = mouseX;
    sorting.selectedObject.y = mouseY;
  }
}

// Select an object when the mouse is pressed.
function handleSortingPressed() {
  // Continue to the next minigame
  if (sorting.completed) {
    setupNarrative("afterSorting", "calibration");
    return;
  }

  // Check objects from last to first
  for (let i = sorting.objects.length - 1; i >= 0; i--) {
    let object = sorting.objects[i];

    // Ignore objects that are already sorted
    if (object.sorted) {
      continue;
    }

    // Check if the mouse is inside the object
    if (
      mouseX >= object.x - object.size / 2 &&
      mouseX <= object.x + object.size / 2 &&
      mouseY >= object.y - object.size / 2 &&
      mouseY <= object.y + object.size / 2
    ) {
      // Save the original position
      object.previousX = object.x;
      object.previousY = object.y;

      // Select the object
      sorting.selectedObject = object;

      break;
    }
  }
}

// Check where the object was dropped.
function handleSortingReleased() {
  // Do nothing if no object is selected
  if (sorting.selectedObject === null) {
    return;
  }

  let object = sorting.selectedObject;

  // Check every container
  for (let container of sorting.containers) {
    // Check if the mouse is inside the container
    if (
      mouseX >= container.x &&
      mouseX <= container.x + container.w &&
      mouseY >= container.y &&
      mouseY <= container.y + container.h
    ) {
      // Check if the object matches the container
      if (object.type === container.type) {
        object.sorted = true;

        container.count++;
        sorting.sortedCount++;
      }

      break;
    }
  }

  // Return the object to its previous position
  // if it was not sorted correctly
  if (!object.sorted) {
    object.x = object.previousX;
    object.y = object.previousY;
  }

  // Release the selected object
  sorting.selectedObject = null;

  // Check if all objects have been sorted
  if (sorting.sortedCount === sorting.objects.length) {
    sorting.completed = true;
  }
}

// Draw the title, instructions and progress.
function drawSortingInterface() {
  push();

  noStroke();
  fill(30);
  textAlign(CENTER, CENTER);

  textSize(30);
  text("Hardware Sorting", width / 2, 40);

  textSize(16);
  text("Drag each object into its corresponding container.", width / 2, 80);

  textSize(18);
  text(
    sorting.sortedCount + " / " + sorting.objects.length + " objects sorted",
    width / 2,
    height - 15,
  );

  pop();
}

// Display the completion screen.
function drawSortingCompleted() {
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
  text("Workstation organized!", width / 2, height / 2);

  textSize(18);
  text("Click to continue", width / 2, height / 2 + 50);

  pop();
}
