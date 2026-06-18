const input = document.getElementById('new-task');
const addButton = document.getElementById('add-task');
const taskList = document.getElementById('task-list');
addButton.addEventListener('click', function() {
    const taskText = input.value.trim();
    if (taskText !== '') {
        const listItem = document.createElement('li');
        
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';

        const label = document.createElement('span');
        label.textContent = taskText;

        checkbox.addEventListener('change', function() {
            if (checkbox.checked) {
                label.style.textDecoration = 'line-through';
            } else {
                label.style.textDecoration = 'none';
            }
        });
        const suppressButton = document.createElement('button');
        suppressButton.textContent = 'Supprimer';
        suppressButton.addEventListener('click', function() {
            taskList.removeChild(listItem);
        });

        listItem.appendChild(checkbox);
        listItem.appendChild(label);
        listItem.appendChild(suppressButton);
        taskList.appendChild(listItem);
        input.value = '';
    }
});
