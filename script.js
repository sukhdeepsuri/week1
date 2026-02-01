const ul = document.querySelector('ul');
const task = document.querySelector('#task');
const addBtn = document.querySelector('.add-btn');

const addTask = function () {
  if (task.value != '') {
    const li = document.createElement('li');
    li.innerHTML = `${task.value}<i class="fa-solid fa-xmark delete-btn"></i>`;

    ul.append(li);

    task.value = '';
  }
};

addBtn.addEventListener('click', addTask);
task.addEventListener('keydown', function (e) {
  if (e.code == 'Enter') {
    addTask();
  }
});

ul.addEventListener('click', function (e) {
  if (e.target.classList.contains('delete-btn')) {
    e.target.parentElement.remove();
  }
});
