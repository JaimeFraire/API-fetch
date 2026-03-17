// API
const url = "https://dummyjson.com/users";

// Elements
let usersContainer = document.getElementById("users-container");
const searchIn = document.getElementById("search");
const pageSelector = document.getElementById("page-selector");

let allUsers = [];
let filteredUsers = [];

let currentPage = 1;
let usersPerPage = 6;

// Getting users
async function getUsers() {
  const data = await fetch(url).then((response) => response.json());
  allUsers = data.users;
  filteredUsers = allUsers;

  renderUsers(filteredUsers);
}

function renderUsers(users) {
  usersContainer.innerHTML = "";

  const start = (currentPage - 1) * usersPerPage;
  const end = start + usersPerPage;
  const usersToShow = users.slice(start, end);

  usersToShow.forEach((user) => {
    const address = user.address;
    const formattedAddress = `${address.address}, ${address.state}, ${address.city}, ${address.country}`;

    const html = `
        <button class="card">
            <p class="user-name">${user.firstName} ${user.lastName}</p>
            <div class="user-info">
                <p class="username">@${user.username}</p>
                <p><span><i class="fa-regular fa-envelope"></i></span>${user.email}</p>
                <p><span><i class="fa-solid fa-phone"></i></span>${user.phone}</p>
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
      const user = allUsers[i];
      const lat = user.address.coordinates.lat;
      const lng = user.address.coordinates.lng;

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

  pagination(users);
}

function pagination(users) {
  pageSelector.innerHTML = "";

  const totalPages = Math.ceil(users.length / usersPerPage);

  for (let i = 1; i <= totalPages; i++) {
    const button = document.createElement("button");
    button.textContent = i;

    if (i === currentPage) {
      button.classList.add("active-page");
    }

    button.addEventListener("click", () => {
      currentPage = i;
      renderUsers(users);
    });

    pageSelector.appendChild(button);
  }
}

searchIn.addEventListener("input", (e) => {
  e.preventDefault();
  const value = searchIn.value.toLowerCase();

  filteredUsers = allUsers.filter(
    (user) =>
      user.firstName.toLowerCase().includes(value) ||
      user.lastName.toLowerCase().includes(value) ||
      user.email.toLowerCase().includes(value) ||
      user.username.toLowerCase().includes(value)
  );

  renderUsers(filteredUsers);
});

getUsers();
