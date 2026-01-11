const firstElement = document.getElementById("btn1");
const lastElement = document.getElementById("btn2");
const nextElement = document.getElementById("btn3");
const prevElement = document.getElementById("btn4");
const addNewElement = document.getElementById("btn5");
const removeElement = document.getElementById("btn6");
const addNewElToStart = document.getElementById("btn7");

const e = document.getElementById("list"); 
const items = e.children;
let current = items[0];

firstElement.onclick = () => {
    current.classList.remove("select");
    current = items[0];
    current.classList.add("select");
}

lastElement.onclick = () => {
    current.classList.remove("select");
    current = current.parentElement.lastElementChild;
    current.classList.add("select");    
}

nextElement.onclick = () => {
   current.classList.remove("select");
   current = current.nextElementSibling || items[0];
   current.classList.add("select");
}

prevElement.onclick = () => {
    current.classList.remove("select");
    current = current.previousElementSibling || current.parentElement.lastElementChild;
    current.classList.add("select");
}

addNewElement.onclick = () => {
    const li = document.createElement("li");
    li.textContent = "List Item " + (items.length + 1);
    e.appendChild(li);
    current = items[items.length - 1];
}

removeElement.onclick = () => {
    current.remove();
}   

addNewElToStart.onclick = () => {
    let text = items[0].textContent;
    let sep = text.split(" ");
    let count = parseInt(sep[sep.length - 1]) - 1;
    const li = document.createElement("li");
    li.textContent = "List Item " + count;
    e.prepend(li);
    current = items[0];
}