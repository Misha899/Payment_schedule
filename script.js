document.getElementById('today').valueAsDate = new Date();
document.getElementById('billDate').valueAsDate = new Date();

function toggleDateInput() {
    let isChecked = document.getElementById('lastDayCheck').checked;
    document.getElementById('billDate').disabled = isChecked;
}

function count() {
    let money = Number(document.getElementById('money').value);
    let todayStr = document.getElementById('today').value;
    let tariff = Number(document.getElementById('tariff').value);
    
    let isLastDayMode = document.getElementById('lastDayCheck').checked;
    let specificBillDateStr = document.getElementById('billDate').value;

    if (money < 0 || tariff <= 0 || !todayStr) {
        alert("Перевірте введені дані!");
        return;
    }

    let currentDate = new Date(todayStr); 
    let nextPayDate; 

    if (isLastDayMode) {
        nextPayDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    } else {
        if (!specificBillDateStr) {
            alert("Виберіть дату списання!");
            return;
        }
        let chosenDate = new Date(specificBillDateStr);
        let dayX = chosenDate.getDate(); 
        
        nextPayDate = new Date(currentDate.getFullYear(), currentDate.getMonth(), dayX);
    }

    if (nextPayDate <= currentDate) {
         if (isLastDayMode) {
             nextPayDate = new Date(currentDate.getFullYear(), currentDate.getMonth() + 2, 0);
         } else {
             nextPayDate.setMonth(nextPayDate.getMonth() + 1);
         }
    }

    while (money >= tariff) {
        money = money - tariff; 

        if (isLastDayMode) {
            nextPayDate = new Date(nextPayDate.getFullYear(), nextPayDate.getMonth() + 2, 0);
        } else {
            nextPayDate.setMonth(nextPayDate.getMonth() + 1);
        }
    }

    let d = nextPayDate.getDate();
    let m = nextPayDate.getMonth() + 1;
    let y = nextPayDate.getFullYear();

    if (d < 10) d = '0' + d;
    if (m < 10) m = '0' + m;

    document.getElementById('result').innerText = "Поповнити до: " + d + "." + m + "." + y;
}