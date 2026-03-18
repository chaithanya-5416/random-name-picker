let names = [];

function addName() {
  let input = document.getElementById("nameInput");
  let name = input.value.trim();

  if (name === "" || names.includes(name)) {
    alert("Invalid or duplicate name!");
    return;
  }

  names.push(name);

  let li = document.createElement("li");
  li.textContent = name;

  let removeBtn = document.createElement("button");
  removeBtn.textContent = "❌";
  removeBtn.onclick = function () {
    names = names.filter(n => n !== name);
    li.remove();
    updateButtonState();
  };

  li.appendChild(removeBtn);
  document.getElementById("nameList").appendChild(li);

  input.value = "";
  updateButtonState();
}

function pickName() {
  if (names.length === 0) return;

  let result = document.getElementById("result");
  result.textContent = "Picking... 🎲";

  setTimeout(() => {
    let randomIndex = Math.floor(Math.random() * names.length);
    let winner = names[randomIndex];

    result.innerHTML = "<span id='winner'>🎉 " + winner + "</span>";

    document.body.classList.add("winner-bg");

    setTimeout(() => {
      document.body.classList.remove("winner-bg");
    }, 2000);

  }, 1500);
}

function clearAll() {
  names = [];
  document.getElementById("nameList").innerHTML = "";
  document.getElementById("result").textContent = "No winner yet";
  updateButtonState();
}

function updateButtonState() {
  document.getElementById("pickBtn").disabled = names.length === 0;
}

/* Enter key support */
document.getElementById("nameInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addName();
  }
});
