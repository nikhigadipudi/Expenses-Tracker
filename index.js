let expenses = [];


const expenseForm = document.getElementById('expense-form');
const themeToggle = document.getElementById('theme-toggle');
const clearBtn = document.getElementById('clear-btn');





expenseForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const category = document.getElementById('category').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const date = document.getElementById('date').value;

    expenses.push({
        category,
        amount,
        date
    });
    updateReport();
    expenseForm.reset();
});


clearBtn.addEventListener('click', () => {
    expenses = [];
    updateReport();
});

function updateReport() {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    document.getElementById('total-amount').textContent = `$${total.toFixed(2)}`;


    const breakdown = expenses.reduce((acc, exp) => {
        acc[exp.category] = (acc[exp.category] || 0) + exp.amount;
        return acc;
    }, {});

    const catList = document.getElementById('category-list');
    const percList = document.getElementById('percentage-list');
    catList.innerHTML = '';
    percList.innerHTML = '';

    let maxVal = -1,
        minVal = Infinity,
        maxCat = 'N/A',
        minCat = 'N/A';

    Object.keys(breakdown).forEach(cat => {
        const val = breakdown[cat];
        const perc = ((val / total) * 100).toFixed(1);


        if (val > maxVal) {
            maxVal = val;
            maxCat = cat;
        }
        if (val < minVal) {
            minVal = val;
            minCat = cat;
        }


        catList.innerHTML += `<li>${cat}: $${val.toFixed(2)}</li>`;
        percList.innerHTML += `<p>${cat}: ${perc}%</p>`;
    });

    document.getElementById('high-cat').textContent = `${maxCat} ($${maxVal > -1 ? maxVal.toFixed(2) : '0.00'})`;
    document.getElementById('low-cat').textContent = `${minCat} ($${minVal !== Infinity ? minVal.toFixed(2) : '0.00'})`;
}


const themeBtn = document.getElementById('theme-toggle');


themeBtn.onclick = function() {
    document.body.classList.toggle('dark-mode');


    if (document.body.classList.contains('dark-mode')) {
        themeBtn.textContent = " Light Mode";
    } else {
        themeBtn.textContent = " Dark Mode";
    }
};