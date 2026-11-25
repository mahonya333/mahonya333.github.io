// Напишіть код, виконавши завдання з кожного пункту окремим рядком: 
// Створіть порожній об’єкт user. Додайте властивість name зі значенням Іван. Додайте властивість surname зі значенням Сміт. 
// Змініть значення name на Петро. Видаліть властивість name з об’єкта.
let user = {};
user.name = "Іван";
user.surname = "Сміт";

user.name = 'Петро';
delete user.name;
console.log(user);



// Напишіть функцію isEmpty(obj), яка повертає true, якщо об’єкт не має жодної властивості, інакше false.
// Має так працювати:
let schedule = {};
alert(isEmpty(schedule)); // true
schedule["8:30"] = "Вставай";
alert(isEmpty(schedule)); // false

/* Моє рішення */
function isEmpty(obj) {
    if (Object.keys(obj).length == 0 ) {
        return true
    } else {
        return false
    }
}


// Використовуючи цикл for вивести на консоль парні елементи з масиву Numbs.
let Numbs = [0, 1, 2, 3, 4, 5, 7, 6, 10, 100, 99, 98, 77, 87, 45];
for (let i = 0; i < Numbs.length; i++) {
    if (Numbs[i] % 2 == 0) {
        console.log(Numbs[i])
    }
}


// У нас є об’єкт для зберігання заробітної плати нашої команди: 
// Напишіть код для підсумовування всіх зарплат і збережіть у змінній sum. У наведеному вище прикладі має бути 390.
// Якщо об’єкт salaries порожній, то результат має бути 0.
let salaries = {
    John: 100,
    Ann: 160,
    Pete: 130
}
let sum = 0;

if(Object.keys(salaries).length == 0) {
        sum = 0;
} else {
for (let key in salaries) {
    sum += salaries[key]
}
}
console.log(sum);

// Помножте числові значення властивостей на 2. Створіть функцію multiplyNumeric(obj), яка примножує всі числові властивості об’єкта obj на 2
// функції multiplyNumeric не потрібно нічого повертати. Слід безпосередньо змінювати об’єкт.

// Використовуйте typeof для перевірки, що значення властивості числове.


// до виклику функції
/* let menu = {
    width: 200,
    height: 300,
    title: "Моє меню"
}; */

// після виклику функції
/* menu = {
  width: 400,
  height: 600,
  title: "Моє меню"
}; */

let menu = {
    width: 200,
    height: 300,
    title: "Моє меню"
}; 
function multiplyNumeric(obj) {
    for (let key in obj) {
        if (typeof obj[key] === 'number') {
            obj[key] = obj[key] * 2;
        }
    }
}
multiplyNumeric(menu);

