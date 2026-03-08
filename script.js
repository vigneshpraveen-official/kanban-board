document.addEventListener('DOMContentLoaded', () => {
    loadTasks();
    initializeDragAndDrop();
});

let tasks = JSON.parse(localStorage.getItem('kanban-tasks')) || [];

function saveTasks() {
    localStorage.setItem('kanban-tasks', JSON.stringify(tasks));
}

function renderTasks() {
    document.querySelectorAll('.task-list').forEach(list => list.innerHTML = '');
    
    tasks.forEach(task => {
        const taskElement = document.createElement('div');
        taskElement.classList.add('task');
        taskElement.setAttribute('draggable', 'true');
        taskElement.setAttribute('data-id', task.id);
        
        taskElement.innerHTML = `
            <span>${task.content}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Del</button>
        `;
        
        document.getElementById(task.status).appendChild(taskElement);
    });

    initializeDragAndDrop();
}

window.addNewTask = function(status) {
    const content = prompt('Enter task description:');
    if (!content) return;

    const newTask = {
        id: Date.now(),
        content: content,
        status: status
    };

    tasks.push(newTask);
    saveTasks();
    renderTasks();
};

window.deleteTask = function(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
};

function initializeDragAndDrop() {
    const draggables = document.querySelectorAll('.task');
    const droppables = document.querySelectorAll('.task-list');

    draggables.forEach(task => {
        task.addEventListener('dragstart', () => {
            task.classList.add('dragging');
        });

        task.addEventListener('dragend', () => {
            task.classList.remove('dragging');
        });
    });

    droppables.forEach(zone => {
        zone.addEventListener('dragover', e => {
            e.preventDefault(); 
            zone.classList.add('drag-over');
            const bottomTask = insertAboveTask(zone, e.clientY);
            const curTask = document.querySelector('.dragging');
            if (!bottomTask) {
                zone.appendChild(curTask);
            } else {
                zone.insertBefore(curTask, bottomTask);
            }
        });

        zone.addEventListener('dragleave', () => {
            zone.classList.remove('drag-over');
        });

        zone.addEventListener('drop', e => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            const droppedTaskId = Number(document.querySelector('.dragging').getAttribute('data-id'));
            const newStatus = zone.id;
            
            // Update state
            const taskIndex = tasks.findIndex(t => t.id === droppedTaskId);
            if(taskIndex > -1) {
                tasks[taskIndex].status = newStatus;
                saveTasks();
            }
        });
    });
}

function insertAboveTask(zone, mouseY) {
    const els = zone.querySelectorAll('.task:not(.dragging)');
    let closestTask = null;
    let closestOffset = Number.NEGATIVE_INFINITY;

    els.forEach(task => {
        const { top } = task.getBoundingClientRect();
        const offset = mouseY - top;
        if (offset < 0 && offset > closestOffset) {
            closestOffset = offset;
            closestTask = task;
        }
    });
    return closestTask;
}

// Initial render
renderTasks();