export default function calculateFinanceSummary(transactions) {
  const income = transactions
    .filter(txn => txn.type === 'income')
    .reduce((acc, txn) => acc + txn.amount, 0);

  const expenses = transactions
    .filter(txn => txn.type === 'expense')
    .reduce((acc, txn) => acc + txn.amount, 0);

  const net = income - expenses;

  return {
    income,
    expenses,
    net,
    total: transactions.length,
  };
}
