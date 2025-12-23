var garland = document.querySelector(`img#garland`);

let isFirstImage = true;

function toggleGarland() {
    if (isFirstImage) {
        garland.src = '../media/img/border.png';
    } else {
        garland.src = '../media/img/border2.png';
    }
    isFirstImage = !isFirstImage;
}

// Меняем изображение каждую секунду
setInterval(toggleGarland, 500);

// Запускаем сразу первое переключение
toggleGarland();