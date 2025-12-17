function saveTodos(){
    const todos = [];
    document.querySelectorAll("#todo-list li").forEach(li => {
        todos.push({
            text: li.querySelector(".todo-text").textContent,
            completed: li.querySelector(".todo-check").checked
        });
    });
    localStorage.setItem("todos", JSON.stringify(todos));
}

function loadTodos(){
    const saved = JSON.parse(localStorage.getItem("todos")) || [];
    saved.forEach(todo => createTodo(todo.text, todo.completed));
}

const input = document.getElementById("todo-input");
const addBtn = document.getElementById("add-btn");
const list = document.getElementById("todo-list");

addBtn.addEventListener("click" , () => {
    const text = input.value.trim();
    if (!text) return;

    createTodo(text);
    saveTodos();
    input.value = "";
});

function createTodo(text, completed= false){
    const li = document.createElement("li");
    li.className = 
    "flex justify-between items-center bg-slate-100 px-3 py-2 rounded-lg text-xl font-semibold";

    li.innerHTML = `
        <label class="flex items-center gap-2 flex-1 cursor-pointer">
        <input type="checkbox" class="todo-check w-4 h-4">
        <span class = "todo-text">${text}</span>
        </label>
        <button class="text-red-500 hover:text-red-700 font-bold">X</button>
    `;


    const checkbox = li.querySelector(".todo-check");
    const todoText = li.querySelector(".todo-text");

    checkbox.checked = completed;
    if (completed) {
        todoText.classList.add("line-through", "text-slate-400");
    }

    checkbox.addEventListener("change", () => {
        todoText.classList.toggle("line-through");
        todoText.classList.toggle("text-slate-400");
        saveTodos();
    });

    li.querySelector("button").addEventListener("click", () =>{
        li.remove();
        saveTodos();
    });

    list.appendChild(li);
}

loadTodos();
