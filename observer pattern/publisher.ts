import { Subscriber } from "./subscribers";

interface Publisher {
  attach(sub: Subscriber): void;
  detach(sub: Subscriber): void;
  notify(data: any): void;
}

export class Order implements Publisher {
  private subscribers: Subscriber[] = [];

  public attach(sub: Subscriber): void {
    this.subscribers.push(sub);
  }

  public detach(sub: Subscriber): void {
    this.subscribers = this.subscribers.filter((s) => s !== sub);
  }

  public notify(orderId: string) {
    this.subscribers.forEach((sub) => sub.update(orderId));
  }

  public OrderTake(orderId: string) {
    console.log("Order Taken");
    this.notify(orderId);
  }
}
