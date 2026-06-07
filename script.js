function generateScrambles() {
  const input = document.getElementById("wordInput").value.trim();
  const resultsDiv = document.getElementById("results");

  resultsDiv.innerHTML = "";

  if (input === "") {
    resultsDiv.innerHTML = "<p>Bitte gib zuerst ein Wort ein.</p>";
    return;
  }

  const results = new Set();
  let attempts = 0;

  const selectedCount = Number(document.getElementById("countSelect").value);

while (results.size < selectedCount && attempts < selectedCount * 20) {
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
    item.innerText = result;

    resultsDiv.appendChild(item);
  });
}