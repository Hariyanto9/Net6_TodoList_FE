const apiUrl = 'https://localhost:44314/api/Todo';
const todoList = document.getElementById('todo-list');
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');

async function loadTodos() {
  const res = await fetch(apiUrl);
  const todos = await res.json();

  todoList.innerHTML = '';
  todos.forEach(todo => {
    const li = document.createElement('li');
    li.textContent = todo.name;
    if (todo.isComplete) li.classList.add('completed');

    li.addEventListener('click', () => toggleTodo(todo));
    li.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      deleteTodo(todo.id);
    });

    todoList.appendChild(li);
  });
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (!name) return;

  await fetch(apiUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, isComplete: false })
  });

  input.value = '';
  loadTodos();
});

async function toggleTodo(todo) {
  await fetch(`${apiUrl}/${todo.id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ...todo, isComplete: !todo.isComplete })
  });
  loadTodos();
}

async function deleteTodo(id) {
  await fetch(`${apiUrl}/${id}`, { method: 'DELETE' });
  loadTodos();
}

loadTodos();
