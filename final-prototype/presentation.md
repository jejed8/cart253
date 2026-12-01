# MAINTENANCE REQUIRED
### A narrative-driven collection of interactive minigames
#### CART 253 — Final Project | Jeremy Duverseau

For my final project, I'm developing a game called Maintenance Required. The player takes on the role of a handyman who is sent to a space station on a remote planet to perform a series of maintenance tasks. The game combines small interactive challenges with a graphic-novel-inspired narrative that connects them into a larger experience.

[View Online](https://jejed8.github.io/cart253/final-prototype/maintenance-required/)

## Genesis & inspiration

The idea originated from one of my previous prototypes, Fix the Wiring, in which the player had to connect outlets of matching colors. I wanted to revisit that interaction and explore how I could give it a greater purpose by incorporating it into a larger project.

When I was developing my original Fix the Wiring prototype, I was feeling nostalgic and had been rewatching videos of people playing Among Us. This gave me the idea to recreate one of the game's tasks as a programming exercise. The concept of my final project also shares some similarities with Among Us, particularly the idea of completing a series of maintenance tasks. However, I wanted to build upon this concept by incorporating a narrative that contextualizes each task and connects them into a cohesive single-player experience.

The idea of incorporating a narrative aspect also emerged during our class on JSON data, when Pippin demonstrated different ways of using external data in a program, one of which was to create a dialogue system. This inspired me to explore how storytelling could be integrated into my project to connect the different minigames.

<img src="media/image/amongsUS.jpeg" style="" alt="">

## Game concept & mechanics

The game is divided into three maintenance tasks, each exploring a different type of interaction. Between each task, the player progresses through a conversation between the handyman and the station supervisor. This gives context to the interactions and creates a sense of progression beyond simply completing challenges.

### 3 tasks/minigames :
- Wiring | Matching and connecting
- Sorting | Dragging and categorizing
- Power calibration | Time Based


<div style="display: flex; justify-content: center; align-items: center; gap: 15px;">
    <img src="media/image/wiring-demo.png" style="width: 30%;" alt="Wiring demo">
    <img src="media/image/sorting-demo.png" style="width: 30%;" alt="Sorting demo">
    <img src="media/image/calibration-demo.png" style="width: 30%;" alt="Calibration demo">
</div>


## Practice 

One of the main programming challenges was figuring out how to combine multiple interactive experiences into a single game without making the code unnecessarily complicated.

I approached this by separating each minigame and the narrative system into individual JavaScript files. The main script manages the different game states and determines which functions need to be executed at any given moment.

<img src="media/image/GameInteractionScript.png" style="">
<br>
To accomplish this, I used a switch statement inside the draw() function.

<br>

`script.js`
```JavaScript
let state = "title";

function draw() {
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
```

<br>

By changing the value of the state variable, I can control which part of the game is displayed without having to run all the minigames simultaneously.

I applied the same approach to the mousePressed() function to ensure that mouse interactions are interpreted differently depending on the current state of the game.

<br>

`script.js`
```JavaScript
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
```

<br>

### Switching between game states

Inside wiring.js, the handleWiring() function checks whether the minigame has been completed. If it has, clicking the screen initializes the next narrative sequence.

`wiring.js`
```JavaScript
function handleWiring() {
  if (wiring.completed) {
    setupNarrative("afterWiring", "sorting");
    return;
  }

  // Rest of the wiring interactions...
}
```

The setupNarrative() function then retrieves the corresponding dialogue from the JSON file, stores the upcoming game state and changes the current state to "narrative".

`narrative.js` (simplified excerpt)
```JavaScript
function setupNarrative(sequenceName, nextState) {
  narrative.sequence = dialogueData[sequenceName];
  narrative.index = 0;
  narrative.nextState = nextState;

  state = "narrative";
}
```

<br>

<img src="media/image/game-progression.png" style="width: 50%" alt="">
