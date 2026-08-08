const themebtn= document.getElementById('theme-btn');
const upbtn= document.getElementById('up-btn');
const counterval=document.getElementById('counter-val');

let count=0;

upbtn.addEventListener('click',()=>{
    count++;
    counterval.textContent = count;
});
themebtn.addEventListener('click', ()=>{
    document.body.classList.toggle('dark-theme');
    document.body.classList.toggle('light-theme');
});