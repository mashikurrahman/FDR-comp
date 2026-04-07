document.addEventListener('DOMContentLoaded', () => {
    const loanAmountInput = document.getElementById('loan-amount');
    const interestRateInput = document.getElementById('interest-rate');
    const tenureInput = document.getElementById('tenure');

    const amountOut = document.getElementById('amount-out');
    const rateOut = document.getElementById('rate-out');
    const tenureOut = document.getElementById('tenure-out');

    const emiResult = document.getElementById('emi-result');
    const totalInterestDisplay = document.getElementById('total-interest');
    const totalPayableDisplay = document.getElementById('total-payable');

    const ctx = document.getElementById('emiChart').getContext('2d');
    let emiChart;

    function initChart() {
        emiChart = new Chart(ctx, {
            type: 'doughnut',
            data: {
                labels: ['Principal', 'Interest'],
                datasets: [{
                    data: [1000000, 0],
                    backgroundColor: ['#2563eb', '#f1f5f9'],
                    borderColor: ['#fff', '#fff'],
                    borderWidth: 2,
                    hoverOffset: 10
                }]
            },
            options: {
                cutout: '75%',
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }

    function calculateEMI() {
        const principal = parseFloat(loanAmountInput.value);
        const annualRate = parseFloat(interestRateInput.value);
        const tenureYears = parseInt(tenureInput.value);

        // Update UI Outputs
        amountOut.textContent = principal.toLocaleString();
        rateOut.textContent = annualRate.toFixed(1);
        tenureOut.textContent = tenureYears;

        // Formula: [P x R x (1+R)^N]/[(1+R)^N-1]
        const monthlyRate = annualRate / (12 * 100);
        const months = tenureYears * 12;
        
        const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) / (Math.pow(1 + monthlyRate, months) - 1);
        const totalPayment = emi * months;
        const totalInterest = totalPayment - principal;

        // Display results
        emiResult.textContent = Math.round(emi).toLocaleString();
        totalInterestDisplay.textContent = Math.round(totalInterest).toLocaleString();
        totalPayableDisplay.textContent = Math.round(totalPayment).toLocaleString();

        // Update Chart
        emiChart.data.datasets[0].data = [principal, totalInterest];
        emiChart.data.datasets[0].backgroundColor = ['#2563eb', '#cbd5e1'];
        emiChart.update();
    }

    // Add listeners
    [loanAmountInput, interestRateInput, tenureInput].forEach(input => {
        input.addEventListener('input', calculateEMI);
    });

    initChart();
    calculateEMI();
});
