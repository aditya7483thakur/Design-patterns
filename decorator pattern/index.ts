interface Coffee {
  cost(): number;
  description(): string;
}

class SimpleCoffee implements Coffee {
  public cost(): number {
    return 100;
  }

  public description(): string {
    return "Simple coffee";
  }
}

class MasalaCoffee implements Coffee {
  public cost(): number {
    return 200;
  }

  public description(): string {
    return "Masala coffee";
  }
}

class MilkDecorator implements Coffee {
  constructor(private coffee: Coffee) {}

  cost(): number {
    return this.coffee.cost() + 20;
  }

  description(): string {
    return this.coffee.description() + ", Milk";
  }
}

class SugarDecorator implements Coffee {
  constructor(private coffee: Coffee) {}

  cost(): number {
    return this.coffee.cost() + 10;
  }

  description(): string {
    return this.coffee.description() + ", Sugar";
  }
}

let scoffee: Coffee = new SimpleCoffee();
let mcoffee: Coffee = new MasalaCoffee();
let smcoffee: Coffee = new MilkDecorator(scoffee);
let mmcoffee: Coffee = new SugarDecorator(mcoffee);

console.log(scoffee.description(), scoffee.cost()); // Simple coffee 100
console.log(smcoffee.description(), smcoffee.cost()); // Simple coffee, Milk 120
console.log(mcoffee.description(), mcoffee.cost()); // Masala coffee 200
console.log(mmcoffee.description(), mmcoffee.cost()); // Masala coffee, Sugar 210
