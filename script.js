
const form = document.getElementById('task-form');
const input = document.getElementById('task-input');
const pendingList = document.getElementById('pending-tasks');
const completedList = document.getElementById('completed-tasks');



let tasks = [];

document.addEventListener('DOMContentLoaded', () => {
  const saved = localStorage.getItem('todoTasks');
  if (saved) {
    tasks = JSON.parse(saved);
    renderTasks();
  }
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const text = input.value.trim();
  if (text !== '') {
    const newTask = {
      id: Date.now(),
      text,
      completed: false
    };
    tasks.push(newTask);
    saveAndRender();
    input.value = '';
  }
});

function renderTasks() {

  pendingList.innerHTML = '';
  completedList.innerHTML = '';

  tasks.forEach(task => {
    const li = document.createElement('li');
    li.className = 'task-item';

    const span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;
    span.setAttribute('contenteditable', true);

    span.addEventListener('blur', () => {
      task.text = span.textContent.trim();
      saveTasks();
    });

    const actions = document.createElement('div');
    actions.className = 'task-actions';

    const completeBtn = document.createElement('button');
    completeBtn.textContent = task.completed ? 'Undo' : 'Complete';
    completeBtn.className = 'complete-btn';
    completeBtn.addEventListener('click', () => {
      task.completed = !task.completed;
      saveAndRender();
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.className = 'delete-btn';
    deleteBtn.addEventListener('click', () => {
      tasks = tasks.filter(t => t.id !== task.id);
      saveAndRender();
    });

    actions.appendChild(completeBtn);
    actions.appendChild(deleteBtn);

    li.appendChild(span);
    li.appendChild(actions);

  
    if (task.completed) {
      completedList.appendChild(li);
    } else {
      pendingList.appendChild(li);
    }
  });
}

function saveTasks() {
  localStorage.setItem('todoTasks', JSON.stringify(tasks));
}


function saveAndRender() {
  saveTasks();
  renderTasks();
}
