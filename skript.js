const burger = document.querySelector('.burger');
const nav = document.querySelector('.nav-links');

burger.onclick = () => {
    nav.classList.toggle('nav-active');
    burger.classList.toggle('toggle');
};