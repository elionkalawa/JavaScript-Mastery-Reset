const createBankAccount = (initialBalance) => {
  balance = initialBalance;

  return {
    deposit(amount) {
      return (balance += amount);
    },
    withdraw(amount) {
      return balance -= amount;
    },
    getBalance() {
      return balance;
    },
  };
};
const account = createBankAccount(1000)

console.log(account.withdraw(200));
console.log(account.deposit(500));

console.log(account.getBalance());
