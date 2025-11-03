const unitNameInput = document.getElementById("unitName");
const addUnitBtn = document.getElementById("addUnitBtn");
const unitSelect = document.getElementById("unitSelect");
const jpInput = document.getElementById("jpInput");
const enInput = document.getElementById("enInput");
const addWordBtn = document.getElementById("addWordBtn");
const wordList = document.getElementById("wordList");

let units = JSON.parse(localStorage.getItem("units")) || {};

function saveUnits() {
  localStorage.setItem("units", JSON.stringify(units));
}

function updateUnitSelect() {
  unitSelect.innerHTML = "";
  Object.keys(units).forEach(unit => {
    const option = document.createElement("option");
    option.value = unit;
    option.textContent = unit;
    unitSelect.appendChild(option);
  });
}

function showWordList() {
  wordList.innerHTML = "";
  Object.keys(units).forEach(unit => {
    const div = document.createElement("div");
    div.innerHTML = `<h3>${unit}</h3>`;
    units[unit].forEach(word => {
      const p = document.createElement("p");
      p.textContent = `「${word.jp}」 → ${word.en}`;
      div.appendChild(p);
    });
    wordList.appendChild(div);
  });
}

addUnitBtn.addEventListener("click", () => {
  const unitName = unitNameInput.value.trim();
  if (!unitName) return alert("単元名を入力してください。");
  if (units[unitName]) return alert("この単元は既に存在します。");
  units[unitName] = [];
  saveUnits();
  updateUnitSelect();
  showWordList();
  unitNameInput.value = "";
});

addWordBtn.addEventListener("click", () => {
  const unit = unitSelect.value;
  const jp = jpInput.value.trim();
  const en = enInput.value.trim();
  if (!unit) return alert("単元を選択してください。");
  if (!jp || !en) return alert("日本語と英語を入力してください。");

  units[unit].push({ jp, en });
  saveUnits();
  showWordList();
  jpInput.value = "";
  enInput.value = "";
});

updateUnitSelect();
showWordList();