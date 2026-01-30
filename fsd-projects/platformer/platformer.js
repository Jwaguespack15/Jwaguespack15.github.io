$(function () {
  // initialize canvas and context when able to
  canvas = document.getElementById("canvas");
  ctx = canvas.getContext("2d");
  window.addEventListener("load", loadJson);

  function setup() {
    if (firstTimeSetup) {
      halleImage = document.getElementById("player");
      projectileImage = document.getElementById("projectile");
      cannonImage = document.getElementById("cannon");
      $(document).on("keydown", handleKeyDown);
      $(document).on("keyup", handleKeyUp);
      firstTimeSetup = false;
      //start game
      setInterval(main, 1000 / frameRate);
    }

    // Create walls - do not delete or modify this code
    createPlatform(-50, -50, canvas.width + 100, 50); // top wall
    createPlatform(-50, canvas.height - 10, canvas.width + 100, 200, "navy"); // bottom wall
    createPlatform(-50, -50, 50, canvas.height + 500); // left wall
    createPlatform(canvas.width, -50, 50, canvas.height + 100); // right wall

    //////////////////////////////////
    // ONLY CHANGE BELOW THIS POINT //
    //////////////////////////////////

    // TODO 1 - Enable the Grid
    toggleGrid();


    // TODO 2 - Create Platforms
createPlatform(300, 500, 20, 20);
createPlatform(200, 600, 50, 50);
createPlatform(100, 700, 30, 30);
createPlatform(400, 400, 20, 20);
createPlatform(500, 450, 10, 20 );
createPlatform(700, 400, 20, 20);
createPlatform(800, 300, 5, 5);
createPlatform(900, 200, 20, 20);
createPlatform(1000, 250, 15, 15);
createPlatform(1200, 200, 20, 20);
createPlatform(1300, 100, 8, 8);


    // TODO 3 - Create Collectables

createCollectable("steve", 1300, 50, 0.5, 0.7);
createCollectable("steve", 200, 550, 0.5, 0.7);
createCollectable("steve", 700, 350, 0.5, 0.7);
    
    // TODO 4 - Create Cannons
createCannon("top", 200, 1500);
createCannon("right", 300, 1000 );
createCannon("right", 800, 1000 );
createCannon("top", 900, 1500); 
    //////////////////////////////////
    // ONLY CHANGE ABOVE THIS POINT //
    //////////////////////////////////
  }

  registerSetup(setup);
});
