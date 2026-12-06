import ExpenseItem from './ExpenseItem.jsx'

function ExpenseList({ expenses }) {
if (expenses.length === 0) {
    return <p className="empty">No expenses yet</p>
  }
  return (
    <ul>
      {expenses.map((expense) => (
        <ExpenseItem key={expense.id} expense={expense} />
      ))}
    </ul>
  );
}

export default ExpenseList