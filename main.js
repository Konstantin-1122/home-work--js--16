/*Завдання 'onMouseOver' і 'onMouseOut': 

Створіть область на сторінці (наприклад, div),
 яка змінює свій фоновий колір, коли користувач наводить
  на неї курсор миші, та повертає початковий колір, коли курсор покидає цю 

область. */

//1
window.onload = function(){
    let colorEl = document.querySelector('.color');
    console.log(colorEl);
    colorEl.onmouseover = function(){
        colorEl.style.backgroundColor  = 'red'
    };
    colorEl.onmouseout = function(){
        colorEl.style.backgroundColor  = 'blue'
    };

/* Завдання 'onContextMenu': 

Створіть елемент текстовий блок, 
на який при правому кліку миші замість 
звичайного контекстного меню браузера з'являється 
власне створене контекстне меню. Це меню може містити опції, як-от "вирівняти по центру", 

"вирівняти по правому центру", "вирівняти по лівому краю", "Приховати елемент".*/

let boxEl = document.querySelector('.box');
    let menuEl =  document.querySelector('.menu');

    boxEl.addEventListener('contextmenu', function(e){
        e.preventDefault(); // отключаем стандартное меню

        menuEl.style.left = e.clientX + 'px';
        menuEl.style.top = e.clientY + 'px';
        menuEl.style.display = 'block';
    });

    document.addEventListener('click', function() {
        menuEl.style.display = 'none';
    });



/*Завдання 'onMouseOver' і 'onMouseOut': 

Розмістіть зображення на сторінці,та додайте події де при наведенні курсору 
на зображення воно збільшується або підсвічується. Коли курсор миші покидає зображення,
 воно повертається до свого початкового розміру або 

стилю. */


/*let imgEl = document.querySelector('.amg');

  imgEl.addEventListener('mousemove', function(e) {

    this.style.transform = 'scale(1.5)';
    this.style.transition = 'transform 0.5s ease';
    
});
imgEl.addEventListener('mouseout', function(e) {

this.style.transform = 'none';

});*/
/*Завдання 'keyup': 

Створіть ігрове поле, де користувач може переміщати об'єкт (наприклад, квадрат або коло)
 за допомогою клавіш стрілок. Рух об'єкта повинен зупинятися, коли клавіша відпущена

Комбіноване завдання 'keydown' і 'keyup' для створення інтерактивного меню: 
Коли користувач натискає певну клавішу М, з'являється  меню ul елемент в якому 3 li, 
і зробити можливість  переміщатися по пунктах меню, 

використовуючи клавіші вгору/вниз змінюючи бекграунд. При натиску клавіші С меню зникає. 



Додаткове завдання 'onMouseDown' і 'onMouseUp': 

Реалізуйте просту гру "Перетягування": створіть об'єкт, який можна
 перетягувати в межах певної області, використовуючи події натискання
 та відпускання кнопки миші.*/

let gamesEl = document.querySelector('.games');
let kvadroEl = document.querySelector('.box_games');
let ulGamesEl = document.querySelector('.menu_list');

let posX = 0;
let posY = 0; 

document.addEventListener('keydown', (event) =>{
switch(event.key){
  case 'ArrowUp':
     posY = Math.max(0, posY - 10);  
  break;
    case 'ArrowDown':
posY = Math.max(gamesEl.clientHeight - kvadroEl.clientHeight, posY + 10);
  break;
    case 'ArrowLeft':
  posX = Math.max(0, posX - 10);  
  break;
  posX = Math.max(gamesEl.clientWidth - kvadroEl.clientWidth, posY + 10);
    case 'ArrowRight':
  break;
}
})















}

  

