let tasks = JSON.parse(localStorage.getItem('tasks')) || []; // ساده‌تر کردن تابع check
let cover = document.getElementById('cover');
let add = document.getElementById('add');
let All_Tabs = document.getElementsByClassName('All_Tabs')[0];
let TableBody = document.getElementById('TableBody');

class Task {
    constructor(category, content) {
        this.category = category;
        this.content = content;
        this.state = 'undone';
    }
}

function show(i) {
    let tr = document.createElement('tr');
    tr.setAttribute('data-index', i); // ذخیره اندکس واقعی برای جلوگیری از باگ فیلتر

    let th1 = document.createElement('th');
    let td1 = document.createElement('td');
    let td2 = document.createElement('td');
    let td3 = document.createElement('td');

    th1.setAttribute('scope', 'row');
    th1.innerHTML = `${tasks.length - i}`;
    td1.innerHTML = `${tasks[i].category}`;
    td2.innerHTML = `${tasks[i].content}`;

    if (tasks[i].state == 'undone') {
        td3.innerHTML = `<input class="form-check-input mt-2 ms-3" type="checkbox" onchange="State(this)"><button class='btn btn-transparent ms-3' onclick='Delete(this)'><i class="bi bi-trash"></i></button>`;
    } else {
        td3.innerHTML = `<input class="form-check-input mt-2 ms-3" type="checkbox" checked onchange="State(this)"><button class="btn btn-transparent ms-3" onclick='Delete(this)'><i class="bi bi-trash"></i></button>`;
    }

    tr.append(th1, td1, td2, td3);
    TableBody.append(tr);
}

function State(e) {
    // استفاده از closest برای پیدا کردن ردیفی که این چک‌باکس در آن است
    let index = e.closest('tr').getAttribute('data-index');
    tasks[index].state = e.checked ? 'done' : 'undone';
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

function Delete(e) {
    let index = e.closest('tr').getAttribute('data-index');
    tasks.splice(index, 1);
    localStorage.setItem('tasks', JSON.stringify(tasks));
    ShowAll(); // بازگرداندن به لیست کلی برای به‌روزرسانی
}

// مدیریت تب‌ها
function Tab_Control(activeIdx) {
    const tabs = All_Tabs.children;
    for (let i = 0; i < tabs.length; i++) {
        tabs[i].classList.remove('btn-light');
        tabs[i].classList.add('btn-transparent');
    }
    tabs[activeIdx].classList.replace('btn-transparent', 'btn-light');
}

function ShowAll() {
    Tab_Control(0);
    TableBody.innerHTML = '';
    for (let i = tasks.length - 1; i >= 0; i--) {
        show(i);
    }
}

function DoneBtn() {
    Tab_Control(1);
    TableBody.innerHTML = '';
    for (let i = tasks.length - 1; i >= 0; i--) {
        if (tasks[i].state == 'done') show(i);
    }
}

function UndoneBtn() {
    Tab_Control(2);
    TableBody.innerHTML = '';
    for (let i = tasks.length - 1; i >= 0; i--) {
        if (tasks[i].state == 'undone') show(i);
    }
}

ShowAll();

// مدیریت پنجره Add
function closeAdd() {
    cover.style.display = 'none';
    add.classList.remove('add2');
    add.classList.add('add3', 'add');
}

function closeAdd2() {
    let taskVal = document.getElementById('task').value;
    let catVal = document.getElementById('cat').value;
    let errorDiv = document.getElementById('Error');

    if (taskVal && catVal !== 'none') {
        const t = new Task(catVal, taskVal);
        tasks.push(t);
        localStorage.setItem('tasks', JSON.stringify(tasks));
        closeAdd();
        ShowAll();
        errorDiv.innerText = '';
    } else {
        errorDiv.innerText = 'لطفا تمامی موارد را مشخص کن!';
        errorDiv.style.color = 'red';
    }
}

add.innerHTML = `
    <h5 class="mt-2 ms-1"><button type='button' id="closeBtn" class='btn btn-primary'><i class="bi bi-x"></i></button></h5>
    <p class="mt-4 ms-4">کار یا تکلیف موردنظر را اضافه کن!<i class="bi bi-emoji-smile"></i></p>
    <form>
        <input class="form-control w-50 ms-4 mt-4 border border-primary" type="text" id="task">
        <span id="Taskerror" class='ms-4 mt-2'></span>
        <select class="form-select w-50 ms-4 mt-4 border border-primary" id="cat">
            <option value='none'>دسته بندی</option>
            <option value="Study">Study</option>
            <option value="Work">Work</option>
            <option value="Art">Art</option>
            <option value="Exercise">Exercise</option>
            <option value="Else">Else...</option>
        </select>
    </form>
    <button type="button" class="btn mt-4 ms-4 btn-color" id="submitBtn"> ثبت اطلاعات </button>
    <div id='Error'></div>
`;

document.getElementById("closeBtn").addEventListener("click", closeAdd);
document.getElementById("submitBtn").addEventListener("click", closeAdd2);

const Add = (e) => {
    cover.style.display = 'block';
    add.classList.remove('add3', 'add');
    add.classList.add('add2');
    document.getElementById('Error').innerText = '';
    document.getElementById('task').value = ''; 
    document.getElementById('cat').value = 'none';
};
