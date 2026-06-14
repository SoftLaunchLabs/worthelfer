function generateScrambles() {
  let input = document.getElementById("wordInput").value.trim();
  const resultsDiv = document.getElementById("results");

  if (input !== input.toUpperCase()) {
    input = input.toLowerCase();
  }

  resultsDiv.innerHTML = "";

  if (input === "") {
    resultsDiv.innerHTML = "<p>Bitte gib zuerst ein Wort ein.</p>";
    return;
  }

  const uniqueLetters = new Set(input.split(""));

  if (uniqueLetters.size < 2) {
    resultsDiv.innerHTML = "<p>Bitte gib ein Wort mit mindestens zwei unterschiedlichen Buchstaben ein.</p>";
    return;
  }

  const selectedCount = Number(document.getElementById("countSelect").value);
  const results = new Set();
  let attempts = 0;

  while (results.size < selectedCount && attempts < selectedCount * 50) {
    const scrambled = input
      .split("")
      .sort(() => Math.random() - 0.5)
      .join("");

    if (scrambled !== input) {
      results.add(scrambled);
    }

    attempts++;
  }

  results.forEach(function(result) {
    const item = document.createElement("div");
    item.className = "result-item";

    const word = document.createElement("span");
    word.textContent = result;

    const button = document.createElement("button");
    button.textContent = "Kopieren";
    button.className = "copy-button";

    button.onclick = function() {
      navigator.clipboard.writeText(result);
      button.textContent = "Kopiert!";

      setTimeout(function() {
        button.textContent = "Kopieren";
      }, 1000);
    };

    item.appendChild(word);
    item.appendChild(button);
    resultsDiv.appendChild(item);
  });
}

function copyAllResults() {
  const items = document.querySelectorAll(".result-item span");

  let text = "";

  items.forEach(function(item) {
    text += item.textContent + "\n";
  });

  navigator.clipboard.writeText(text);
}

document.getElementById("wordInput").addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    generateScrambles();
  }
});

function resetTool() {
  document.getElementById("wordInput").value = "";
  document.getElementById("results").innerHTML = "";
}