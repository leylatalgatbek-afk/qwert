const results = document.querySelector("#results");
const status = document.querySelector("#status");
const search = document.querySelector("#search");

let users = [];

async function getUsers() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    const data = await response.json();
    users = data;

    status.textContent = `${users.length} users found`;
    showUsers(users);
  } catch (error) {
    status.textContent =
      "Could not load users. Check your internet connection and try again.";
  }
}

function showUsers(list) {
  results.innerHTML = "";

  if (list.length === 0) {
    results.innerHTML = '<p class="empty">No users found.</p>';
    return;
  }

  list.forEach((user) => {
    results.innerHTML += `
      <article class="card">
        <div class="avatar">${user.name.toUpperCase()}</div>
        <h2>${user.name}</h2>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
      </article>
    `;
  });
}

search.addEventListener("input", () => {
  const value = search.value.toLowerCase().trim();

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(value),
  );

  status.textContent = `${filteredUsers.length} users found`;
  showUsers(filteredUsers);
});

getUsers();
