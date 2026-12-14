function calculateBudget() {
    const country = document.getElementById('country').value;
    const days = document.getElementById('days').value;
    const style = document.getElementById('style').value;
    const result = document.getElementById('budget-result');

    if (days===''||days <1) {
        result.textContent = 'Please enter at least 1 day';
        return;
    }

    let dailyCost = 0;

    if (country === 'China') {
        dailyCost= 35;
    } else if (country === 'Japan') {
        dailyCost = 55;
    } else if (country === 'South Korea') {
        dailyCost = 40;
    } else if (country === 'Philippines') {
        dailyCost= 25;
    }

    if (style === 'Mid-Range') {
        dailyCost = dailyCost * 2;
    }

    let total = dailyCost * days;
    result.textContent = 'Estimated total: €' + total + ' (€' + dailyCost + '/day)';
}

