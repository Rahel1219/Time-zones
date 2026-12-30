function updateTime() {
  let ethioElement = document.querySelector("#ethio");
  let ethioElementDate = ethioElement.querySelector(".date");
  ethioElementDate.innerHTML = `<small>${moment().format("MMMM Do YYYY")}</small>`;
  let ethioElementTime = ethioElement.querySelector(".time");

  const now = moment().tz("Africa/Addis_Ababa");
  const time = now.format("h:mm:ss");
  const period = now.format("A"); // or "a" for am/pm
  ethioElementTime.innerHTML = `${time} <small>${period}</small>`;

  let nigeriaElement = document.querySelector("#nigeria");
  let nigeriaElementDate = nigeriaElement.querySelector(".date");
  nigeriaElementDate.innerHTML = `<small>${moment().format("MMMM Do YYYY")}</small>`;
  let nigeriaElementTime = nigeriaElement.querySelector(".time");
  const nowNigeria = moment().tz("Africa/Abidjan");
  const timeNigeria = nowNigeria.format("h:mm:ss");
  const periodNigeria = nowNigeria.format("A"); // or "a" for am/pm

  nigeriaElementTime.innerHTML = `${timeNigeria} <small>${periodNigeria}</small>`;

  let sudanElement = document.querySelector("#sudan");
  let sudanElementDate = sudanElement.querySelector(".date");
  sudanElementDate.innerHTML = `<small>${moment().format("MMMM Do YYYY")}</small>`;
  let sudanElementTime = sudanElement.querySelector(".time");
  const nowSudan = moment().tz("Africa/Khartoum");
  const timeSudan = nowSudan.format("h:mm:ss");
  const periodSudan = nowSudan.format("A"); // or "a" for am/pm

  sudanElementTime.innerHTML = `${timeSudan} <small>${periodSudan}</small>`;
}

updateTime();
setInterval(updateTime, 1000);

const citySelect = document.querySelector("#city-select");
const zoneToElementId = {
  "Africa/Addis_Ababa": "#ethio",
  "Africa/Abidjan": "#nigeria",
  "Africa/Khartoum": "#sudan",
};

function updateCityVisibility(selectedValue) {
  const targetSelector = zoneToElementId[selectedValue];
  const elements = ["#ethio", "#nigeria", "#sudan"].map((sel) =>
    document.querySelector(sel)
  );

  elements.forEach((el) => {
    if (!el) return;
    if (selectedValue === "all" || !targetSelector) {
      el.style.display = "";
    } else {
      el.style.display = `#${el.id}` === targetSelector ? "" : "none";
    }
  });
}

if (citySelect) {
  citySelect.addEventListener("change", (event) => {
    updateCityVisibility(event.target.value);
  });
}