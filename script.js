const toggle = document.getElementById("toggle");
const reset = document.getElementById("reset");
const speed = document.getElementById("speed");
const speedValue = document.getElementById("speedValue");
const space = document.querySelector(".space");
const orbits = [...document.querySelectorAll(".orbit")];

let paused = false;
const baseDurations = [4, 7, 10, 15, 24, 32];

function applySpeed() {
  const multiplier = Number(speed.value);
  orbits.forEach((orbit, index) => {
    orbit.style.animationDuration = `${baseDurations[index] / multiplier}s`;
  });
  speedValue.textContent = `${multiplier.toFixed(1)}×`;
}

toggle.addEventListener("click", () => {
  paused = !paused;
  space.classList.toggle("paused", paused);
  toggle.textContent = paused ? "تشغيل الحركة" : "إيقاف الحركة";
});

speed.addEventListener("input", applySpeed);

reset.addEventListener("click", () => {
  paused = false;
  space.classList.remove("paused");
  toggle.textContent = "إيقاف الحركة";
  speed.value = "1";
  applySpeed();
  orbits.forEach(orbit => {
    orbit.style.animation = "none";
    void orbit.offsetWidth;
    orbit.style.animation = "";
  });
});

applySpeed();
