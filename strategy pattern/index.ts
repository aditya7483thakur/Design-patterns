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

const PayByUpi = new PaymentService(new UpiPayment());
const PayByCard = new PaymentService(new CardPayment());

PayByUpi.pay("100");
PayByCard.pay("400");
