const input = document.querySelector("#input");
const button = document.getElementById("btn");
const tasks = document.querySelector(".tasks");

button.addEventListener("click", () => {

  const value = input.value.trim();

  if (value === "") {
    alert("You must add a task to proceed");
    return;
  }
  const userInput = document.createElement("li");
  const deleteBtn = document.createElement("button");

  userInput.textContent = value;
  deleteBtn.textContent = "Delete task";

  userInput.appendChild(deleteBtn);
  tasks.appendChild(userInput);

  input.value = "";

  deleteBtn.addEventListener("click", () => {
    userInput.remove();
  
  });

});
