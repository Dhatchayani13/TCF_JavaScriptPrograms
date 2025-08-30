function showWelcome() {
  const name = document.getElementById("nameInput").value;
  const messageElement = document.getElementById("message");

  if (name.trim() === "") {
    messageElement.textContent = "Please enter your name.";
  } else {
    messageElement.textContent = "Welcome, " + name + "!";
  }
}
