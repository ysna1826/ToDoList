const inputtt = document.getElementById("inputt");
const inbutton = document.getElementById("button");
const todo = document.getElementById("to-do");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

RenderTasks();

inbutton.addEventListener("click", () => {
  const task_text = inputtt.value.trim();
  if (task_text === "") return;

  const neww = {
    id: Date.now(),
    text: task_text,
    completed: false,
  };

  tasks.push(neww);
  Savetasks();
  inputtt.value = "";
  RenderTasks();
});

function RenderTasks() {
  todo.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.text;

    if (task.completed) {
      li.classList.add("completed");
    }

    const actions = document.createElement("div");
    actions.classList.add("action-buttons");

    const completeBtn = document.createElement("button");
    completeBtn.textContent = task.completed ? "Undo" : "Done";
    completeBtn.style.background = "#28a745";
    completeBtn.style.color = "white";
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      Savetasks();
      RenderTasks();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.background = "#dc3545";
    deleteBtn.style.color = "white";
    deleteBtn.onclick = () => {
      tasks = tasks.filter((t) => t.id !== task.id);
      Savetasks();
      RenderTasks();
    };

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);
    li.appendChild(actions);
    todo.appendChild(li);
  });
}

function Savetasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
