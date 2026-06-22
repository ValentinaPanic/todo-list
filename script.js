let tasks = [];
let editingTaskId = null;

function loadTasks() {
  const storedTasks = localStorage.getItem('tasks');
  if (storedTasks) {
    tasks = JSON.parse(storedTasks);
    renderTasks();
  } else {
    // If no tasks in localStorage, initialize with sample tasks
    tasks = [
      { id: 1, title: 'Sample Task 1', status: 'onHold', priority: 'low', completed: true },
      { id: 2, title: 'Sample Task 2', status: 'inProgress', priority: 'medium', completed: false },
      { id: 3, title: 'Sample Task 3', status: 'completed', priority: 'high', completed: true    }
    ];
    updateGreeting();
    renderTasks();
  }
}
function updateGreeting() {
    const hour = new Date().getHours();
    let greetingText = 'Good Morning';
    if (hour >= 12 && hour < 18) {
        greetingText = 'Good Afternoon';
    } else if (hour >= 18) {
        greetingText = 'Good Evening';
    }
    document.getElementById('greeting').textContent = greetingText;
}
function saveTasks() {
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

function renderTasks() { 
   const onHold = tasks.filter(t => !t.completed)
   const completed = tasks.filter(t => t.completed)
    document.getElementById('task-count').textContent = onHold.length;
   document.getElementById('onHoldTasks').innerHTML = onHold.length ? onHold.map(t => `
   <div class="task-item">
            <div class="task-checkbox ${t.completed ? 'completed' : ''}" onclick="toggleTask(${t.id})"></div>
            <div class="task-content">
                <div class="task-title">${t.title}</div>
            </div>
            <span class="status-badge status-${t.status}">${t.status.charAt(0).toUpperCase() + t.status.slice(1)}</span>
            <div class="priority-badge priority-${t.priority}">
                <i class="fa-solid fa-flag fa-xs"></i> ${t.priority} 
            </div>
            <button onclick="editTask(${t.id})" class="icon-btn" style="width: 30px; height: 30px;border-radius: 50%; border:none"><i class="fas fa-edit" style="font-size: 12px;"></i></button>
            <button onclick="deleteTask(${t.id})" class="icon-btn" style="width: 30px; height: 30px; border-radius: 50%; border:none"><i class="fas fa-trash" style="font-size: 12px;"></i></button>
        </div>`).join('') : '<p>No tasks on hold</p>';

    document.getElementById('completedTasks').innerHTML = completed.length ? completed.map(t => `
        <div class="task-item">
            <div class="task-checkbox completed" onclick="toggleTask(${t.id})"></div>
            <div class="task-content">
                <div class="task-title">${t.title}</div>
            </div>
            <span class="status-badge status-${t.status}">${t.status.charAt(0).toUpperCase() + t.status.slice(1)}</span>
            <div class="priority-badge priority-${t.priority}">
                <i class="fa-solid fa-flag fa-xs"></i> ${t.priority}
            </div>
            <button onclick="editTask(${t.id})" class="icon-btn" style="width: 30px; height: 30px;border-radius: 50%; border:none"><i class="fas fa-edit" style="font-size: 12px;"></i></button>
            <button onclick="deleteTask(${t.id})" class="icon-btn" style="width: 30px; height: 30px; border-radius: 50%; border:none"><i class="fas fa-trash" style="font-size: 12px;"></i></button>
        </div>`).join('') : '<p>No completed tasks</p>';   

        const total = tasks.length;
        const completedCount = completed.length;
        const pending = total - completedCount;
        const percentage = total ? Math.round((completedCount / total) * 100) : 0;
        const totalPercentage = total ? Math.round((completedCount / total) * 100) : 0;

        document.getElementById('pendingCount').textContent = pending;
        document.getElementById('completedCount').textContent = completedCount;
        document.getElementById('totalTasks').textContent = total;
        document.getElementById('completionProgress').style.width = `${percentage}%`;
        document.getElementById('totalProgress').style.width = `${totalPercentage}%`;
        document.getElementById('completionRateValue').textContent = `${percentage}%`;

        
        saveTasks();

}


function toggleTask(id) {
    const task = tasks.find(t => t.id === id );
    if (task) {
        task.completed = !task.completed;
        renderTasks();
    } else {
        console.error('Task not found with id:', id);
    }
}

function deleteTask(id) {
   if(confirm('Are you sure you want to delete this task?')) {
    tasks = tasks.filter(t => t.id !== id);
    renderTasks();
   }    
}

function openModal() {
   document.getElementById('taskModal').classList.add('active');
}   
function closeModal() {
    document.getElementById('taskModal').classList.remove('active');
    document.getElementById('taskForm').reset();
    editingTaskId = null;
}

function editTask(id) {
    const task = tasks.find(t => t.id === id);
    if (task) {
        editingTaskId = id;
        document.getElementById('taskTitle').value = task.title;
        document.getElementById('taskStatus').value = task.status;
        document.getElementById('taskPriority').value = task.priority;
        document.getElementById('taskModal').classList.add('active');
    } else {
        console.error('Task not found with id:', id);
    }
}

document.getElementById('taskForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('taskTitle').value.trim();
    const status = document.getElementById('taskStatus').value;
    const priority = document.getElementById('taskPriority').value;

    if (title) {
        if (editingTaskId) {
            const task = tasks.find(t => t.id === editingTaskId);
            if (task) {
                task.title = title;
                task.status = status;
                task.priority = priority;
            }
        } else {
            const newTask = {
                id: Date.now(),
                title,
                status,
                priority,
                completed: false
            };
            tasks.push(newTask);
        }
     
        closeModal();
        renderTasks();
    }
});

loadTasks();
updateGreeting();       
