// API
const url = "https://jsonplaceholder.typicode.com/users";

// Elements
let usersContainer = document.getElementById("users-container");

// Getting users
async function getUsers() {
  const users = await fetch(url).then((response) => response.json());
  console.log(users);

  users.forEach((user) => {
    const address = user.address;
    const formattedAddress = `${address.suite}, ${address.street}, ${address.city}`;

    // HTML for every card
    const html = `
        <button class="card">
            <p class="user-name">${user.name}</p>
            <div class="user-info">
                <p>${user.username}</p>
                <p>${user.email}</p>
                <p>${user.phone}</p>
            </div>
            <p class="address">${formattedAddress}</p>
            <p>${address.geo.lat} ${address.geo.lng}</p>
        </button>
    `;

    usersContainer.insertAdjacentHTML("beforeend", html);
  });

  // Adding event listeners
  const cards = document.querySelectorAll(".card");
  cards.forEach((card, i) =>
    card.addEventListener("click", () =>
      console.log(`Card: ${users[i].name} ${i}`)
    )
  );
}

getUsers();
