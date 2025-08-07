// DOM Elements
const taskForm = document.getElementById('task-form');
const tasksContainer = document.getElementById('tasks');

// array Storage for tasks
let tasks = [];

// Task addition function
function addTask(event) {
    event.preventDefault();
    
    const title = document.getElementById('title').value;
    const description = document.getElementById('description').value;
    const dueDate = document.getElementById('due-date').value;
    const priority = document.getElementById('priority').value;

    if (title === "" || dueDate === "") {
        alert("Title and Due Date are required.");
        return;
    }

    // task object creation
    const task = {
        id: Date.now(),
        title: title,
        description: description,
        dueDate: dueDate,
        priority: priority,
        completed: false
    };

    tasks.push(task);

    taskForm.reset();

    // update task list
    renderTasks();
}

// Task Rendering Function
function renderTasks() {
    tasksContainer.innerHTML = "";

    tasks.forEach(task => {
        const taskElement = document.createElement('li');
        taskElement.classList.add(task.priority.toLowerCase() + '-priority');
        
        taskElement.innerHTML = `
            <h3>${task.title}</h3>
            <p>${task.description || 'No description'}</p>
            <p>Due Date: ${task.dueDate}</p>
            <label>
                <input type="checkbox" onchange="toggleCompletion(${task.id})" ${task.completed ? 'checked' : ''}> Completed
            </label>
            <button onclick="deleteTask(${task.id})">Delete</button>
        `;

        if (task.completed) {
            taskElement.style.textDecoration = 'line-through';
        }

        tasksContainer.appendChild(taskElement);
    });
}

function deleteTask(taskId) {
    tasks = tasks.filter(task => task.id !== taskId);
    renderTasks();
}

function toggleCompletion(taskId) {
    const task = tasks.find(task => task.id === taskId);
    task.completed = !task.completed;
    renderTasks();
}

// Event Listener for Form Submission
taskForm.addEventListener('submit', addTask);

// Initial render
renderTasks();

const hamburger = document.querySelector('.hamburger');
const nav = document.querySelector('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
});
