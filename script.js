const button = document.querySelector("#button");
const taskInput = document.querySelector("#taskInput");
const taskList = document.querySelector("#taskList");

// Add task
button.addEventListener("click", addTask);
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }
  const li = document.createElement("li");
  li.textContent = taskText;

  // remove button
  const remBtn = document.createElement("button");
  remBtn.textContent = "Remove";
  remBtn.classList.add("remove");
  remBtn.addEventListener("click", rem);
  function rem() {
    li.remove();
  }
  li.appendChild(remBtn);
  taskList.appendChild(li);

  taskInput.value = "";
}
