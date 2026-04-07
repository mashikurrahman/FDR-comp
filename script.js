// Bank Database (Bangladesh Major Banks)
// Note: These rates are placeholders representing the market and should be updated via API in a real app.
const banksData = [
    {
        id: 'city',
        name: 'The City Bank',
        type: 'private',
        rates: { 1: 9.50, 3: 9.00, 5: 8.50, 10: 8.00 },
        description: 'Premium service with digital banking expertise.',
        url: 'https://www.thecitybank.com/fdr',
        suggestion: {
            why: 'Higher rates than private competitors and elite digital platform.',
            who: 'Tech-savvy investors and corporate professionals.'
        },
        rules: [
            'Minimum deposit of BDT 50,000.',
            'Instant loan facility up to 90%.',
            'Auto-renewal available.',
            'Premature withdrawal after 3 months.'
        ]
    },
    {
        id: 'brac',
        name: 'BRAC Bank',
        type: 'private',
        rates: { 1: 9.25, 3: 8.75, 5: 8.25, 10: 7.75 },
        description: 'Focused on SME and retail banking excellence.',
        url: 'https://www.bracbank.com/en/personal/savings/fixed-deposit',
        suggestion: {
            why: 'High credit rating (AAA) ensures maximum security for your savings.',
            who: 'Conservative investors and salaried individuals.'
        },
        rules: [
            'Tenures from 1 month to 10 years.',
            'Monthly profit withdrawal available.',
            'Secured loan facility available.',
            'Flexible renewal options.'
        ]
    },
    {
        id: 'mtb',
        name: 'Mutual Trust Bank',
        type: 'private',
        rates: { 1: 9.75, 3: 9.25, 5: 8.75, 10: 8.25 },
        description: 'Dynamic growth and competitive interest rates.',
        url: 'https://www.mutualtrustbank.com/retail/fixed-deposit/',
        suggestion: {
            why: 'Highest yields in the private sector for mid-term deposits.',
            who: 'Retirees maximizing monthly interest income.'
        },
        rules: [
            'Competitive market interest rates.',
            'Partial withdrawal facility.',
            'Joint account facility allowed.',
            'Senior citizen special rates.'
        ]
    },
    {
        id: 'dbbl',
        name: 'Dutch-Bangla Bank',
        type: 'private',
        rates: { 1: 8.50, 3: 8.00, 5: 7.50, 10: 7.00 },
        description: 'Largest ATM network and massive retail base.',
        url: 'https://www.dutchbanglabank.com/personal/fixed-deposit.html',
        suggestion: {
            why: 'Unbeatable accessibility with thousands of ATMs and Fast Tracks.',
            who: 'People needing easy fund access in any location.'
        },
        rules: [
            'Minimum deposit BDT 10,000.',
            'Interest credited monthly.',
            'Wide rural and urban reach.',
            'Easy integration with Rocket/NexusPay.'
        ]
    },
    {
        id: 'ibbl',
        name: 'Islami Bank (IBBL)',
        type: 'islamic',
        rates: { 1: 9.00, 3: 8.50, 5: 8.00, 10: 7.50 },
        description: 'Sariah-compliant profit-sharing investment.',
        url: 'https://www.islamibankbd.com/personal_banking/mudaraba_term_deposit.php',
        suggestion: {
            why: 'Largest Islamic bank with high ethical standards.',
            who: 'Shariah-conscious investors.'
        },
        rules: [
            'Mudaraba profit-sharing model.',
            'Zakat assessment facility available.',
            'Profit payout at maturity or periodic.',
            'Ethical investment portfolio.'
        ]
    },
    {
        id: 'scb',
        name: 'Standard Chartered',
        type: 'foreign',
        rates: { 1: 7.50, 3: 7.00, 5: 6.50, 10: 6.00 },
        description: 'Global security and premium wealth management.',
        url: 'https://www.sc.com/bd/save/fixed-deposits/',
        suggestion: {
            why: 'International security standards and global priority privileges.',
            who: 'HNIs and expats.'
        },
        rules: [
            'Multi-currency deposit options.',
            'Premium relationship management.',
            'International fund transfer agility.',
            'Capital preservation focus.'
        ]
    },
    {
        id: 'eabl',
        name: 'Eastern Bank (EBL)',
        type: 'private',
        rates: { 1: 9.40, 3: 8.90, 5: 8.40, 10: 7.90 },
        description: 'Excellence in customer service and digital tools.',
        url: 'https://www.ebl.com.bd/retail/ebl-fixed-deposit',
        suggestion: {
            why: 'Leader in digital onboarding and paperless FDR creation.',
            who: 'Busy urban professionals.'
        },
        rules: [
            'Open FDR via EBL Skybanking.',
            'Credit card facility up to 90%.',
            'Multiple interest payout frequencies.',
            'Zero visit banking.'
        ]
    },
    {
        id: 'prime',
        name: 'Prime Bank',
        type: 'private',
        rates: { 1: 9.60, 3: 9.10, 5: 8.60, 10: 8.10 },
        description: 'Consistency and strong corporate governance.',
        url: 'https://primebank.com.bd/personal-banking/deposits/fixed-deposit',
        suggestion: {
            why: 'Strong corporate track record and institution efficiency.',
            who: 'Institutional investors.'
        },
        rules: [
            'Minimum BDT 25,000 required.',
            'Higher rates for premium accounts.',
            'Prompt support desk.',
            'Reliable annual returns.'
        ]
    },
    {
        id: 'trust',
        name: 'Trust Bank',
        type: 'private',
        rates: { 1: 9.55, 3: 9.05, 5: 8.55, 10: 8.05 },
        description: 'Stability and disciplined financial management.',
        url: 'https://www.trustbank.com.bd/fixed-deposit-receipt-fdr',
        suggestion: {
            why: 'Highest structural stability backed by Defense Welfare Trust.',
            who: 'Conservative savers prioritizing safety.'
        },
        rules: [
            'Disciplined profit distribution.',
            'Special schemes for defense personnel.',
            'Loan facility up to 90%.',
            'Strong semi-urban network.'
        ]
    },
    {
        id: 'sonali',
        name: 'Sonali Bank PLC',
        type: 'state',
        rates: { 1: 8.25, 3: 7.75, 5: 7.25, 10: 6.75 },
        description: 'Largest government bank in the country.',
        suggestion: {
            why: '100% government guarantee on deposit capital.',
            who: 'Rural savers and public employees.'
        },
        rules: [
            'Government-guaranteed funds.',
            'Massive scale rural presence.',
            'Fixed predictable interest.',
            'Standard government banking rules.'
        ]
    },
    {
        id: 'ific',
        name: 'IFIC Bank',
        type: 'private',
        rates: { 1: 9.10, 3: 8.60, 5: 8.10, 10: 7.60 },
        description: 'Innovative banking solutions for all segments.',
        suggestion: {
            why: 'Deeply rooted legacy with institutional stability.',
            who: 'Individuals needing long-term reliable service.'
        },
        rules: [
            'Large branch footprint.',
            'Easy account opening process.',
            'Consistent mid-tier yields.',
            'Safe and accessible banking.'
        ]
    },
    {
        id: 'ucb',
        name: 'UCB Bank',
        type: 'private',
        rates: { 1: 9.30, 3: 8.80, 5: 8.30, 10: 7.80 },
        description: 'Diverse products for efficient financial mapping.',
        suggestion: {
            why: 'Strong focus on retail and premium service quality.',
            who: 'Urban professionals and SMEs.'
        },
        rules: [
            'Multiple payment cycle options.',
            'Efficient digital support.',
            'Loan against FDR up to 90%.',
            'No maintenance fee on FDR accounts.'
        ]
    },
    {
        id: 'jamuna',
        name: 'Jamuna Bank',
        type: 'private',
        rates: { 1: 9.45, 3: 8.95, 5: 8.45, 10: 7.95 },
        description: 'Modern banking with a retail customer focus.',
        suggestion: {
            why: 'High-growth mid-sized bank with competitive returns.',
            who: 'New investors looking for efficiency.'
        },
        rules: [
            'Low minimum deposit threshold.',
            'Personalized care at branches.',
            'Quarterly interest payouts possible.',
            'Secured digital management.'
        ]
    }
];

// App State
let currentAmount = 100000;
let currentTenure = 1;
let currentTaxRate = 10;
let currentIsSenior = false;
let currentSort = 'profit-desc';
let searchQuery = '';
let selectedType = 'all';
let favList = JSON.parse(localStorage.getItem('financebd_favs')) || [];
let compareQueue = [];

// Elements
const amountInput = document.getElementById('fdr-amount');
const tenureButtons = document.querySelectorAll('.tenure-btn');
const taxRadios = document.getElementsByName('tax-status');
const calculateBtn = document.getElementById('calculate-btn');
const bankListContainer = document.getElementById('bank-list');
const sortSelect = document.getElementById('sort-by');
const typeFilterSelect = document.getElementById('type-filter');
const searchInput = document.getElementById('bank-search');
const showingForText = document.getElementById('showing-for-text');
const schemeModal = document.getElementById('scheme-modal');
const modalBody = document.getElementById('modal-body');
const closeModal = document.getElementById('close-modal');
const seniorCheckbox = document.getElementById('is-senior');

// Initialize
function init() {
    setupEventListeners();
    initAdvancedFeatures();
    updateComparison();
}

function setupEventListeners() {
    // Amount Change
    amountInput.addEventListener('input', (e) => {
        currentAmount = parseFloat(e.target.value) || 0;
        updateComparison();
    });

    // Senior toggle
    seniorCheckbox.addEventListener('change', (e) => {
        currentIsSenior = e.target.checked;
        updateComparison();
    });

    // Tenure Selection
    tenureButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tenureButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentTenure = parseInt(btn.dataset.years);
            updateComparison();
        });
    });

    // Calculate Button
    calculateBtn.addEventListener('click', () => {
        // Update values from UI to ensure sync
        currentAmount = parseFloat(amountInput.value) || 0;
        currentIsSenior = seniorCheckbox.checked;
        
        // Find checked tax status
        for (const radio of taxRadios) {
            if (radio.checked) {
                currentTaxRate = parseInt(radio.value);
                break;
            }
        }
        
        // Animated scroll to results
        document.getElementById('results-area').scrollIntoView({ behavior: 'smooth' });
        
        updateComparison();
    });

    // Sorting
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        updateComparison();
    });

    // Type Filtering
    typeFilterSelect.addEventListener('change', (e) => {
        selectedType = e.target.value;
        updateComparison();
    });

    // Searching
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value.toLowerCase();
        updateComparison();
    });

    // Scroll to Top
    const scrollBtn = document.getElementById('scroll-top');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 500) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    scrollBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // Modal Close
    closeModal.addEventListener('click', () => {
        schemeModal.classList.remove('active');
    });

    schemeModal.addEventListener('click', (e) => {
        if (e.target === schemeModal) {
            schemeModal.classList.remove('active');
        }
    });
}

function calculateFDR(bank) {
    let rate = bank.rates[currentTenure] || 0;
    
    // Most banks in Bangladesh offer 0.50% extra for senior citizens
    if (currentIsSenior && rate > 0) {
        rate += 0.50;
    }
    
    const rateDecimal = rate / 100;
    
    // FDR Logic (Simple Interest typically in BD for quoted rates)
    // Profit = Principal * Rate * Time
    const grossProfit = currentAmount * rateDecimal * currentTenure;
    const taxDeduction = grossProfit * (currentTaxRate / 100);
    const netProfit = grossProfit - taxDeduction;
    const netMaturity = currentAmount + netProfit;

    return {
        ...bank,
        rate,
        grossProfit,
        taxDeduction,
        netProfit,
        netMaturity
    };
}

function updateComparison() {
    // 1. Filter results based on search and type
    let results = banksData.filter(bank => {
        const matchesType = selectedType === 'all' || bank.type === selectedType;
        const matchesSearch = bank.name.toLowerCase().includes(searchQuery);
        return matchesType && matchesSearch;
    });

    // 2. Calculate for filtered banks
    results = results.map(bank => calculateFDR(bank));

    // 3. Sort results
    if (currentSort === 'profit-desc') {
        results.sort((a, b) => b.netProfit - a.netProfit);
    } else if (currentSort === 'rate-desc') {
        results.sort((a, b) => b.rate - a.rate);
    } else if (currentSort === 'name-asc') {
        results.sort((a, b) => a.name.localeCompare(b.name));
    }

    // 3. Update Text Metadata
    const formattedAmount = new Intl.NumberFormat('en-IN').format(currentAmount);
    showingForText.textContent = `Showing results for ৳${formattedAmount} over ${currentTenure} ${currentTenure > 1 ? 'Years' : 'Year'}`;

    // 4. Render HTML
    renderResults(results);
}

function renderResults(results) {
    bankListContainer.innerHTML = '';
    
    if (results.length === 0) {
        bankListContainer.innerHTML = `
            <div class="empty-results">
                <i data-lucide="search-x"></i>
                <h3>No banks found</h3>
                <p>Try adjusting your search or filters to find what you're looking for.</p>
            </div>
        `;
        if (window.lucide) window.lucide.createIcons();
        return;
    }

    // Identify the best rate in current filtered set
    const maxProfit = Math.max(...results.map(b => b.netProfit));

    results.forEach(bank => {
        const isBest = bank.netProfit === maxProfit && results.length > 1;
        const card = document.createElement('div');
        card.className = `bank-card ${bank.type}`;
        
        if (isBest) {
            const badge = document.createElement('div');
            badge.className = 'best-badge';
            badge.textContent = 'BEST RATE';
            card.appendChild(badge);
        }
        
        const formattedMaturity = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(bank.netMaturity);
        const formattedProfit = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(bank.netProfit);
        const formattedTax = new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(bank.taxDeduction);

        card.innerHTML = `
            <div class="card-actions">
                <button class="action-btn compare-btn ${compareQueue.includes(bank.id) ? 'active' : ''}" data-id="${bank.id}" title="Add to Compare">
                    <i data-lucide="git-compare"></i>
                </button>
                <button class="action-btn fav-btn ${favList.includes(bank.id) ? 'active' : ''}" data-id="${bank.id}" title="Save to Favorites">
                    <i data-lucide="heart"></i>
                </button>
            </div>
            <div class="bank-header">
                <div class="bank-info">
                    <h3>${bank.name}</h3>
                    <span class="bank-tag" style="background-color: var(--${bank.type})20; color: var(--${bank.type})">${bank.type}</span>
                </div>
                <div class="rate-badge">
                    <div class="interest-rate">${bank.rate.toFixed(1)}<span>%</span></div>
                    <div class="amount-label">Annual Rate</div>
                </div>
            </div>
            
            <p style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 1rem;">${bank.description}</p>
            
            <div class="maturity-info">
                <div class="amount-label">Maturity Amount (Net)</div>
                <div class="maturity-amount">৳${formattedMaturity}</div>
                
                <div class="profit-data">
                    <div class="profit-item">
                        <span>Net Profit</span>
                        <span style="color: var(--accent)">+৳${formattedProfit}</span>
                    </div>
                    <div class="profit-item" style="text-align: right">
                        <span>Tax Deduction</span>
                        <span style="color: #ef4444">-৳${formattedTax}</span>
                    </div>
                </div>
            </div>
            
            <div style="margin-top: 1.5rem;">
                <button class="btn-primary-outline explore-btn" data-bank-id="${bank.id}" style="width: 100%; border-radius: 8px;">Explore Schemes</button>
            </div>
        `;
        
        // Attach listener to individual button
        card.querySelector('.explore-btn').addEventListener('click', () => {
            showSchemeDetails(bank.id);
        });

        card.querySelector('.fav-btn').addEventListener('click', (e) => {
            toggleFavorite(bank.id, e.currentTarget);
        });
        
        card.querySelector('.compare-btn').addEventListener('click', (e) => {
            toggleCompare(bank.id, e.currentTarget);
        });

        bankListContainer.appendChild(card);
    });

    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function showSchemeDetails(bankId) {
    const bank = banksData.find(b => b.id === bankId);
    if (!bank) return;

    const rulesHtml = (bank.rules || [
        'Minimum deposit requirements apply.',
        'Premature encashment subject to bank policy.',
        'Tax deducted at source as per Govt. rules.',
        'Loan facility available against FDR.'
    ]).map(rule => `<li><i data-lucide="check-circle-2"></i> ${rule}</li>`).join('');

    modalBody.innerHTML = `
        <div class="modal-header">
            <div>
                <h2>${bank.name}</h2>
                <span class="bank-tag" style="background-color: var(--${bank.type})20; color: var(--${bank.type})">${bank.type}</span>
            </div>
        </div>
        
        <div class="scheme-details-grid">
            <div class="scheme-summary">
                <h4 style="margin-bottom: 1rem; color: var(--secondary); display: flex; align-items: center; gap: 0.5rem;">
                    <i data-lucide="list-checks" style="width: 18px; height: 18px;"></i> Rules & Benefits
                </h4>
                <ul class="rules-list">
                    ${rulesHtml}
                </ul>
            </div>
            
            <div class="expert-suggestion">
                <div class="suggestion-box">
                    <div class="suggestion-header">
                        <i data-lucide="sparkles"></i>
                        <span>Expert Suggestion</span>
                    </div>
                    <div class="suggestion-content">
                        <h5>How it's better?</h5>
                        <p>${bank.suggestion?.why || 'Offers competitive compound interest and robust customer support compared to market averages.'}</p>
                        
                        <h5>Who it's perfect for?</h5>
                        <p>${bank.suggestion?.who || 'Ideal for long-term savers looking for reliable periodic interest payouts.'}</p>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="modal-footer">
            <a href="${bank.url || '#'}" target="_blank" class="btn-full btn-full-primary">Visit Official Bank Page <i data-lucide="external-link" style="width: 16px; height: 16px; display: inline-vertical-align: middle;"></i></a>
            <button class="btn-primary-outline btn-full" onclick="document.getElementById('scheme-modal').classList.remove('active')">Close Details</button>
        </div>
    `;

    schemeModal.classList.add('active');
    
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

// ------ ADVANCED FEATURES (Favorites & Compare) ------ //
function initAdvancedFeatures() {
    const tray = document.createElement('div');
    tray.id = 'compare-tray';
    tray.className = 'compare-tray';
    tray.innerHTML = `
        <div class="compare-tray-items" id="compare-items-container"></div>
        <button class="btn-primary-outline" id="compare-action-btn" style="padding: 6px 15px; border-radius: 20px; font-size: 0.8rem; border-color: white; color: white;">Compare Options</button>
    `;
    document.body.appendChild(tray);

    document.getElementById('compare-action-btn').addEventListener('click', openCompareModal);
    updateCompareTray();
}

function toggleFavorite(id, btnElement) {
    if(favList.includes(id)) {
        favList = favList.filter(f => f !== id);
        btnElement.classList.remove('active');
    } else {
        favList.push(id);
        btnElement.classList.add('active');
    }
    localStorage.setItem('financebd_favs', JSON.stringify(favList));
}

function toggleCompare(id, btnElement) {
    if(compareQueue.includes(id)) {
        compareQueue = compareQueue.filter(c => c !== id);
        if(btnElement) btnElement.classList.remove('active');
    } else {
        if(compareQueue.length >= 3) {
            alert('You can only compare up to 3 banks at a time.');
            return;
        }
        compareQueue.push(id);
        if(btnElement) btnElement.classList.add('active');
    }
    updateCompareTray();
}

function updateCompareTray() {
    const tray = document.getElementById('compare-tray');
    const container = document.getElementById('compare-items-container');
    if(!tray || !container) return;

    if(compareQueue.length === 0) {
        tray.classList.remove('visible');
    } else {
        tray.classList.add('visible');
        container.innerHTML = '';
        compareQueue.forEach(id => {
            const b = banksData.find(x => x.id === id);
            if(b) {
                container.innerHTML += `
                    <div class="compare-item-chip">
                        ${b.name.substring(0, 10)}... 
                        <button onclick="toggleCompare('${id}')" style="margin-left: 5px;"><i data-lucide="x" style="width: 14px; height: 14px; vertical-align: middle;"></i></button>
                    </div>
                `;
            }
        });
        if(window.lucide) window.lucide.createIcons();
    }
}

function openCompareModal() {
    if(compareQueue.length < 2) {
        alert('Select at least 2 banks to compare (Max 3).');
        return;
    }

    const html = `<div class="compare-matrix-grid">
        <div class="matrix-col matrix-sidebar">
            <div class="matrix-cell header">Feature</div>
            <div class="matrix-cell">Interest Rate</div>
            <div class="matrix-cell">Min. Amount</div>
            <div class="matrix-cell">Bank Category</div>
            <div class="matrix-cell">Rating</div>
        </div>
        ${compareQueue.map(id => {
            const b = banksData.find(x => x.id === id);
            return `
            <div class="matrix-col">
                <div class="matrix-cell header" style="line-height: 1.2; padding: 10px;">${b.name}</div>
                <div class="matrix-cell" style="color: var(--primary); font-weight: bold; font-size: 1.1rem;">${b.rate.toFixed(1)}%</div>
                <div class="matrix-cell">৳${new Intl.NumberFormat('en-IN').format(b.minAmount)}</div>
                <div class="matrix-cell"><span class="bank-tag" style="background-color: var(--${b.type})20; color: var(--${b.type}); margin: 0 auto;">${b.type}</span></div>
                <div class="matrix-cell">${b.rating}</div>
            </div>`;
        }).join('')}
    </div>`;

    modalBody.innerHTML = `
        <div class="modal-header">
            <h2 style="margin-bottom: 0;">Compare Head-to-Head</h2>
        </div>
        <div style="padding: 20px;">${html}</div>
        <div class="modal-footer" style="margin-top: 10px;">
            <button class="btn-primary-outline btn-full" onclick="document.getElementById('scheme-modal').classList.remove('active')">Close Detail window</button>
        </div>
    `;
    schemeModal.classList.add('active');
}

// Start the app
init();
