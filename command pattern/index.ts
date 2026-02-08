interface command {
  execute(): void;
  undo(): void;
}

class Light {
  on() {
    console.log("Light ON");
  }
  off() {
    console.log("Light OFF");
  }
}

class Thermostat {
  private temp = 20;

  setTemperature(t: number) {
    this.temp = t;
    console.log("Temp set to", t);
  }

  getCurrentTemperature() {
    return this.temp;
  }
}

class LightOnCommand implements command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.on();
  }

  undo(): void {
    this.light.off();
  }
}

class LightOffCommand implements command {
  constructor(private light: Light) {}

  execute(): void {
    this.light.off();
  }

  undo(): void {
    this.light.on();
  }
}

class SetTemperatureCommand implements command {
  private prevTemp!: number;

  constructor(
    private thermostat: Thermostat,
    private newTemp: number,
  ) {}

  execute(): void {
    this.prevTemp = this.thermostat.getCurrentTemperature();
    this.thermostat.setTemperature(this.newTemp);
  }

  undo(): void {
    this.thermostat.setTemperature(this.prevTemp);
  }
}

class SmartButton {
  private history: command[] = [];

  setCommand(cmd: command) {
    this.history.push(cmd);
    cmd.execute();
  }

  undo() {
    const cmd = this.history.pop();
    cmd?.undo();
  }
}

const light = new Light();
const thermostat = new Thermostat();

const button = new SmartButton();

button.setCommand(new LightOnCommand(light));
button.setCommand(new SetTemperatureCommand(thermostat, 22));

button.undo(); // undo temp
button.undo(); // undo light on
