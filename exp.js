const form = document.getElementById('expense-form');
const nameInput = document.getElementById('expense-name');
const amountInput = document.getElementById('expense-amount');
const list = document.getElementById('expense-list');
const balanceDisplay = document.getElementById('balance');

let totalBalance = 0;

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = nameInput.value.trim();
  const amount = parseFloat(amountInput.value);

  if (name === '' || isNaN(amount) || amount <= 0) return;

  // Create new list item
  const li = document.createElement('li');
  li.innerHTML = `
    ${name} - ₹<span>${amount.toFixed(2)}</span>
    <button class="delete-btn">X</button>
  `;

  list.appendChild(li);

  // Update balance
  totalBalance += amount;
  updateBalance();

  // Clear inputs
  nameInput.value = '';
  amountInput.value = '';
});

// Delete expense
list.addEventListener('click', (e) => {
  if (e.target.classList.contains('delete-btn')) {
    const li = e.target.parentElement;
    const amount = parseFloat(li.querySelector('span').textContent);

    totalBalance -= amount;
    updateBalance();

    li.remove();
  }
});

function updateBalance() {
  balanceDisplay.textContent = `₹${totalBalance.toFixed(2)}`;
}
updateBalance();
