import { data_pizza } from "./data_pizza.js"
import { addToppingImage, getPrice, show } from "./methods.js"
import select_pizza_user from "./order.js"

// Выбор коржа
document.querySelector("#pizza").addEventListener("click", (e) => {
    if (e.target.tagName === 'INPUT') {
        const isSize = data_pizza.pizza_size[e.target.id];
        if (isSize > 0) {
            select_pizza_user.pizza_size = {
                price: isSize,
                type: e.target.id
            } 
            show(getPrice(select_pizza_user))
        } else {
            throw new Error("Вы укразали не верный размер пицы");
        }
    }
});
//

let sauceCount = 0;
let toppingCount = 0;
document.querySelector(".ingridients").addEventListener("click", (e) => {
    //соус получаем по нажытию который выбрал пользовалтель
    if (e.target.id === "sauceClassic" || e.target.id === "sauceBBQ" || e.target.id === "sauceRikotta") {
       // Добавляем ищобрадение соуса на корж
        addToppingImage(e.target.src, e.target.id);
        // почаем соус из БД
        const isSause = data_pizza.sauce[e.target.id];
        // проверяем есть ли соус
        if (isSause.title === e.target.id) {
            sauceCount ++;

            // добавалям информацтю о выбраном сокс у к заказу
            select_pizza_user.sauce.push({
                name : isSause.name,
                title: isSause.title,
                size : select_pizza_user.pizza_size.type,
                price: isSause.price[select_pizza_user.pizza_size.type] 
            })
            show(getPrice(select_pizza_user), sauceCount, toppingCount)
        }
    } else if (e.target.id === "moc1" || e.target.id === "moc2" || e.target.id === "moc3" || e.target.id === "telya" || e.target.id === "vetch1" || e.target.id === "vetch2") {
        // Добавляем изображение топинга на корж
        addToppingImage(e.target.src, e.target.id);
        // получаем топинг из БД
        const isTopping = data_pizza.toppings[e.target.id];
        // проверяем есть ли топинг
        if (isTopping.title === e.target.id) {
            toppingCount++;
            // добавалям информацтю о выбраном топинге у к заказу
            select_pizza_user.toppings.push({
                name : isTopping.name,
                title: isTopping.title,
                size : select_pizza_user.pizza_size.type,
                price: isTopping.price[select_pizza_user.pizza_size.type] 
            })
            show(getPrice(select_pizza_user), sauceCount, toppingCount)
        }
    }
})

show(getPrice(select_pizza_user))