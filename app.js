const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

todoForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Zatrzymujemy odświeżanie strony

    const taskText = taskInput.value; // Pobieramy wartość z pola

    if (taskText.trim() !== "") {
        const newTask = document.createElement('li'); // Tworzymy element li
        newTask.textContent = taskText; // Ustawiamy tekst zadania
        taskList.appendChild(newTask); // Dodajemy do listy #task-list
        
        taskInput.value = ''; // Czyścimy pole po dodaniu
    }
});