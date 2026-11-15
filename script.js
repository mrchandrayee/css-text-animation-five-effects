document.getElementById("replay").addEventListener("click", () => {
  const animated = document.querySelectorAll(
    ".gradient-move, .rotate-in, .blur-reveal, .flicker, .flip3d"
  );

  animated.forEach((element) => {
    element.style.animation = "none";
    void element.offsetWidth;
    element.style.animation = "";
  });
});
