interface PaymentGateway {
  makePayment(amount: number): void;
  isSuccessfull(): boolean;
  getTransactionId(): string;
}

class InHousePaymentAdaptor implements PaymentGateway {
  private transactionId: string;
  private paymentSuccessfull: boolean;
  makePayment(amount: number): void {
    this.transactionId = "TXN_" + Date.now();
    this.paymentSuccessfull = true;
    console.log(this.getTransactionId());
  }

  isSuccessfull(): boolean {
    return this.paymentSuccessfull;
  }

  getTransactionId(): string {
    return this.transactionId;
  }
}

class LegacyGateway {
  private transactionReference: string;
  private isPaymentSuccessful: boolean;

  executeTransaction(totalAmount: number): void {
    this.transactionReference =
      "TXN_" + Date.now() * 1000000 + Math.floor(Math.random() * 1000000);
    this.isPaymentSuccessful = true;
    console.log(
      "LegacyGateway: Transaction executed successfully. Txn ID: " +
        this.transactionReference,
    );
  }

  checkStatus(transactionReference: string): boolean {
    return this.isPaymentSuccessful;
  }

  getReferenceNumber(): string {
    return this.transactionReference;
  }
}

class LegacyGatewayAdaptor implements PaymentGateway {
  private transactionId: string;
  constructor(private readonly legacyProcessor: LegacyGateway) {}

  makePayment(amount: number): void {
    this.legacyProcessor.executeTransaction(amount);
    this.transactionId = this.legacyProcessor.getReferenceNumber();
  }

  isSuccessfull(): boolean {
    return this.legacyProcessor.checkStatus(this.transactionId);
  }

  getTransactionId(): string {
    return this.legacyProcessor.getReferenceNumber();
  }
}

class CheckOut {
  constructor(private paymentProcessor: PaymentGateway) {}

  pay(amount: number): string {
    this.paymentProcessor.makePayment(amount);
    if (this.paymentProcessor.isSuccessfull()) {
      return this.paymentProcessor.getTransactionId();
    } else {
      return "Payment failed";
    }
  }
}

let paymentProcessor: PaymentGateway = new InHousePaymentAdaptor();
const modernCheckout = new CheckOut(paymentProcessor);
modernCheckout.pay(500);

paymentProcessor = new LegacyGatewayAdaptor(new LegacyGateway());
const modernCheckout2 = new CheckOut(paymentProcessor);
modernCheckout2.pay(1000);
