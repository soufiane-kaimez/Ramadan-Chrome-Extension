// 1. Create a single, reusable function to fetch and display the Dua
function fetchRandomDua() {
  let randomDua = Math.floor(Math.random() * 38) + 1;
  
  fetch(`https://dua-dhikr.vercel.app/categories/daily-dua/${randomDua}`)
    .then((response) => response.json())
    .then((result) => {
      // Optional: Add a safety check just in case the API changes or returns empty
      if (result && result.data && result.data.arabic) {
        const arabicText = result.data.arabic;
        console.log("Fetched Arabic Text:", arabicText);
        
        document.getElementById("card_content").textContent = arabicText;
        document.getElementById("card_content_folded").textContent = arabicText;
      } else {
        console.error("Could not find arabic text in response:", result);
      }
    })
    .catch((error) => console.error("Error:", error));
}

// 2. Wait for the popup HTML to fully load before trying to grab DOM elements
document.addEventListener('DOMContentLoaded', () => {
  
  // This replaces "whenLoadPage" - it fires immediately when you open the extension
  fetchRandomDua();
  
  // 3. Attach your click listener safely (Change "my_clickable_card" to your actual HTML ID)
  const clickableCard = document.getElementById("card_link"); 
  
  if (clickableCard) {
    clickableCard.addEventListener('click', () => {
      console.log("This link is clicked !!!!!");
      fetchRandomDua(); // Fetch a new random Dua on click
    });
  } else {
    console.error("Could not find the clickable element. Check your HTML ID!");
  }
});
// const unlockWebsite = (host) => {
//     const container = document.getElementById(host)
//     container.remove();
// }

// const siteElement = (host) => {
//     const element = document.createElement("li");
//     element.id = host;
//     element.innerHTML = `
//     <div class="title-container">
//         <h2>${host}</h2>
//     </div>

//     <div class="trailing">
//       <button>remove</button>
//     </div>
//     `;

//     element.querySelector("button").addEventListener("click", () => unlockWebsite(host))
//     return element;
// }

// const printSiteElement = () => {
//     const sites = ['facebook.com', 'instagram.com'];
//     sites.forEach((site) => {
//         document.querySelector(".blocked-sits").appendChild(siteElement(site));
//     })
// };

// window.addEventListener('load', () => printSiteElement())
