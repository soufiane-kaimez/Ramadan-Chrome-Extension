// 1. Create a single, reusable function to fetch and display the Dua
const apiKey = "r9bk9I7gr15zvZSzJWPXbD0PC5heoj3hfSQo6Xu7mG0HA45k";
const lat = "33.5731";
const lon = "7.5898";
const method = "21";
const school = "1";
function fetchPrayerTimes() {
  fetch(
    `https://islamicapi.com/api/v1/prayer-time/?lat=${lat}&lon=${lon}&method=${method}&school=${school}&api_key=${apiKey}`,
  )
    .then((response) => response.json())
    .then((data) => {
      console.log("Prayer Times:", data);
      if (data.status === "success") {
        console.log("Fajr:", data.data.times.Fajr);
        console.log("Dhuhr:", data.data.times.Dhuhr);
        console.log("Asr:", data.data.times.Asr);
        console.log("Maghrib:", data.data.times.Maghrib);
        console.log("Isha:", data.data.times.Isha);
        addPrayerTimes(data);
        startPrayerCountdown(data);
      }
    })
    .catch((error) => {
      console.error("Error:", error);
    });
}
function addPrayerTimes(data) {
  console.log("add prayertimesss");
  document.getElementById("fajr").textContent = data.data.times.Fajr + " AM";
  document.getElementById("Dhuhr").textContent = data.data.times.Dhuhr + " PM";
  document.getElementById("Asr").textContent = data.data.times.Asr + " PM";
  document.getElementById("Maghrib").textContent =
    data.data.times.Maghrib + " PM";
  document.getElementById("Isha").textContent = data.data.times.Isha + " PM";
}
// 2. Wait for the popup HTML to fully load before trying to grab DOM elements
document.addEventListener("DOMContentLoaded", () => {
  // This replaces "whenLoadPage" - it fires immediately when you open the extension
  fetchPrayerTimes();

  // 3. Attach your click listener safely (Change "my_clickable_card" to your actual HTML ID)
  const clickableCard = document.getElementById("card_link");

  if (clickableCard) {
    clickableCard.addEventListener("click", () => {
      console.log("This link is clicked !!!!!");
      fetchRandomDua(); // Fetch a new random Dua on click
    });
  } else {
    console.error("Could not find the clickable element. Check your HTML ID!");
  }
});
// Example of the format your API likely returns:
// const apiPrayerTimes = { Fajr: "05:30", Dhuhr: "13:15", Asr: "16:45", Maghrib: "19:20", Isha: "20:45" };

// Store the interval globally so we can clear it if the data refreshes,
// preventing multiple timers from running at the same time and glitching.
let countdownInterval;

function startPrayerCountdown(data) {
  if (countdownInterval) clearInterval(countdownInterval);

  const prayerNames = ["Fajr", "Dhuhr", "Asr", "Maghrib", "Isha"];
  const times = data.data.times;

  countdownInterval = setInterval(() => {
    const now = new Date();
    let nextPrayerName = null;
    let nextPrayerTime = null;
    let nextPrayerString = null; // 1. ADD THIS: A variable to hold the actual time text

    for (const prayer of prayerNames) {
      const timeString = times[prayer];
      if (!timeString) continue;

      const [hours, minutes] = timeString.split(":");
      const prayerDate = new Date();
      prayerDate.setHours(parseInt(hours), parseInt(minutes), 0, 0);

      if (prayerDate > now) {
        nextPrayerName = prayer;
        nextPrayerTime = prayerDate;
        nextPrayerString = timeString; // 2. ADD THIS: Capture the exact time (e.g., "16:45")
        break;
      }
    }

    if (!nextPrayerName) {
      nextPrayerName = "Fajr";
      nextPrayerString = times["Fajr"]; // 3. ADD THIS: Capture Fajr's time for the wrap-around

      const [hours, minutes] = times["Fajr"].split(":");
      nextPrayerTime = new Date();
      nextPrayerTime.setDate(nextPrayerTime.getDate() + 1);
      nextPrayerTime.setHours(parseInt(hours), parseInt(minutes), 0, 0);
    }

    const diffMs = nextPrayerTime - now;
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffMinutes = Math.floor((diffMs % (1000 * 60 * 60)) / (1000 * 60));
    const diffSeconds = Math.floor((diffMs % (1000 * 60)) / 1000);

    const formattedTime =
      String(diffHours).padStart(2, "0") +
      ":" +
      String(diffMinutes).padStart(2, "0") +
      ":" +
      String(diffSeconds).padStart(2, "0");

    const nameElement = document.getElementById("next_prayer_name");
    const timeElement = document.getElementById("time_left");
    const exactTimeElement = document.getElementById("next_prayer_exact_time"); // 4. ADD THIS

    if (nameElement) nameElement.textContent = `Next: ${nextPrayerName}`;
    if (timeElement) timeElement.textContent = formattedTime;

    // 5. ADD THIS: Update your new HTML element
    if (exactTimeElement) exactTimeElement.textContent = nextPrayerString;
  }, 1000);
}
