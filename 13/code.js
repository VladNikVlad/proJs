/*
const promise = new Promise(function (resolve, reject) {
    setTimeout(() => {
        resolve()
    }, 4000)

    setTimeout(() => {
        reject()
    }, 3000)
});


function fulfild () {
    console.log("hi"); 
};

function error () {
    console.error("error")
};

promise.then(fulfild).catch(error);


async function async_name (params) {
    db.user_name = params
}

const fn = async () => {
    const result = await async_name("Ivan") 
}
*/

// AJAX 
// https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json

/*
function show_exchange() {

    // readyState = 0 
    const xhr = new XMLHttpRequest();
    console.log(xhr.readyState);

    // readyState = 1
    xhr.open('GET', 'https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json')


    xhr.send()
    document.querySelector(".modal-loader").classList.add("active")
    // readyState = 2

    xhr.addEventListener("readystatechange", () => {
        if (xhr.status >= 200 && xhr.status < 300 && xhr.readyState === 4) {
            const data = JSON.parse(xhr.response);
            console.log(data);
            if (Array.isArray(data) && data.length > 0) {
                data.forEach(show)
            }else{
                throw new Error("")
            }
            document.querySelector(".modal-loader").classList.remove("active")
        } else if (xhr.status < 200 && xhr.status >= 300 && xhr.readyState === 4) {
            throw new Error("")
        }
    });

    function show(obj, index) {
        const { cc, exchangedate, txt, rate } = obj;
        const pattern = `<tr><td>${index + 1}</td><td>${cc}</td><td>${txt}</td><td>${rate}</td><td>${exchangedate}</td></tr>`;
        document.querySelector("tbody").insertAdjacentHTML('beforeend', pattern)
    }
}

document.querySelector(".getExchange").addEventListener("click", show_exchange)
*/

// FETCH
//v1  
/*
const req = fetch("https://bank.gov.ua/NBUStatService/v1/statdirectory/exchange?json");


const result = req.then((data) => { return data.json() })

result.then((data) => { console.log(data);
 })
*/
/*
function show_exchange() {
document.querySelector(".modal-loader").classList.add("active")
req
.then(data => data.json())
.then(data => { 
    if(Array.isArray(data) && data.length > 0){
         data.forEach(show)
    }
    document.querySelector(".modal-loader").classList.remove("active")
})
.catch((error) => {
    throw new Error(error)
})
}

function show(obj, index) {
        const { cc, exchangedate, txt, rate } = obj;
        const pattern = `<tr><td>${index + 1}</td><td>${cc}</td><td>${txt}</td><td>${rate}</td><td>${exchangedate}</td></tr>`;
        document.querySelector("tbody").insertAdjacentHTML('beforeend', pattern)
    }
document.querySelector(".getExchange").addEventListener("click", show_exchange)
*/
// v2

const req = async (url) => {
    const data = await fetch(url);
    return data.json();
};

async function all () {

}

req("https://fakestoreapi.com/products").then((info)=>{
    console.log(info);
    
  if (Array.isArray(info) && info.length > 0) {
        info.forEach(show)
    }
}).catch((error) => {
    console.error(error)
});


function show(obj, index) {
    const { id, category, description, title, price } = obj;
    const pattern = `<tr><td>${id}</td><td>${category}</td><td>${title}</td><td>${price}</td><td>${description}</td></tr>`;
    document.querySelector("tbody").insertAdjacentHTML('beforeend', pattern)
}