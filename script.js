// API
const url = "https://jsonplaceholder.typicode.com/users";

// Elements
let usersContainer = document.getElementById("users-container");

// Getting users
async function getUsers() {
  const users = await fetch(url).then((response) => response.json());

  users.forEach((user) => {
    const address = user.address;
    const formattedAddress = `${address.suite}, ${address.street}, ${address.city}`;

    const html = `
        <button class="card">
            <p class="user-name">${user.name}</p>
            <div class="user-info">
                <p class="username">@${user.username}</p>
                <p><span><i class="fa-regular fa-envelope"></i></span>${
                  user.email
                }</p>
                <p><span><i class="fa-solid fa-phone"></i></span>${
                  user.phone.split(" ")[0]
                }</p>
                <p class="address"><span><i class="fa-solid fa-location-dot"></i></span>${formattedAddress}</p>
            </div>
            <div class="map-container hidden"></div>
        </button>
    `;

    usersContainer.insertAdjacentHTML("beforeend", html);
  });

  // Adding event listeners
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) =>
    card.addEventListener("click", () => {
      const user = users[i];
      const lat = user.address.geo.lat;
      const lng = user.address.geo.lng;

      const mapContainer = card.querySelector(".map-container");

      const isActive = card.classList.contains("active-card");

      document.querySelectorAll(".map-container").forEach((map) => {
        map.classList.add("hidden");
      });

      document.querySelectorAll(".active-card").forEach((c) => {
        c.classList.remove("active-card");
      });

      if (!isActive) {
        mapContainer.classList.remove("hidden");
        card.classList.add("active-card");

        if (!mapContainer.innerHTML) {
          mapContainer.innerHTML = `
          <iframe
            loading="lazy"
            id="map"
            src="https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed">
          </iframe>
          `;
        }
      }
    })
  );
}

getUsers();
