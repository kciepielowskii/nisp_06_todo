todoForm.addEventListener('submit', function(event) {
    event.preventDefault();

    const taskText = taskInput.value;

    if (taskText.trim() !== "") {
        const newTask = document.createElement('li');
        
        // 1. Tworzymy checkbox
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        
        // 2. Tworzymy kontener na tekst (żeby łatwiej nim manipulować)
        const span = document.createElement('span');
        span.textContent = taskText;

        // 3. Obsługa zdarzenia zmiany checkboxa
        checkbox.addEventListener('change', function() {
            if (this.checked) {
                newTask.classList.add('completed');
            } else {
                newTask.classList.remove('completed');
            }
        });

        // 4. Składamy wszystko w całość
        newTask.appendChild(checkbox);
        newTask.appendChild(span);
        taskList.appendChild(newTask);
        
        taskInput.value = '';
    }
});