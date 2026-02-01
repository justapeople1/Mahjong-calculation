  const circle = document.getElementById("circle");
  const circle_value = circle.value;

  const game = document.getElementById("game");
  const game_value = game.value;

  const pos = document.getElementById("pos");
  const pos_value = pos.value;

  pos.addEventListener('change', function() {
    console.log('Selected value:', pos.value);
  });
