'use strict';

const classes = ['first', 'second', 'third', 'fourth'];

// Отримати перший абзац за допомогою document.querySelector('#id') за його ідентифікатором p1. Встановити для нього стиль background-color = "gold"
let p1 = document.querySelector('#p1');
p1.style.backgroundColor = 'gold';

// Отримати другий абзац за допомогою document.querySelector('#id') за його ідентифікатором p2. Встановити для нього стилі background-color:gold; color: blue; font-size: 2rem;
document.querySelector('#p2').style.cssText = 'background-color:gold; color: blue; font-size: 2rem';

// Отримати третій абзац за допомогою document.querySelector('#id') за його ідентифікатором p3. Призначити для нього клас third
document.querySelector('#p3').classList.add('third');

// Отримати четвертий абзац за допомогою document.querySelector('#id') за його ідентифікатором p4. Призначити для нього класи fourth та border
document.querySelector('#p4').classList.add('fourth', 'border');

// Отримати першу кнопку за допомогою document.querySelector(). Призначити для неї стилі background-color:gold; color: blue;
document.querySelector('button').style.cssText = 'background-color:gold; color: blue';



// Отримати другу кнопку за допомогою document.querySelector(). Виконати обробку події натискання на цю кнопку, що призводить до приховування параграфа p1.
let btn2 = document.querySelector('#p2 button');
btn2.onclick = function() {
    p1.style.display = 'none';
};
// Отримати третю кнопку за допомогою document.querySelector(). Виконати обробку події натискання на цю кнопку, що відображає прихований параграф p1.
let btn3 = document.querySelector('#p3 button');
btn3.onclick = function() {
    p1.style.display = 'block';
};
// Отримати четверту кнопку за допомогою document.querySelector(). Виконати обробку події натискання на цю кнопку, що переключає тему документа з світлої на темну і навпаки.
let btn4 = document.querySelector('#p4 button');
btn4.onclick = function() {
    document.body.classList.toggle('black');
}