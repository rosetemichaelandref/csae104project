
const screens = document.querySelectorAll(".screen");

// Show Screen
function show(id) {
  screens.forEach((screen) => {
    screen.classList.toggle(
      "hidden",
      screen.id !== id
    );
  });
}

// Splash Screen
setTimeout(() => {
  show("login");
}, 2000);


// Navigation
document.addEventListener("click", (e) => {
  const id = e.target.id;

  if (id === "toLogin") {
    e.preventDefault();
    show("login");
  }

  if (id === "toRegister") {
    e.preventDefault();
    show("register");
  }

  if (id === "logout") {
    show("login");
    document.getElementById("logForm").reset();
    document.getElementById("logMsg").textContent = "";
  }
});


// Register
document.getElementById("regForm").addEventListener(
  "submit",
  (e) => {
    e.preventDefault();

    const name = e.target.elements.name.value.trim();
    const email = e.target.elements.email.value.trim();
    const password = e.target.elements.password.value;

    const msg = document.getElementById("regMsg");

    if (password.length < 6) {
      msg.textContent =
        "Password must be at least 6 characters.";
      return;
    }

    // Demo only: stores account locally
    localStorage.setItem("user", JSON.stringify({
      name,
      email,
      password
    }));

    msg.style.color = "green";
    msg.textContent =
      "Account created successfully!";

    setTimeout(() => {
      show("login");
      document.getElementById("regForm").reset();
      msg.textContent = "";
      msg.style.color = "";
    }, 1000);
  }
);


// Login
document.getElementById("logForm").addEventListener(
  "submit",
  (e) => {
    e.preventDefault();

    const email = e.target.elements.email.value.trim();
    const password = e.target.elements.password.value;

    const msg = document.getElementById("logMsg");

    const user = JSON.parse(
      localStorage.getItem("user") || "null"
    );

    if (
      user &&
      user.email === email &&
      user.password === password
    ) {

      document.getElementById("welcomeText").textContent =
        "Welcome, " + user.name + "!";

      msg.textContent = "";

      show("home");

    } else {
      msg.textContent =
        "Invalid email or password.";
    }
  }
);


// Dark Mode
const themeToggle =
  document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {

  const html = document.documentElement;

  const isDark = html.dataset.theme === "dark";

  html.dataset.theme = isDark ? "light" : "dark";

  themeToggle.textContent =
    isDark ? "Dark" : "Light";

});
