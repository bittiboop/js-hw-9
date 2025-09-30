class Animal{
    constructor(name,age){
        this.name = name;
        this.age = age;
    }
    makeSound(){
        return "...";
    }
    feedAnimal(food){
        return `...`;
    }
}
class Dog extends Animal{
    constructor(name,age){
        super(name,age);
    }
    makeSound(){
        return "Woof!";
    }
    feedAnimal(food){
        return food === "meat" ? `${this.name} is eating meat.` : `${this.name} cannot eat this food.`;
    }
}
class Cat extends Animal{
    constructor(name,age){
        super(name,age);
    }
    makeSound(){
        return "Meow!";
    }
    feedAnimal(food){
        return food === "fish" ? `${this.name} is eating fish.` : `${this.name} cannot eat this food.`;
    }
}
class Parrot extends Animal{
    constructor(name,age){
        super(name,age);
    }
    makeSound(){
        return "Hello!";
    }
    feedAnimal(food){
        return food === "seeds" ? `${this.name} is eating seeds.` : `${this.name} cannot eat this food.`;
    }
}

class Zoo{
    constructor(){
        this.animals = [];
    }
    addAnimal(animal){
        animal instanceof Animal ? this.animals.push(animal) : console.log("Only animals can be added to the zoo.");
    }
    makeAllSounds(){
        return{
            sounds: this.animals.map(animal => `${animal.name} says ${animal.makeSound()}`)
        }
    }
}

