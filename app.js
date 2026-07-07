
document.addEventListener("DOMContentLoaded", () => {
    initFortuneGenerator();
    initStopwatch();
    initTodoList();
});


function initFortuneGenerator() {
    const fortunes = [
        "True wisdom comes not from knowledge, but from understanding.",
        "Your road to glory will be rocky, but fulfillment lies at the end.",
        "A smooth sea never made a skilled sailor.",
        "The best way to predict the future is to create it.",
        "Opportunities don't happen, you create them.",
        "Do not seek to follow in the footsteps of the wise. Seek what they sought.",
        "Patience is a key element of success.",
        "A golden egg of opportunity will be dropped in your lap this week.",
        "Your mind is creative, disciplined, and resourceful.",
        "Believe you can and you're halfway there.",
        "Hardships often prepare ordinary people for an extraordinary destiny."
    ];

    const fortuneTextEl = document.getElementById("fortune-text");
    const fortuneBoxEl = document.getElementById("fortune-box");
    const themeButtons = document.querySelectorAll(".theme-btn");


    const lastFortune = sessionStorage.getItem("lastFortune");
    let randomIndex;
    do {
        randomIndex = Math.floor(Math.random() * fortunes.length);
    } while (fortunes[randomIndex] === lastFortune && fortunes.length > 1);

    fortuneTextEl.textContent = fortunes[randomIndex];
    sessionStorage.setItem("lastFortune", fortunes[randomIndex]);

    fortuneBoxEl.className = "fortune-box theme-box-1";

    themeButtons.forEach(button => {
        button.addEventListener("click", () => {
            const theme = button.getAttribute("data-theme");

            fortuneBoxEl.classList.remove("theme-box-1", "theme-box-2", "theme-box-3", "theme-box-4");

            if (theme === "theme-1") {
                fortuneBoxEl.classList.add("theme-box-1");
            } else if (theme === "theme-2") {
                fortuneBoxEl.classList.add("theme-box-2");
            } else if (theme === "theme-3") {
                fortuneBoxEl.classList.add("theme-box-3");
            } else if (theme === "theme-4") {
                fortuneBoxEl.classList.add("theme-box-4");
            }
        });
    });
}


function initStopwatch() {
    let timeElapsed = 0;
    let intervalId = null;
    let isRunning = false;

    const displayEl = document.getElementById("stopwatch-display");
    const btnStart = document.getElementById("btn-start");
    const btnStop = document.getElementById("btn-stop");
    const btnReset = document.getElementById("btn-reset");


    btnStart.addEventListener("click", () => {
        if (isRunning) return;

        isRunning = true;

        intervalId = setInterval(() => {
            timeElapsed += 3;
            displayEl.textContent = timeElapsed;


            if (timeElapsed >= 30) {
                stopTimer();
            }
        }, 1000);
    });


    btnStop.addEventListener("click", () => {
        stopTimer();
    });


    btnReset.addEventListener("click", () => {
        stopTimer();
        timeElapsed = 0;
        displayEl.textContent = timeElapsed;
    });

    function stopTimer() {
        if (intervalId) {
            clearInterval(intervalId);
            intervalId = null;
        }
        isRunning = false;
    }
}



function initTodoList() {
    const todoForm = document.getElementById("todo-form");
    const todoInput = document.getElementById("todo-input");
    const todoList = document.getElementById("todo-list");


    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];


    renderTasks();


    todoForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const taskText = todoInput.value.trim();

        if (taskText !== "") {
            const newTask = {
                id: Date.now(),
                text: taskText,
                completed: false
            };

            tasks.push(newTask);
            saveTasks();
            renderTasks();
            todoInput.value = "";
        }
    });


    function renderTasks() {
        todoList.innerHTML = "";

        tasks.forEach(task => {
            const li = document.createElement("li");
            if (task.completed) {
                li.classList.add("completed");
            }


            const contentDiv = document.createElement("div");
            contentDiv.className = "todo-item-content";


            const checkbox = document.createElement("input");
            checkbox.type = "checkbox";
            checkbox.checked = task.completed;
            checkbox.addEventListener("change", () => {
                task.completed = checkbox.checked;
                saveTasks();
                renderTasks();
            });


            const textSpan = document.createElement("span");
            textSpan.textContent = task.text;

            contentDiv.appendChild(checkbox);
            contentDiv.appendChild(textSpan);


            const deleteBtn = document.createElement("button");
            deleteBtn.className = "btn-delete";
            deleteBtn.innerHTML = "&times;";
            deleteBtn.title = "Delete Task";
            deleteBtn.addEventListener("click", () => {

                tasks = tasks.filter(t => t.id !== task.id);
                saveTasks();
                renderTasks();
            });

            li.appendChild(contentDiv);
            li.appendChild(deleteBtn);
            todoList.appendChild(li);
        });
    }


    function saveTasks() {
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}
