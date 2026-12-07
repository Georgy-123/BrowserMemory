const STORAGE_KEY = "STORAGE_KEY"

const creatureNameInput = document.getElementById("nameInput");
const creaturePowerInput = document.getElementById("powerInput");
const saveBtn = document.getElementById("saveButton");
const loadBtn = document.getElementById("loadButton");
const clearBtn = document.getElementById("clearButton");
const message = document.getElementById("message");

function save() {
    const saveObject = {creatureName: creatureNameInput.value.trim(), creaturePower: creaturePowerInput.value.trim()};

    const jsonData = JSON.stringify(saveObject);

    localStorage.setItem(STORAGE_KEY, jsonData);
    message.textContent = "Data has been saved.";
}

function load() {
    const savedData = localStorage.getItem(STORAGE_KEY);

    if (savedData === null) {
        message.textContent = "No saved data found.";
        return;
    }

    const data = JSON.parse(savedData);

    creatureNameInput.value = data.creatureName;
    creaturePowerInput.value = data.creaturePower;
}

function clear() {
    localStorage.removeItem(STORAGE_KEY);
    creatureNameInput.value = "";
    creaturePowerInput.value = "";
    message.textContent = "Data has been cleared.";
}

saveBtn.addEventListener("click", save);
loadBtn.addEventListener("click", load);
clearBtn.addEventListener("click", clear);

load();