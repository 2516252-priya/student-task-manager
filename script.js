// 1. Get HTML elements

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");

const totalCount = document.getElementById("total-count");
const completedCount = document.getElementById("completed-count");
const pendingCount = document.getElementById("pending-count");

const emptyMessage = document.getElementById("empty-message");


// 2. Load previously saved tasks

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


// 3. Save tasks in browser storage

function saveTasks() {

    localStorage.setItem("tasks", JSON.stringify(tasks));

}


// 4. Display tasks on the webpage

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task) {

        const li = document.createElement("li");

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.className = "task-checkbox";
        checkbox.checked = task.completed;
        checkbox.dataset.id = task.id;
        checkbox.setAttribute("aria-label", "Mark task as completed");

        const span = document.createElement("span");
        span.className = "task-text";
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
        }

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-button";
        deleteButton.dataset.id = task.id;

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(deleteButton);

        taskList.appendChild(li);

    });

    emptyMessage.style.display =
        tasks.length === 0 ? "block" : "none";

    updateCounts();

}


// 5. Update task statistics

function updateCounts() {

    const total = tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    const pending = total - completed;

    totalCount.textContent = total;
    completedCount.textContent = completed;
    pendingCount.textContent = pending;

}


// 6. Add a new task

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    const newTask = {
        id: Date.now(),
        text: taskText,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    displayTasks();

    taskInput.value = "";

});


// 7. Mark tasks as completed

taskList.addEventListener("change", function(event) {

    if (event.target.classList.contains("task-checkbox")) {

        const taskId = Number(event.target.dataset.id);

        tasks = tasks.map(function(task) {

            if (task.id === taskId) {
                return {
                    ...task,
                    completed: event.target.checked
                };
            }

            return task;

        });

        saveTasks();

        displayTasks();

    }

});


// 8. Delete a task

taskList.addEventListener("click", function(event) {

    if (event.target.classList.contains("delete-button")) {

        const taskId = Number(event.target.dataset.id);

        tasks = tasks.filter(function(task) {
            return task.id !== taskId;
        });

        saveTasks();

        displayTasks();

    }

});


// 9. Display saved tasks when the website opens

displayTasks();