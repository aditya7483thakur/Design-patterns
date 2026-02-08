interface PaymentStrategy {
  pay(amount: string): void;
}

class UpiPayment implements PaymentStrategy {
  pay(amount: string): void {
    console.log("Paid via UPI:", amount);
  }
}

class CardPayment implements PaymentStrategy {
  pay(amount: string): void {
    console.log("Paid via Card:", amount);
  }
}

class RazorPayPayment implements PaymentStrategy {
  pay(amount: string): void {
    console.log("Paid via RazorPay:", amount);
  }
}

class NetBankingPayment implements PaymentStrategy {
  pay(amount: string): void {
    console.log("Paid via NetBanking:", amount);
  }
}

class PaymentService {
  private strategy: PaymentStrategy;
  constructor(strategy: PaymentStrategy) {
    this.strategy = strategy;
  }
  pay(amount) {
    this.strategy.pay(amount);
  }
}

enum PaymentType {
  CARD = "CARD",
  NET_BANKING = "NET_BANKING",
  RAZOR_PAY = "RAZOR_PAY",
  UPI = "UPI",
}

class PaymentFactory {
  public createPayment(paymentType: PaymentType): PaymentStrategy {
    switch (paymentType) {
      case PaymentType.CARD:
        return new CardPayment();

      case PaymentType.NET_BANKING:
        return new NetBankingPayment();

      case PaymentType.RAZOR_PAY:
        return new RazorPayPayment();

      case PaymentType.UPI:
        return new UpiPayment();

      default:
        throw new Error("Payment type not allowed");
    }
  }
}

const factory = new PaymentFactory();

// CARD payment
const cardStrategy = factory.createPayment(PaymentType.CARD);
const paymentService1 = new PaymentService(cardStrategy);
paymentService1.pay("100");

// RAZOR PAY payment
const razorStrategy = factory.createPayment(PaymentType.RAZOR_PAY);
const paymentService2 = new PaymentService(razorStrategy);
paymentService2.pay("400");
