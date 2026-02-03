(function () {
  const API_URL = "https://jsonplaceholder.typicode.com/users";

  const usersContainer = document.getElementById("usersContainer");
  const searchInput = document.getElementById("searchInput");
  const message = document.getElementById("message");

  let users = [];

  function showMessage(text) {
    message.textContent = text;
  }

  async function fetchUsers() {
    showMessage("Loading...");
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("API Error");
      }

      const data = await response.json();

      users = data.map((user) => ({
        ...user,
        status: "Active"
      }));

      showMessage("");
      renderUsers(users);
    } catch (error) {
      showMessage("Something went wrong. Please try again later.");
    }
  }

  function renderUsers(usersList) {
    usersContainer.innerHTML = "";

    if (usersList.length === 0) {
      showMessage("No users found");
      return;
    }

    showMessage("");

    usersList.forEach((user) => {
      const card = document.createElement("div");
      card.className = "user-card";

      const name = document.createElement("p");
      name.textContent = user.name;
      name.className = "user-name";
      if (user.status === "Inactive") {
        name.classList.add("inactive");
      }

      const email = document.createElement("p");
      email.textContent = user.email;

      const city = document.createElement("p");
      city.textContent = user.address.city;

      const button = document.createElement("button");
      button.textContent =
        user.status === "Active" ? "Deactivate" : "Activate";

            button.addEventListener("click", function () {
                toggleStatus(user.id);
            });

      card.appendChild(name);
      card.appendChild(email);
      card.appendChild(city);
      card.appendChild(button);

      usersContainer.appendChild(card);
    });
  }

  function toggleStatus(userId) {
    users = users.map((user) =>
      user.id === userId
        ? {
            ...user,
            status: user.status === "Active" ? "Inactive" : "Active"
          }
        : user
    );

    applySearchFilter();
  }

  function applySearchFilter() {
    const searchText = searchInput.value.toLowerCase();

    const filteredUsers = users.filter((user) =>
      user.name.toLowerCase().includes(searchText)
    );

    renderUsers(filteredUsers);
  }

  searchInput.addEventListener("keyup", applySearchFilter);

  fetchUsers();
})();
