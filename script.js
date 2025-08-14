const addTaskBtn = document.getElementById('addTask');
const taskTitleInput = document.getElementById('taskTitle');
const taskDateInput = document.getElementById('taskDate');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Load saved tasks
window.onload = () => {
  tasks.forEach(task => renderTask(task));
};

addTaskBtn.addEventListener('click', () => {
  const taskText = taskTitleInput.value.trim();
  const taskDate = taskDateInput.value;

  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const newTask = { text: taskText, date: taskDate, completed: false };
  tasks.push(newTask);
  saveTasks();
  renderTask(newTask);

  taskTitleInput.value = "";
  taskDateInput.value = "";
});

function renderTask(task) {
  const li = document.createElement('li');
  li.className = 'task-item';
  if (task.completed) li.classList.add('completed');

  const dueDateText = task.date ? formatDate(task.date) : "No due date";
  const isOverdue = task.date && !task.completed && new Date(task.date) < new Date();

  li.innerHTML = `
    <div>
      <span>${task.text}</span>
      <div class="task-date ${isOverdue ? 'overdue' : ''}">${dueDateText}</div>
    </div>
    <div>
      <button class="complete-btn">✔</button>
      <button class="delete-btn">✖</button>
    </div>
  `;

  li.querySelector('.complete-btn').addEventListener('click', () => {
    task.completed = !task.completed;
    li.classList.toggle('completed');
    saveTasks();
  });

  li.querySelector('.delete-btn').addEventListener('click', () => {
    tasks = tasks.filter(t => t !== task);
    li.remove();
    saveTasks();
  });

  taskList.appendChild(li);
}

function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function formatDate(dateString) {
  const options = { year: 'numeric', month: 'short', day: 'numeric' };
  return new Date(dateString).toLocaleDateString(undefined, options);
}
