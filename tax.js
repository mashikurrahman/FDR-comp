/**
 * Advanced Bangladesh Income Tax Calculator Logic (FY 2024-25 / AY 2025-26)
 * Consistent with Finance Act 2024 and Income Tax Act 2023
 */

const TAX_CONFIG = {
    thresholds: {
        general: 350000,
        female_senior: 400000,
        disabled_thirdgender: 475000,
        freedom_fighter: 500000,
        disability_child_bonus: 50000
    },
    slabs: [
        { limit: 100000, rate: 0.05 },
        { limit: 400000, rate: 0.10 },
        { limit: 500000, rate: 0.15 },
        { limit: 500000, rate: 0.20 },
        { limit: 2000000, rate: 0.25 },
        { limit: Infinity, rate: 0.30 }
    ],
    minTax: {
        dhaka_ctg: 5000,
        other_city: 4000,
        other_area: 3000
    }
};

function calculateBangladeshTaxAdvanced(params) {
    const {
        grossSalary = 0,
        housePropertyIncome = 0,
        otherIncome = 0,
        investment = 0,
        category, // general, female_senior, disabled_thirdgender, freedom_fighter
        disabledChildrenCount = 0,
        location, // dhaka_ctg, other_city, other_area
        netWealth = 0,
        hasMultipleCars = false,
        hasLargeHouse = false
    } = params;

    // 1. Calculate Taxable Salary (Income Tax Act 2023 Rule)
    // Exemption = Min(1/3 of Gross Salary, 450,000)
    const salaryExemption = Math.min(grossSalary / 3, 450000);
    const taxableSalary = Math.max(0, grossSalary - salaryExemption);

    // 2. Calculate Taxable House Property Income
    // Deduction for repairs: 25% for residential (assuming residential for simple tool)
    const houseDeduction = housePropertyIncome * 0.25;
    const taxableHouseIncome = Math.max(0, housePropertyIncome - houseDeduction);

    // 3. Total Taxable Income
    const totalTaxableIncome = taxableSalary + taxableHouseIncome + otherIncome;

    // 4. Determine Threshold
    let threshold = TAX_CONFIG.thresholds[category] || TAX_CONFIG.thresholds.general;
    threshold += (disabledChildrenCount * TAX_CONFIG.thresholds.disability_child_bonus);

    // 5. Calculate Gross Tax
    let taxableAmountAtSlabs = Math.max(0, totalTaxableIncome - threshold);
    let grossTax = 0;
    let remainingTaxable = taxableAmountAtSlabs;
    let breakdown = [];

    if (totalTaxableIncome > threshold) {
        breakdown.push({ label: `Tax-free Threshold`, amount: threshold, rate: 0, tax: 0 });

        for (let slab of TAX_CONFIG.slabs) {
            if (remainingTaxable <= 0) break;

            let currentSlabAmount = Math.min(remainingTaxable, slab.limit);
            let slabTax = currentSlabAmount * slab.rate;
            grossTax += slabTax;
            remainingTaxable -= currentSlabAmount;

            breakdown.push({
                label: `Next Slab`,
                amount: currentSlabAmount,
                rate: slab.rate * 100,
                tax: slabTax
            });
        }
    }

    // 6. Calculate Rebate
    // Rebate = Min(3% of Total Taxable Income, 15% of Actual Investment, 1,000,000)
    const rebateOption1 = totalTaxableIncome * 0.03;
    const rebateOption2 = investment * 0.15;
    const rebateOption3 = 1000000;
    const rebate = (totalTaxableIncome > threshold) ? Math.min(rebateOption1, rebateOption2, rebateOption3) : 0;

    // 7. Surcharge Calculation
    // triggered if wealth > 4crore (40,000,000) or special conditions
    let netTaxBeforeSurcharge = Math.max(0, grossTax - rebate);
    
    // Apply Minimum Tax if there is any taxable income
    const minTaxValue = TAX_CONFIG.minTax[location] || TAX_CONFIG.minTax.other_area;
    let minTaxApplied = false;
    if (totalTaxableIncome > threshold && netTaxBeforeSurcharge < minTaxValue) {
        netTaxBeforeSurcharge = minTaxValue;
        minTaxApplied = true;
    }

    let surchargeRate = 0;
    const wealthInCrore = netWealth / 10000000;
    
    if (wealthInCrore > 50) surchargeRate = 0.35;
    else if (wealthInCrore > 20) surchargeRate = 0.30;
    else if (wealthInCrore > 10) surchargeRate = 0.20;
    else if (wealthInCrore > 4 || hasMultipleCars || hasLargeHouse) surchargeRate = 0.10;

    const surchargeAmount = netTaxBeforeSurcharge * surchargeRate;
    const finalNetTax = netTaxBeforeSurcharge + surchargeAmount;

    return {
        totalTaxableIncome,
        salaryExemption,
        houseDeduction,
        taxableSalary,
        taxableHouseIncome,
        grossTax,
        rebate,
        surchargeAmount,
        surchargeRate: surchargeRate * 100,
        netTax: finalNetTax,
        breakdown,
        minTaxApplied,
        threshold
    };
}

document.addEventListener('DOMContentLoaded', () => {
    const calculateBtn = document.getElementById('calc-tax-btn');
    if (calculateBtn) {
        calculateBtn.addEventListener('click', updateTaxUI);
    }
});

function updateTaxUI() {
    const grossSalary = parseFloat(document.getElementById('gross-salary').value) || 0;
    const houseIncome = parseFloat(document.getElementById('house-income').value) || 0;
    const otherIncome = parseFloat(document.getElementById('other-income').value) || 0;
    const investment = parseFloat(document.getElementById('investment').value) || 0;
    const category = document.getElementById('tax-category').value;
    const location = document.getElementById('tax-location').value;
    const netWealth = parseFloat(document.getElementById('net-wealth').value) || 0;
    const disabledChildrenCount = parseInt(document.getElementById('disabled-children').value) || 0;
    const hasMultipleCars = document.getElementById('multiple-cars').checked;
    const hasLargeHouse = document.getElementById('large-house').checked;

    const result = calculateBangladeshTaxAdvanced({
        grossSalary,
        housePropertyIncome: houseIncome,
        otherIncome,
        investment,
        category,
        disabledChildrenCount,
        location,
        netWealth,
        hasMultipleCars,
        hasLargeHouse
    });

    // Update Results Display
    document.getElementById('res-total-taxable').textContent = `৳${Math.round(result.totalTaxableIncome).toLocaleString()}`;
    document.getElementById('res-gross-tax').textContent = `৳${Math.round(result.grossTax).toLocaleString()}`;
    document.getElementById('res-rebate').textContent = `৳${Math.round(result.rebate).toLocaleString()}`;
    document.getElementById('res-surcharge').textContent = `৳${Math.round(result.surchargeAmount).toLocaleString()} (${result.surchargeRate}%)`;
    document.getElementById('res-net-tax').textContent = `৳${Math.round(result.netTax).toLocaleString()}`;
    
    // Detailed Breakdown
    const breakdownList = document.getElementById('tax-breakdown-list');
    breakdownList.innerHTML = '';

    // Income breakdown
    const incomeRow = document.createElement('div');
    incomeRow.style.padding = '10px';
    incomeRow.style.backgroundColor = '#f1f5f9';
    incomeRow.style.borderRadius = '8px';
    incomeRow.style.marginBottom = '15px';
    incomeRow.innerHTML = `
        <div style="font-size: 0.75rem; color: var(--text-muted); text-transform: uppercase;">Taxable Income Breakdown</div>
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem; margin-top: 5px;">
            <span>Salary (after 1/3 exemption):</span> <span>৳${Math.round(result.taxableSalary).toLocaleString()}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
            <span>House Rent (after 25% exp):</span> <span>৳${Math.round(result.taxableHouseIncome).toLocaleString()}</span>
        </div>
        <div style="display: flex; justify-content: space-between; font-size: 0.9rem;">
            <span>Other Income:</span> <span>৳${Math.round(otherIncome).toLocaleString()}</span>
        </div>
    `;
    breakdownList.appendChild(incomeRow);

    // Slab breakdown
    result.breakdown.forEach(item => {
        const row = document.createElement('div');
        row.className = 'breakdown-row';
        row.style.display = 'flex';
        row.style.justifyContent = 'space-between';
        row.style.padding = '10px 0';
        row.style.borderBottom = '1px solid var(--border)';
        row.innerHTML = `
            <span>${item.label} (${item.rate}%)</span>
            <span style="font-weight: 600;">৳${Math.round(item.tax).toLocaleString()}</span>
        `;
        breakdownList.appendChild(row);
    });

    if (result.minTaxApplied) {
        const warning = document.createElement('div');
        warning.style.marginTop = '15px';
        warning.style.padding = '10px';
        warning.style.backgroundColor = '#fff7ed';
        warning.style.color = '#c2410c';
        warning.style.borderRadius = '8px';
        warning.style.fontSize = '0.8rem';
        warning.innerHTML = `<i data-lucide="info" style="width: 14px; height: 14px; vertical-align: middle;"></i> Minimum tax applied for your location.`;
        breakdownList.appendChild(warning);
    }

    document.getElementById('tax-results').style.display = 'block';
    document.getElementById('tax-results').scrollIntoView({ behavior: 'smooth' });
    if (typeof lucide !== 'undefined') lucide.createIcons();
}

