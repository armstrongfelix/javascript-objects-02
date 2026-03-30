let bank = {
  accountHolder: "Ngozi Adeyemi",
  accountNumber: "0123456789",
  balance: 250000,
  transactions: [5000, -12000, 30000, -8500, 15000],
};

function getAccountBalance(account) {
  console.log(`Customer Name: ${account.accountHolder}`);
  for (i = 0; i < account.transactions.length; i++) {
    account.balance = account.balance + account.transactions[i];
  }
  console.log(`Account Balance: ${account.balance}`);
}
getAccountBalance(bank);
