let transactions = new Array();

const form = document.getElementById('transaction-form');
const list = document.getElementById('transaction-list');
const balanceEl = document.getElementById('balance');
const incomeEl = document.getElementById('income');
const expenseEl = document.getElementById('expense');
const adviceEl = document.getElementById('assistant-advice');
const donutChart = document.getElementById('donutChart');
const chartPercent = document.getElementById('chartPercent');

function updateDashboard() {
    const income = transactions
        .filter(t => t.type === 'income')
        .reduce((acc, t) => acc + t.amount, 0);

    const expense = transactions
        .filter(t => t.type === 'expense')
        .reduce((acc, t) => acc + t.amount, 0);

    const balance = income - expense;

    balanceEl.innerText = `${balance.toFixed(2)} دج`;
    incomeEl.innerText = `${income.toFixed(2)} دج`;
    expenseEl.innerText = `${expense.toFixed(2)} دج`;

    updateDonutChart(income, expense);
    generateAdvice(income, expense, balance);
}

function updateDonutChart(income, expense) {
    const total = income + expense;
    if (total === 0) {
        donutChart.style.background = 'conic-gradient(#e0e0e0 0% 100%)';
        chartPercent.innerText = '0%';
        return;
    }

    const incomePct = (income / total) * 100;
    donutChart.style.background = `conic-gradient(#2ecc71 0% ${incomePct}%, #e74c3c ${incomePct}% 100%)`;
    chartPercent.innerText = `${Math.round(incomePct)}% دخل`;
}

function generateAdvice(income, expense, balance) {
    if (income === 0 && expense === 0) {
        adviceEl.innerText = "أضف معاملاتك المالية ليقوم المساعد بتحليل وضعك المالي وتقديم النصائح.";
        return;
    }

    const expenseRatio = income > 0 ? (expense / income) * 100 : 100;

    if (balance < 0) {
        adviceEl.innerText = "⚠️ تنبيه: مصاريفك تتجاوز دخلك! يُنصح بمراجعة النفقات غير الضرورية فوراً.";
    } else if (expenseRatio > 80) {
        adviceEl.innerText = `📊 ملاحظة: لقد أنفقت ${expenseRatio.toFixed(0)}% من دخلك. حاول تقليل المصاريف للادخار.`;
    } else {
        adviceEl.innerText = `✅ وضعك المالي ممتاز! معدل ادخارك الحالي هو ${(100 - expenseRatio).toFixed(0)}% من دخلك.`;
    }
}

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const desc = document.getElementById('desc').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const type = document.getElementById('type').value;

    const transaction = { id: Date.now(), desc, amount, type };
    transactions.push(transaction);

    const li = document.createElement('li');
    li.innerHTML = `
        <span>${desc}</span>
        <span class="${type === 'income' ? 'plus' : 'minus'}">
            ${type === 'income' ? '+' : '-'}${amount.toFixed(2)} دج
        </span>
    `;
    list.appendChild(li);

    updateDashboard();
    form.reset();
});
