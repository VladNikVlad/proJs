const animals = [
	new Dog("кістка", "boodka", "Djek rassel terier"),
	new Cat("М'ясо", "диван", "Rudy"),
	new Hours("Oves", "ctoylo", "120km")
]

const vet = new Veterinarian();

for (const animal of animals) {
  animal.makeNoise();  
  animal.eat();      
  vet.treatAnimal(animal);
}