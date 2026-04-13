document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById('taskForm');
  const taskList = document.getElementById('taskList');

  form.addEventListener('submit', function(e) {
    e.preventDefault();

    const input = document.getElementById('taskInput');
    const descInput = document.getElementById('taskDesc');

    const taskText = input.value.trim();
    const taskDesc = descInput.value.trim();

    if (taskText === '') return;

    const li = document.createElement('li');

   li.innerHTML = `
  <div>
    <p><strong>${taskDesc}</strong></p>
    <p>${taskText}</p>
  </div>
`;

    // klik selesai
    li.addEventListener('click', function () {
      li.classList.toggle('completed');
    });

    // tombol hapus
    const delBtn = document.createElement('button');
    delBtn.textContent = 'X';
    delBtn.className = 'delete';

    delBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      li.remove();
    });

    li.appendChild(delBtn);
    taskList.appendChild(li);

    input.value = '';
    descInput.value = '';
  });

});