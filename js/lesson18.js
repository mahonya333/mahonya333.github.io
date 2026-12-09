// Створіть клас із назвою Calculator.
// У конструкторі класу ініціалізуйте властивість result початковим значенням 0.
// Оголосіть у класі методи для виконання основних арифметичних операцій: add(), subtract(), multiply(), divide(). 
// Ці методи повинні приймати два параметри та записувати результат відповідної арифметичної операції (згідно з назвою методу) у властивість result об'єкта.
// Методи повинні повертати отриманий результат, якщо передано лише одне значення, використовуйте поточне значення result об'єкта як перший операнд операції.
// Оголосіть метод displayResult(), який виводитиме в консоль (console.log) значення властивості result об'єкта.
// Перевірте свою роботу: створіть екземпляр класу (використовуючи конструктор) і викличте деякі з методів калькулятора.

class Calculator {
    constructor() {
        this.result = 0;
    }

    add(num1, num2) {
        if (num2 === undefined) {
            this.result = this.result + num1;
        } else {
            this.result = num1 + num2;
        }
        this.displayResult();
        return this.result;
    };
    subtract(num1, num2) {
        if (num2 === undefined) {
            this.result = this.result - num1;
        } else {
            this.result = num1 - num2;
        }
        this.displayResult();
        return this.result;
    };
    multiply(num1, num2) {
        if (num2 === undefined) {
            this.result = this.result * num1;
        } else {
            this.result = num1 * num2;
        }
        this.displayResult();
        return this.result;
    };
    divide(num1, num2) {
        if (num2 === undefined) {
            this.result = this.result / num1;
        } else {
            this.result = num1 / num2;
        }
        this.displayResult();
        return this.result;
    };

    displayResult() {
        console.log(this.result)
    }
}

let CalculatorResult = new Calculator;

CalculatorResult.add(5, 2);
CalculatorResult.subtract(14, 2);
CalculatorResult.multiply(20, 4);
CalculatorResult.divide(15, 5);

CalculatorResult.add(5);
CalculatorResult.subtract(14);
CalculatorResult.multiply(20);
CalculatorResult.divide(15);