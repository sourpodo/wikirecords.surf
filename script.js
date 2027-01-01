document.getElementById("pick").onclick = function () {
  var items = document.querySelectorAll("#drawer li:not(.picked)");

  if (items.length === 0) {
    document.getElementById("result").textContent = "서랍이 비었습니다.";
    return;
  }

  var chosen = items[Math.floor(Math.random() * items.length)];
  document.getElementById("result").textContent = "→ " + chosen.querySelector("a").textContent;
};