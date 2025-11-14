
// lets start the game 

let h1 = document.querySelector ("h1");
let dec = document.querySelector ("#dec");
let reset = document.querySelector ("#reset");
let inc = document.querySelector ("#inc");
let tamim = 0;

inc.addEventListener('click', function  () {
    tamim++;
    h1.innerHTML = tamim;
});
reset.addEventListener('click', function  () {
    tamim =0;
    h1.innerHTML = tamim;
});
dec.addEventListener('click', function  () {
    tamim--;
    h1.innerHTML = tamim;
});

