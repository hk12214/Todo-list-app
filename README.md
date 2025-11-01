# 📝 Simple Todo List App

This is a **Simple Todo List Application** built using **HTML, CSS, and JavaScript**.  
It allows users to **add and remove tasks** dynamically in the browser.  
This project demonstrates the use of basic DOM manipulation and event handling in JavaScript.

---

## 🚀 Features

✅ Add new tasks  
✅ Remove tasks by clicking the **Remove** button  
✅ Input validation to prevent adding empty tasks  
✅ Real-time updates without reloading the page

---

## 🚀 How to Run

1. Download or clone this repository.
2. Open `index.html` in your browser.
3. Start adding your tasks!

## 💻 How It Works

1. The user types a task into the input field.
2. Clicking the **Add Task** button creates a new list item (`<li>`) and displays it.
3. Each task includes a **Remove** button — clicking it deletes that task from the list.

---

## 🧠 Code Explanation

**Key JavaScript Features Used:**

- `document.querySelector()` – selects elements from the HTML.
- `addEventListener()` – listens for user actions like clicks.
- `createElement()` – creates new HTML elements dynamically.
- `appendChild()` – adds elements to the DOM.
- `remove()` – deletes a task when the Remove button is clicked.

**Core Functions:**

```javascript
function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;

  const remBtn = document.createElement("button");
  remBtn.textContent = "Remove";
  remBtn.addEventListener("click", () => li.remove());

  li.appendChild(remBtn);
  taskList.appendChild(li);
  taskInput.value = "";
}
```
