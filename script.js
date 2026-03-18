function signup() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let msg = document.getElementById("msg");

  if (email === "" || password === "") {
    msg.style.color = "red";
    msg.innerText = "Please fill all fields";
    return;
  }

  localStorage.setItem("email", email);
  localStorage.setItem("password", password);

  msg.style.color = "green";
  msg.innerText = "Signup successful!";

  setTimeout(() => {
    window.location.href = "login.html";
  }, 1000);
}

function login() {
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;
  let msg = document.getElementById("msg");

  let storedEmail = localStorage.getItem("email");
  let storedPassword = localStorage.getItem("password");

  if (email === storedEmail && password === storedPassword) {
    msg.style.color = "green";
    msg.innerText = "Login successful!";

    setTimeout(() => {
      window.location.href = "product.html";
    }, 1000);
  } else {
    msg.style.color = "red";
    msg.innerText = "Invalid email or password";
  }
}