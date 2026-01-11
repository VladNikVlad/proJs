let btn = document.getElementById("btn");
let tbody = document.getElementById("tbody");
let tfoot = document.getElementById("sudents_count")
let counter = 0;

btn.onclick = function () {

    let student = prompt("group, name, lastname, cours");
    let data = student.split(".");
    
    if(!Array.isArray(data) || data.length < 3){
        console.error("ERRORRRRRRRRR")
        return;
    }

    let patern = `<tr><td>${data[0]}</td><td>${data[1]}</td><td>${data[2]}</td><td>${data[3]}</td></tr>`;
    tbody.innerHTML += patern
    counter++;
    
    tfoot.innerHTML = counter;
}