var garland = document.querySelector(`img#garland`);
var first = document.querySelector(`img.first`);
var second = document.querySelector(`img.second`);
var third = document.querySelector(`img.third`);
var fourth = document.querySelector(`img.fourth`);
var fifth = document.querySelector(`img.fifth`);
var count = 0;
let isFirstImage = true;

function toggleGarland() {
    if (isFirstImage) {
        garland.src = '../media/img/border.png';
    } else {
        garland.src = '../media/img/border2.png';
    }
    isFirstImage = !isFirstImage;
}

// function moveAxe() {
//     first.style.left = count + '%';
//     if(count < 100) {
//         count += 1;
//     } else {
//         count = 0;
//         first.style.left = 0 + '%';
//     } 
// }

function moveAxe(numAxe, lr) {
    if (lr == 0) {
        numAxe.style.left = count + '%';
        numAxe.style.transform = 'rotate('+ count * 10 + 'deg)';
    } else {
        numAxe.style.right = count + '%';
        numAxe.style.transform = 'rotate('+ -(count * 10) + 'deg)';
    }
    
    if(count < 100) {
        count += 0.2;
    } else {
        count = 0;
        first.style.left = 0 + '%';
    } 
}

setInterval(moveAxe, 20, first, 0);
setInterval(moveAxe, 20, second, 1);
setInterval(moveAxe, 20, third, 0);
setInterval(moveAxe, 20, fourth, 1);
setInterval(moveAxe, 20, fifth, 0);

// while (count <= 100) {
//     moveAxe();
// }

// moveAxe(first, 0, 1);


// Меняем изображение каждую секунду
setInterval(toggleGarland, 500);

// Запускаем сразу первое переключение
toggleGarland();

