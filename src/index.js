// Detect the visitor's local timezone using Moment Timezone
const currentTimeZone = moment.tz.guess();

function updateTime() {
  // --- Ethiopia (Addis Ababa) ---
  let ethioElement = document.querySelector("#ethio");
  let ethioElementDate = ethioElement.querySelector(".date");
  ethioElementDate.innerHTML = `<small>${moment().format("MMMM Do YYYY")}</small>`;
  let ethioElementTime = ethioElement.querySelector(".time");

  const now = moment().tz("Africa/Addis_Ababa");
  const time = now.format("h:mm:ss");
  const period = now.format("A"); // "A" = AM/PM, "a" = am/pm
  ethioElementTime.innerHTML = `${time} <small>${period}</small>`;

  // --- Nigeria (Abuja) ---
  let nigeriaElement = document.querySelector("#nigeria");
  let nigeriaElementDate = nigeriaElement.querySelector(".date");
  nigeriaElementDate.innerHTML = `<small>${moment().format("MMMM Do YYYY")}</small>`;
  let nigeriaElementTime = nigeriaElement.querySelector(".time");
  const nowNigeria = moment().tz("Africa/Abidjan");
  const timeNigeria = nowNigeria.format("h:mm:ss");
  const periodNigeria = nowNigeria.format("A"); // "A" = AM/PM, "a" = am/pm

  nigeriaElementTime.innerHTML = `${timeNigeria} <small>${periodNigeria}</small>`;

  // --- Sudan (Khartoum) ---
  let sudanElement = document.querySelector("#sudan");
  let sudanElementDate = sudanElement.querySelector(".date");
  sudanElementDate.innerHTML = `<small>${moment().format("MMMM Do YYYY")}</small>`;
  let sudanElementTime = sudanElement.querySelector(".time");
  const nowSudan = moment().tz("Africa/Khartoum");
  const timeSudan = nowSudan.format("h:mm:ss");
  const periodSudan = nowSudan.format("A"); // "A" = AM/PM, "a" = am/pm

  sudanElementTime.innerHTML = `${timeSudan} <small>${periodSudan}</small>`;
}

// Run once immediately so the page doesn't wait 1 second for the first tick
updateTime();
// Keep the three default city cards updated every second
setInterval(updateTime, 1000);

const citySelect = document.querySelector("#city-select");
const citiesElement = document.querySelector("#city-list");
const initialCitiesHTML = citiesElement.innerHTML;

// Maps dropdown option values to IANA timezone identifiers
const cityMap = {
  current: currentTimeZone,
  "Africa/Addis_Ababa": "Africa/Addis_Ababa",
  "Africa/Abidjan": "Africa/Abidjan",
  "Africa/Khartoum": "Africa/Khartoum",
};

// Maps timezones to flag-icons CSS classes (https://flagicons.lipis.dev/)
const flagMap = {
  "Africa/Addis_Ababa": "fi-et",
  "Africa/Abidjan": "fi-ng",
  "Africa/Lagos": "fi-ng",
  "Africa/Khartoum": "fi-sd",
};

// Track the active dropdown selection across interval ticks
let selectedValue = citySelect.value;

function renderClock() {
  // Restore all initial cards and let updateTime() populate their clocks
  if (selectedValue === "all") {
    citiesElement.innerHTML = initialCitiesHTML;
    updateTime();
    return;
  }

  const zone = cityMap[selectedValue];
  if (!zone) return;

  // Turn "Africa/Addis_Ababa" into "Addis Ababa" for display
  const name = zone.split("/").pop().replace("_", " ");
  const flag = flagMap[zone] ? ` <span class="fi ${flagMap[zone]}"></span>` : "";
  const now = moment().tz(zone);

  // Replace the list with a single card for the selected timezone
  citiesElement.innerHTML = `
    <div class="city">
      <div class="city-left">
        <h2>${name}${flag}</h2>
        <div class="date"><small>${now.format("MMMM Do YYYY")}</small></div>
      </div>
      <div class="time">${now.format("h:mm:ss")} <small>${now.format("A")}</small></div>
    </div>
    <a href="/" class="back-link">All Cities</a>
  `    
;
}

// Update the active selection whenever the user picks a different dropdown option
function updateCity(event) {
  selectedValue = event.target.value;
  renderClock();
}

citySelect.addEventListener("change", updateCity);
// Re-render the active view every second so selected/current-location clocks stay live
setInterval(renderClock, 1000);