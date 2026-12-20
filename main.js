// add task - render tasks - toggle check box - delete task

const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskCategory = document.getElementById("taskCategory");
const taskList = document.getElementById("taskList");
const Daily = document.querySelector("#dailyreporttab");
console.log(Daily);

let tasks = [];
let activeTimerId = null;
let timerInterval = null;

// Add Task
taskForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const title = taskInput.value.trim();
  const category = taskCategory.value || "General";

  if (title === "") {
    alert("Please enter a task!");
    return;
  }

  const newTask = {
    id: Date.now(),
    title: title,
    category: category,
    completed: false,
    elapsedSeconds :0,
    isRunning : false
  };

  tasks.push(newTask);

  taskInput.value = "";
  taskCategory.value = "";

  // format time

function formatTime(totalSeconds){
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2 , "0");
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2 , "0");
  const secon = String(Math.floor(totalSeconds % 60)).padStart(2 , "0");
  return `${hrs} : ${mins} : ${secon}`;
}


// toggle timer

function toggleTimer(id){
  clearInterval(timerInterval);
  let targetTask = null;
  if(activeTimerId === id){
     for(let i = 0; i < tasks.length ; i++){
    if(tasks[i].id === id){
      tasks[i].isRunning = false;
      return;
    }
  }
  activeTimerId = null;
  renderTasks(); 
  }
  
  for(let i = 0; i <tasks.length; i++){
    tasks[i].isRunning = false;
  }
  
  targetTask = null;
  for(let i = 0; i < tasks.length ; i++){
    if(tasks[i].id === id){
      targetTask = tasks[i];
      return;
    }
  }
  
  
  if(!targetTask) return;
  targetTask.isRunning = true;
  activeTimerId = id;
  renderTasks();
  
  
  timerInterval = setInterval(() => {
    targetTask.elapsedSeconds += 1;
    const timerEl = document.getElementById(`timer-${id}`);
    if(timerEl){
      timerEl.textContent = formatTime(targetTask.elapsedSeconds);
    }
  }, 1000);
}
  


  //   Render Tasks
  renderTasks();
});

// Delete Task
function deleteTask(id) {
  tasks = tasks.filter(function (task) {
    return task.id !== id;
  });

  renderTasks();
}

function toggleTask(id) {
  tasks.forEach(function (task) {
    if (task.id === id) {
      task.completed = !task.completed;
    }
  });

  renderTasks();
}

function renderTasks() {
  console.log(tasks);

  taskList.innerHTML = "";
  // Tasks lenth = 0 << empty state
  if (tasks.length === 0) {
    taskList.innerHTML = `<p class='text-center my-4 text-muted'>No Tasks Yet, Add your first Task!</p>`;
    return;
  }

  // render tasks if length > 0
  tasks.forEach(function (task) {
    taskList.innerHTML += `
        <article class="task-item-card card border ${task.completed ? "completed" : ""}">
            <div
              class="card-body d-flex flex-wrap justify-content-between align-items-center gap-3 px-4 py-3"
            >
              <div class="d-flex align-items-center gap-3">
                <input
                  type="checkbox"
                  onChange='toggleTask(${task.id})'
                  id=${task.id}
                  ${task.completed ? "checked" : ""}
                  class="form-check-input task-checkbox m-0"
                  aria-label="Mark Add Task as completed"
                />
                <div>
                  <label for=${task.id} class="task-title d-block mb-1">
                    ${task.title}
                  </label>
                  <span class="task-badge d-inline-block rounded-pill">
                    ${task.category}
                  </span>
                  ${task.completed ? "<span class='task-completed'>Completed</span>" : ""}
                </div>
              </div>
              <div class="d-flex align-items-center gap-3 ms-auto">
                <span class="task-timer" id = "timer-${task.id}">
                ${formatTime(task.elapsedSeconds || 0)}</span>

                <button
                  type="button"
                  onclick = "toggleTimer(${task.id})"
                  class="btn action-circle-btn play-btn rounded-circle d-inline-flex align-items-center justify-content-center"
                  aria-label="${task.isRunning? `pause timer` : `Start timer`}"
                >
                  <i class="fa-solid fa-play" aria-hidden="true"></i>
                </button>

                <button
                  type="button"
                  onClick='deleteTask(${task.id})'
                  class="btn action-circle-btn delete-btn rounded-circle d-inline-flex align-items-center justify-content-center"
                  aria-label="Delete task"
                >
                  <i class="fa-regular fa-trash-can" aria-hidden="true"></i>
                </button>
              </div>
            </div>
        </article>
    
    `;
  });
}

renderTasks();