function ExpenseItem({ expense, onDelete }) {

  return (
 
      <li className="expense-item">
      <div className="expense-info">
        <span className="expense-title">{expense.title}</span>
      </div>
      <span className="expense-amount">₦{expense.amount.toLocaleString()}</span>
      <button
        type="button"
        className="btn btn-delete"
        onClick={() => onDelete(expense.id)}
        aria-label={`Delete ${expense.title}`}
      >
        Delete
      </button>
    </li>
    
  )
}

export default ExpenseItem
