export interface Subscriber {
  update(data: any): void;
}

export class EmailSubscriber implements Subscriber {
  public update(orderId: string) {
    console.log("Email sent for orderId:", orderId);
  }
}

export class MessageSubscriber implements Subscriber {
  public update(orderId: string) {
    console.log("Message sent for orderId:", orderId);
  }
}

export class AnalyticsSubscriber implements Subscriber {
  public update(orderId: string) {
    console.log("Analytics data added for orderId:", orderId);
  }
}

export class DBSubscriber implements Subscriber {
  public update(orderId: string) {
    console.log("Update DB for orderId:", orderId);
  }
}
