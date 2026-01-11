class Animal {
    constructor(food, location){
        this.food = food, 
        this.location = location
    }

    makeNoise(){
        console.log("якися звук");
    }

    eat(){
        console.log("тварина їсть ");
    }

    sleep(){
        console.log("Така тварина спить");
    }
}

class Dog extends Animal {
    constructor(food, location, bread) {
        super(food, location);
        this.bread = bread;
    }

    makeNoise() {
        console.log("Собака гавкає");
    }

    eat() {
        console.log("Собака їсть " + this.food);
    }
}

class Cat extends Animal {
    constructor(food, location, color){
        super(food, location);
        this.color = color;
    }

    makeNoise() {
        console.log("Кіт каже няв");
    }

    eat() {
        console.log("Кіт їсть " + this.food);
    }
}

class Hours extends Animal {
    constructor (food, location, speed){
        super(food, location);
        this.speed = speed;
    }

    makeNoise() {
        console.log("Кіт каже igogo");
    }

    eat() {
        console.log("Кінь їсть " + this.food);
    }
}


class Veterinarian{
    treatAnimal(animal){
        console.log("Тварина на прийомі:");
        console.log("Їжа:", animal.food);
        console.log("Місце:", animal.location);
        console.log("-------------------");
    }
}
