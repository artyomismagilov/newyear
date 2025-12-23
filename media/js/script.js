var garland = document.querySelector(`img#garland`);
var header = document.querySelector(`header#header`);
var main = document.querySelector(`div#main`);
var footer = document.querySelector(`footer#footer`);

let isFirstImage = true;

function toggleGarland() {
    if (isFirstImage) {
        garland.src = '../media/img/garland2.svg';
    } else {
        garland.src = '../media/img/garland.svg';
    }
    isFirstImage = !isFirstImage;
}

function toggleGarland1() {
    if (isFirstImage) {
       header.style.backgroundColor = "rgb(2, 60, 33)";
       main.style.backgroundColor = "#7b191d";
       footer.style.backgroundColor = "rgb(2, 60, 33)";
    } else {
        header.style.backgroundColor = "#7b191d";
       main.style.backgroundColor = "rgb(2, 60, 33)";
       footer.style.backgroundColor = "#7b191d";
    }
    isFirstImage = !isFirstImage;
}
setInterval(toggleGarland1, 1000);

// Меняем изображение каждую секунду
setInterval(toggleGarland, 500);

// Запускаем сразу первое переключение
toggleGarland1();

toggleGarland();