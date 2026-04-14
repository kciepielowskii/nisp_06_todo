const todoForm = document.getElementById('todo-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

todoForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const taskText = taskInput.value;

    if (taskText.trim() !== "") {
        const newTask = document.createElement('li');
        
        // 1. Checkbox (z poprzedniego kroku)
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        
        // 2. Tekst zadania
        const span = document.createElement('span');
        span.textContent = taskText;

        // 3. Przycisk Usuń (NOWOŚĆ)
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Usuń';
        deleteBtn.style.marginLeft = '10px'; // Mały odstęp

        // OBSŁUGA ZDARZEŃ:

        // Zmiana stanu checkboxa
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                newTask.classList.add('completed');
            } else {
                newTask.classList.remove('completed');
            }
        });

        // Kliknięcie w Usuń
        deleteBtn.addEventListener('click', function() {
            newTask.remove(); // Usuwa cały element li z listy
        });

        // SKŁADANIE W CAŁOŚĆ:
        newTask.appendChild(checkbox);
        newTask.appendChild(span);
        newTask.appendChild(deleteBtn);
        taskList.appendChild(newTask);
        
        taskInput.value = '';
    }
});