// const button = document.querySelector('button');
// button.addEventListener('click', isToggled);

const buttons = document.querySelectorAll('button');
// console.log(buttons);
buttons.forEach((button) => 
button.addEventListener('click', function(){
    buttons.forEach(btn => btn.classList.add('btn-active'));
    button.classList.remove('btn-active');
}));

// buttons.forEach((button) => 
// button.addEventListener('click', isToggled));

// function isToggled(e){
//     button.classList.toggle('btn-active');
// }