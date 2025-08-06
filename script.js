const clearButton = document.querySelector(".clear-button");
const checkboxes = document.querySelectorAll(".box");
const soloCheck = document.querySelector(".solo-check");
const teamCheck = document.querySelector(".team-check");
const addDriver = document.querySelector(".add-driver");
const listLabel = document.querySelectorAll(".item__label");

const solo = [
  "Terminate violations",
  "Terminate red errors",
  "Put certifications",
  "Clean trip",
  "Profile forms",
  "Pick up and delivery notes",
  "BOL date and time (with time zone)",
];

const team = [
  "Terminate violations",
  "Terminate red errors",
  "Put certifications",
  "Clean trip",
  "Profile forms (shuold me identical)",
  "Login/Logout time (login shiuld be after logout)",
  "Login/Logout location and odometr",
];

const driver = [
  "Add new driver in Daily",
  "Send update in Team group",
  "Send update to driver",
  "Call and set-up",
  "Say driver to put certification",
  "Say driver to fill the profile forms",
  "Say how to send logs in inspection",
];

document.addEventListener("keydown", function (event) {
  if (event.key >= "1" && event.key <= "7") {
    const checkbox = document.querySelector(`input[name="${event.key}"]`);
    if (checkbox) {
      checkbox.checked = !checkbox.checked;
    }
  }
  if (event.key == "c") {
    checkboxes.forEach((box) => {
      box.checked = false;
    });
  }
});

clearButton.addEventListener("click", () => {
  checkboxes.forEach((box) => {
    box.checked = false;
  });
});

soloCheck.addEventListener("click", () => {
  listLabel.forEach((label, i) => {
    label.textContent = solo[i];
  });
});

teamCheck.addEventListener("click", () => {
  listLabel.forEach((label, i) => {
    label.textContent = team[i];
  });
});

addDriver.addEventListener("click", () => {
  listLabel.forEach((label, i) => {
    label.textContent = driver[i];
  });
});
