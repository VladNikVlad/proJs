
/* 
task 3  
Використовуючи бібліотеку bootstrap створіть форму у якій запитати у користувача данні.
Ім'я, Прізвище (Українською)
Список з містами України 
Номер телефону у форматі +380XX XXX XX XX - Визначити код оператора та підтягувати логотип оператора. 
Пошта 

email@text.com?.ua
Якщо поле має помилку показати червоний хрестик  біля поля ❌,  якщо помилки немає показати зелену галочку ✅

Перевіряти данні на етапі втрати change та коли йде натискання кнопки відправити дані 
*/

const validate = (text, pattern) =>  {
    return pattern.test(text)
}

const tel = document.querySelector("#userPhone");

tel.addEventListener("change", () => {
    tel.classList.remove("success", "error", "kyivstar")

    let phone = tel.value.replace(/\s/g, '');
    if(validate(phone, /^\+380(67|68|97|96)\d{3}\d{2}\d{2}$/)){
        tel.classList.add("kyivstar")
        tel.classList.add("success")
    } else if (validate(phone, /^\+380(67|68|97|96)\d{3}\d{2}\d{2}$/)) {

    } else {
        tel.classList.add("error")
    }
});

const email = document.querySelector("#userEmail");

email.addEventListener("change", () => {
    email.classList.remove("success", "error", "input-error");
    const error = document.getElementById("email-error");

    if (validate(email.value, /^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
        email.classList.add("success");
        email.classList.add("input-success");
    } else {
        email.classList.add("error");
        email.classList.add("input-error");
    }
});


// города
const citys = document.querySelector("#citys");
citys.placeholder = data[0].city
const city = data.map( misto => {
    return `<option value="${misto.city}">` 
})
document.getElementById("list").innerHTML = city.join("")
console.log(city);

