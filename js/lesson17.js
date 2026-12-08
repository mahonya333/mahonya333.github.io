'use strict';

// 1.Знайти на сторінці кнопку з класом btn-primary. Призначте знайденому елементу подію onclick. Написати функцію обробки події onclick, 
// що додає CSS-клас alert-primary до елемента з id = alert та змінює значення властивості textContent цього елемента на "A simple primary alert—check it out!".
let btns = document.querySelectorAll('.btn-primary');
btns.forEach(btn => {
    btn.onclick = function () {
        let alert = document.getElementById('alert');
        alert.classList.add('alert-primary');
        alert.textContent = 'A simple primary alert—check it out!';
    }
})
// 2.Знайти на сторінці кнопку з класом btn-secondary. Додати до кнопки прослуховувач події "click".
//  Написати функцію обробки події click, що додає CSS-клас alert-secondary до елемента з id = alert 
// та змінює значення властивості textContent цього елемента на "A simple secondary alert—check it out!"
let btns2 = document.querySelectorAll('.btn-secondary');
btns2.forEach(btn => {
    btn.addEventListener('click', function (e) {
        let alert = document.getElementById('alert');
        alert.classList.add('alert-secondary');
        alert.textContent = 'A simple secondary alert—check it out!';
    })
})
// 3.Знайти на сторінці кнопку з класом btn-success. Додати до кнопки прослуховувач події "mouseover".
// Написати функцію обробки події mouseover, що додає CSS-клас alert-success до елемента з id = alert та змінює значення властивості textContent цього елемента
// на "A simple success alert—check it out!"
let btns3 = document.querySelectorAll('.btn-success');
btns3.forEach(btn => {
    btn.addEventListener('mouseover', function (e) {
        let alert = document.getElementById('alert');
        alert.classList.add('alert-success');
        alert.textContent = 'A simple success alert—check it out!';
    })
})
// Додати до кнопки прослуховувач події "mouseout".
// Написати функцію обробки події mouseout, що видаляє CSS-клас alert-success з елемента alert та змінює значення властивості textContent цього елемента на пустий рядок.
btns3.forEach(btn => {
    btn.addEventListener('mouseout', function (e) {
        let alert = document.getElementById('alert');
        alert.classList.remove('alert-success');
        alert.textContent = '';
    })
})
// 4.Знайти на сторінці кнопку з класом btn-danger. Додати до кнопки прослуховувач події "focus".
// Написати функцію обробки події focus, що додає CSS-клас alert-danger до елемента з id = alert та змінює значення властивості textContent цього елемента
// на "A simple danger alert—check it out!" Додати до кнопки прослуховувач події "focusout". Написати функцію обробки події focusout, що видаляє CSS-клас alert-danger з елемента alert
// та змінює значення властивості textContent цього елемента на пустий рядок.
let btns4 = document.querySelectorAll('.btn-danger');
btns4.forEach(btn => {
    btn.addEventListener('focus', function (e) {
        let alert = document.getElementById('alert');
        alert.classList.add('alert-danger');
        alert.textContent = 'A simple danger alert—check it out!';
    })
    btn.addEventListener('focusout', function (e) {
        let alert = document.getElementById('alert');
        alert.classList.remove('alert-danger');
        alert.textContent = '';
    })
})
// 5.Знайти на сторінці кнопки з класом btn-dark та btn-light.
// Написати функцію toggleMode, що перемикає клас «dark-mode» елемента document.body за допомогою методу classList.toggle().
// Одночасно при перемиканні класу dark-mode потрібно приховувати або показувати відповідну кнопку. Якщо ввімкнено режим dark-mode, показати кнопку btn-light
// та сховати кнопку dark-mode, і навпаки, якщо вимкнено режим dark-mode, показати кнопку btn-dark та сховати кнопку btn-light
let btnsDark = document.querySelectorAll('.btn-dark');
let btnslight = document.querySelectorAll('.btn-light');
btnsDark.forEach(btn => {
    btn.addEventListener('click', toggleMode);
})

btnslight.forEach(btn => {
    btn.addEventListener('click', toggleMode);
})

function toggleMode() {
    let body = document.body;
    body.classList.toggle('dark-mode');

    let isDark = body.classList.contains('dark-mode');

    if (isDark) {
        btnsDark.forEach(btn => {
            btn.classList.add('hide');
        });

        btnslight.forEach(btn => {
            btn.classList.remove('hide');
        });

    } else {
        btnsDark.forEach(btn => {
            btn.classList.remove('hide');
        });

        btnslight.forEach(btn => {
            btn.classList.add('hide');
        });
    }
}

// 6.Знайти на сторінці кнопку з класом btn-info. Додати до кнопки прослуховувач події "keypress".
// Написати функцію обробки події keypress, що перевіряє, чи є натиснута клавіша, клавішею "Enter".
// Якщо це так, типову дію події потрібно скасовувати за допомогою методу event.preventDefault().
// Після скасування дії за замовчуванням, додати CSS-клас alert-info до елемента з id = alert
// та змінити значення властивості textContent цього елемента на "A simple info alert—check it out!";
let btnsInfo = document.querySelectorAll('.btn-info');
btnsInfo.forEach(btn => {
    btn.addEventListener('keypress', keypressSearch)
})

function keypressSearch(event) {
    if (event.key == 'Enter') {
        event.preventDefault();
        let alert = document.getElementById('alert');
        alert.classList.add('alert-info');
        alert.textContent = 'A simple info alert—check it out!';
    }
}
// 7.Знайти на сторінці всі селектори .card. Використовуючи цмкл for, вивести на консоль вміст кожного елемента з класом .card-title
let cards = document.querySelectorAll('.card');

for (let card of cards) {
    console.log(card.querySelector('.card-title').textContent);
}

// 8.Знайти на сторінці всі селектори .card. Використовуючи цмкл for, знайти для кожного елемента .card кнопку з класом .add-to-cart,
// додати для кожної кнопки обробник події click, що викликає функцію, яка виводить на консоль вміст кожного елемента з класом .card-title
let cards2 = document.querySelectorAll('.card');
for (let card of cards2) {
    let cardBtn = card.querySelector('.add-to-cart');
    cardBtn.addEventListener('click', () => {
    console.log(card.querySelector('.card-title').textContent);

    })
}