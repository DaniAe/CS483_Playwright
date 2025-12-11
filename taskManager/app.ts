const taskInput = document.getElementById('taskInput') as HTMLInputElement;
const addTaskBtn = document.getElementById('addTaskBtn') as HTMLButtonElement;
const taskList = document.getElementById('taskList') as HTMLUListElement;

type Task = {
  id: number;
  text: string;
  done: boolean;
};

let tasks: Task[] = [];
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

function markDone(id: number) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    task.done = true;
    render1();
  }
}

function removeTask(id: number) {
  tasks = tasks.filter((t) => t.id !== id);
  render1();
}

render1();
