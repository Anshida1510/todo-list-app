const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const todoList = document.getElementById('todoList');
const searchInput = document.getElementById('searchInput');
const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");
const allBtn = document.getElementById("allBtn");
const completedBtn = document.getElementById("completedBtn");
const pendingBtn = document.getElementById("pendingBtn");
const emptyMessage = document.getElementById("emptyMessage");
// Load tasks from Local Storage or default to an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
let editTaskId = null; // Tracks which task is being edited
let currentFilter = "all";

// Save to local storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    
}
function updateTaskStats() {

    totalTasks.innerText = `Total Tasks: ${tasks.length}`;

    const completed = tasks.filter(task => task.completed).length;

    completedTasks.innerText = `Completed: ${completed}`;

    remainingTasks.innerText = `Remaining: ${tasks.length - completed}`;

}
// Render tasks based on current state and search filter
function renderTasks() {
    todoList.innerHTML = '';
    const filterText = searchInput ? searchInput.value.toLowerCase() : '';
if (tasks.length === 0) {
    emptyMessage.style.display = "block";
} else {
    emptyMessage.style.display = "none";
}
    tasks.forEach((task) => {
        if (!task.text.toLowerCase().includes(filterText)) return;

        if (currentFilter === "completed" && !task.completed) return;

        if (currentFilter === "pending" && task.completed) return;

        const li = document.createElement('li');
        li.className = 'todo-item';
        if (task.completed) {
            li.classList.add('completed');
        }

        const taskText = document.createElement('span');
        taskText.className = 'task-text';
        taskText.innerHTML = task.completed
    ? `✅ ${task.text}`
    : `⬜ ${task.text}`;
        // Toggle complete state
        taskText.addEventListener('click', () => {
            task.completed = !task.completed;
            saveTasks();
            renderTasks();
        });
       
        // Edit Button
        const editBtn = document.createElement('button');
        editBtn.innerText = '✏️';
        editBtn.className = "editBtn";
        editBtn.addEventListener("click", () => {
            taskInput.value = task.text;
            addTaskBtn.innerText = 'Update Task';
            editTaskId = task.id;
            taskInput.focus();
        });

        // Delete Button
        const deleteBtn = document.createElement('button');
        deleteBtn.innerText = '🗑';
        deleteBtn.className = "deleteBtn";
        deleteBtn.addEventListener("click", () => {

    const confirmDelete = confirm("Are you sure you want to delete this task?");

    if (confirmDelete) {
        tasks = tasks.filter(t => t.id !== task.id);

        saveTasks();

        renderTasks();
    }

});

        li.appendChild(taskText);
        li.appendChild(editBtn);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });
    updateTaskStats();
    updateActiveButton();
}

function addTask() {
    const text = taskInput.value.trim();
    if (text === '') return;

    if (editTaskId !== null) {
        // Update existing task
        tasks = tasks.map(task => 
            task.id === editTaskId ? { ...task, text: text } : task
        );
        editTaskId = null;
        addTaskBtn.innerText = 'Add Task';
    } else {
        // Create new task
        const newTask = {
            id: Date.now(),
            text: text,
            completed: false
        };
        tasks.push(newTask);
    }

    saveTasks();
    renderTasks();
    taskInput.value = '';
}

// Event Listeners
addTaskBtn.addEventListener('click', addTask);

taskInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});

if (searchInput) {
    searchInput.addEventListener('input', renderTasks);
}

// Initial render when page loads
renderTasks();
allBtn.addEventListener("click", function () {
    currentFilter = "all";
    renderTasks();
});

completedBtn.addEventListener("click", function () {
    currentFilter = "completed";
    renderTasks();
});

pendingBtn.addEventListener("click", function () {
    currentFilter = "pending";
    renderTasks();
});
function updateActiveButton() {

    allBtn.classList.remove("active-filter");
    completedBtn.classList.remove("active-filter");
    pendingBtn.classList.remove("active-filter");

    if (currentFilter === "all") {
        allBtn.classList.add("active-filter");
    }

    if (currentFilter === "completed") {
        completedBtn.classList.add("active-filter");
    }

    if (currentFilter === "pending") {
        pendingBtn.classList.add("active-filter");
    }
}
