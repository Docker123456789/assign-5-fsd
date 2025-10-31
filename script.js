const apiBase = "http://localhost:5000/api/users";

// ---------- Home Page ----------
if (window.location.pathname.includes("index.html")) {
  const userContainer = document.getElementById("userContainer");
  const modal = document.getElementById("modal");
  const addUserBtn = document.getElementById("addUserBtn");
  const createUserBtn = document.getElementById("createUserBtn");

  const fetchUsers = async () => {
    const res = await fetch(apiBase);
    const users = await res.json();
    userContainer.innerHTML = "";
    users.forEach(user => {
      userContainer.innerHTML += `
        <div class="user-card">
          <img src="${user.avatar}" alt="${user.name}">
          <h3>${user.name}</h3>
          <p>${user.email}</p>
          <a href="profile.html?id=${user._id}">View Profile</a>
        </div>
      `;
    });
  };

  addUserBtn.onclick = () => (modal.style.display = "flex");
  document.querySelector(".close").onclick = () => (modal.style.display = "none");

  createUserBtn.onclick = async () => {
    const newUser = {
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      password: document.getElementById("password").value,
      bio: document.getElementById("bio").value,
      contact: document.getElementById("contact").value,
    };
    await fetch(apiBase, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });
    modal.style.display = "none";
    fetchUsers();
  };

  fetchUsers();
}

// ---------- Profile Page ----------
if (window.location.pathname.includes("profile.html")) {
  const id = new URLSearchParams(window.location.search).get("id");

  const loadProfile = async () => {
    const res = await fetch(`${apiBase}/${id}`);
    const user = await res.json();
    document.getElementById("avatar").src = user.avatar;
    document.getElementById("name").innerText = user.name;
    document.getElementById("email").innerText = user.email;
    document.getElementById("bio").innerText = user.bio || "No bio provided.";
    document.getElementById("contact").innerText = user.contact || "No contact info.";
  };

  document.getElementById("deleteBtn").onclick = async () => {
    await fetch(`${apiBase}/${id}`, { method: "DELETE" });
    alert("User deleted successfully!");
    window.location.href = "index.html";
  };

  loadProfile();
}
