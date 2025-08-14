const addTaskBtn = document.getElementById('addTask');
const taskTitleInput = document.getElementById('taskTitle');
const taskList = document.getElementById('taskList');

let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Load saved tasks on page load
window.onload = () => {
  tasks.forEach(task => renderTask(task));
};

addTaskBtn.addEventListener('click', () => {
  const taskText = taskTitleInput.value.trim();
  if (taskText === "") {
    alert("Please enter a task");
    return;
  }

  const newTask = { text: taskText, completed: false };
  tasks.push(newTask);
  saveTasks();
  renderTask(newTask);
  taskTitleInput.value = "";
});

function renderTask(task) {
  const li = document.createElement('li');
  li.className = 'task-item';
  if (task.completed) li.classList.add('completed');

  li.innerHTML = `
    <span>${task.text}</span>
    <div>
      <button class="complete-btn">✔</button>
      <button class="delete-btn">✖</button>
    </div>
  `;

  // Mark as completed
  li.querySelector('.complete-btn').addEventListener('click', () => {
    task.completed = !task.completed;
    li.classList.toggle('completed');
    saveTasks();
  });

  // Delete task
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
