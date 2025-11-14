let btn = document.querySelector ('#btn');
let h1 =document.querySelector ('h1');
let p =document.querySelector ('p');
let box =document.querySelector ('.color-box');

btn.addEventListener ("click", function randomHex() {
    let random = "#" + Math.floor(Math.random() * 16777215).toString(16);
    box.style.backgroundColor = random;
    p.textContent = random;
} )