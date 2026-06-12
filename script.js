let budget = 0;
let expenses = [];
let editIndex = null;

const budgetInput = document.getElementById("budgetInput");
const budgetBtn = document.getElementById("budgetBtn");

const titleInput = document.getElementById("titleInput");
const amountInput = document.getElementById("amountInput");
const expenseBtn = document.getElementById("expenseBtn");

const totalBudget = document.getElementById("totalBudget");
const totalExpense = document.getElementById("totalExpense");
const balance = document.getElementById("balance");
const expenseList = document.getElementById("expenseList");

budgetBtn.addEventListener("click", () => {

    budget = Number(budgetInput.value);

    totalBudget.textContent = budget;

    updateSummary();
});

expenseBtn.addEventListener("click", () => {

    const title = titleInput.value.trim();
    const amount = Number(amountInput.value);

    if(title === "" || amount <= 0) return;

    if(editIndex === null){

        expenses.push({
            title,
            amount
        });

    }else{

        expenses[editIndex] = {
            title,
            amount
        };

        editIndex = null;
    }

    titleInput.value = "";
    amountInput.value = "";

    renderExpenses();
});

function renderExpenses(){

    expenseList.innerHTML = "";

    expenses.forEach((item,index)=>{

        expenseList.innerHTML += `
        <div class="expense-item">

            <div class="bar"></div>

            <div class="expense-name">${item.title}</div>

            <div class="expense-price">${item.amount}</div>

            <div class="actions">

                <i class="fa-solid fa-pen-to-square"
                onclick="editExpense(${index})"></i>

                <i class="fa-solid fa-trash"
                onclick="deleteExpense(${index})"></i>

            </div>

        </div>
        `;
    });

    updateSummary();
}

function updateSummary(){

    let total = expenses.reduce((sum,item)=> sum + item.amount,0);

    totalExpense.textContent = total;

    balance.textContent = budget - total;
}

function deleteExpense(index){

    expenses.splice(index,1);

    renderExpenses();
}

function editExpense(index){

    titleInput.value = expenses[index].title;
    amountInput.value = expenses[index].amount;

    editIndex = index;
}