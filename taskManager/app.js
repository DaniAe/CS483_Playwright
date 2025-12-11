const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
let tasks = [];
let nextId = 1;
function render1() {
    taskList.innerHTML = '';
    tasks.forEach((task) => {
        const li = document.createElement('li');
        li.textContent = task.done ? `✔️ ${task.text}` : task.text;
        const doneBtn = document.createElement('button');
        doneBtn.textContent = 'Done';
        doneBtn.onclick = () => markDone(task.id);
        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.onclick = () => removeTask(task.id);
        li.appendChild(doneBtn);
        li.appendChild(removeBtn);
        taskList.appendChild(li);
    });
}
addTaskBtn.onclick = () => {
    const text = taskInput.value.trim();
    if (!text) {
        alert('Task cannot be empty.');
        return;
    }
    tasks.push({ id: nextId++, text, done: false });
    taskInput.value = '';
    render1();
};
function markDone(id) {
    const task = tasks.find((t) => t.id === id);
    if (task) {
        task.done = true;
        render1();
    }
}
function removeTask(id) {
    tasks = tasks.filter((t) => t.id !== id);
    render1();
}
render1();
