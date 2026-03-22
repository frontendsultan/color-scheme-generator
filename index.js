const nav = document.getElementById("nav");
const colorSelector = document.getElementById("color-selector");
const schemeSelector = document.getElementById("scheme-selector");
const colors = document.getElementById("colors");
const getColorScheme = document.getElementById("get-color-scheme");

// import { colorScheme } from "./data.js"
// console.log(colorScheme.colors.map(color => color.hex.value))
const selection = {
  color: "0000ff",
  scheme: "triad",
};

nav.addEventListener("change", function (e) {
  if (e.target.dataset.color) {
    selection.color = colorSelector.value.slice(1);
  } else if (e.target.dataset.scheme) {
    selection.scheme = schemeSelector.value.toLowerCase();
  } else {
    console.log("none");
  }
});

getColorScheme.addEventListener("click", function () {
    colors.innerHTML = "";
  fetchColorScheme(selection.color, selection.scheme);
  console.log(selection)
});

function fetchColorScheme(fetchedColor, fetchedScheme) {
    let colorsArray = [];
  fetch(
    `https://www.thecolorapi.com/scheme?hex=${fetchedColor}&mode=${fetchedScheme}&count=5`,
  )
    .then((res) => res.json())
    .then((data) =>
      data.colors.map((color) => {
        colorsArray.push(color.hex.value);
        renderColorScheme(colorsArray);
      }).join("")
    );
}

function renderColorScheme(colorsArr) {
  colors.innerHTML = colorsArr.map((color) => {
    return `<div class="color">
          <div class="color-slab" style="background-color:${color}"></div>
          <div class="color-code">${color}</div>
        </div>`;
  }).join("")
}

