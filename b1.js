class CreditCardPayment {
    constructor(amount) {
        this.method = "Credit Card";
        this.amount = amount;
        this.fee = Math.round(amount * 0.02);
    }
}

class EWalletPayment {
    constructor(amount) {
        this.method = "E-Wallet";
        this.amount = amount;
        this.fee = 1500;
    }
}

class PaymentFactory {
    static createPayment(type, amount) {
        if (typeof amount !== "number" || amount <= 0) {
            throw new Error("Invalid amount!");
        }

        if (amount > 5000000) {
            throw new Error("Amount exceeds limit!");
        }

        type = type.toLowerCase();

        if (type === "card") {
            return new CreditCardPayment(amount);
        } else if (type === "ewallet") {
            return new EWalletPayment(amount);
        } else {
            throw new Error("Unknown payment type!");
        }
    }
}

class PaymentGateway {
    static instance;

    constructor() {
        if (PaymentGateway.instance) {
            return PaymentGateway.instance;
        }

        this.transactions = [];
        this.nextId = 1;

        PaymentGateway.instance = this;
    }

    process(type, amount) {
        const payment = PaymentFactory.createPayment(type, amount);

        const id = `TRX-${String(this.nextId).padStart(3, "0")}`;

        const total = payment.amount + payment.fee;

        this.transactions.push({
            id,
            payment
        });

        this.nextId++;

        console.log(
            `${id} | ${payment.method} | Rp${payment.amount} + fee Rp${payment.fee} = Rp${total}`
        );
    }

    report() {
        const totalFee = this.transactions.reduce(
            (total, trx) => total + trx.payment.fee,
            0
        );

        console.log(`Jumlah transaksi: ${this.transactions.length}`);
        console.log(`Pendapatan fee: Rp${totalFee}`);
    }
}

const g1 = new PaymentGateway();
const g2 = new PaymentGateway();

console.log("Gateway sama:", g1 === g2);

g1.process("card", 150000);
g2.process("ewallet", 50000);
g1.process("card", 200000);

try {
    PaymentFactory.createPayment("cash", 1000);
} catch (error) {
    console.log("Error:", error.message);
}

try {
    PaymentFactory.createPayment("ewallet", -500);
} catch (error) {
    console.log("Error:", error.message);
}

try {
    PaymentFactory.createPayment("card", 9000000);
} catch (error) {
    console.log("Error:", error.message);
}

g2.report();