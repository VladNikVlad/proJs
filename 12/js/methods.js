import { data_pizza } from "./data_pizza.js";
//import select_pizza_user from "./order.js"

function show(summ = 0, sauce = 0, topping = 0) {
    document.querySelector("#price").innerText = summ;
    document.querySelector("#sauce").innerText = sauce;
    document.querySelector("#topping").innerText = topping;
};

// Прощет цены
function getPrice(pizza) {
    let price = 0;
    const cake = pizza.pizza_size.price;

    if (!cake) {
        throw new Error(`прошищошла ошыбка`);
    }
    price += cake;

   const sauce = pizza.sauce.reduce((a, b)=>{
    const sp =  pizza.pizza_size.type === b.size ? b.price : data_pizza.sauce[b.title].price[pizza.pizza_size.type];
    return a + sp
   }, 0);

   const toppings = pizza.toppings.reduce((a, b)=>{
    const tp =  pizza.pizza_size.type === b.size ? b.price : data_pizza.toppings[b.title].price[pizza.pizza_size.type];
    return a + tp
   }, 0);

   price += toppings + sauce;
    return price.toFixed(2);    
}

function addToppingImage (src, alt) {
    const CAKE = document.querySelector(".table");
    const newImage = document.createElement("img");
    newImage.alt = alt;
    newImage.src = src;
    CAKE.append(newImage)
}


export { show, getPrice, addToppingImage }