const cardDatabase = [
    {
        id: 'city-amex-green',
        bank: 'City Bank (Amex)',
        name: 'Green Credit Card',
        tier: 'Classic / Green',
        minIncome: 25000,
        multiplier: 1.5,
        features: [
            '2 Reward points for every ৳50 spent',
            'Dining discounts at 100+ restaurants',
            'Flexible instalment plans',
            'Accepted globally at Amex merchants'
        ]
    },
    {
        id: 'city-amex-gold',
        bank: 'City Bank (Amex)',
        name: 'Gold Credit Card',
        tier: 'Gold',
        minIncome: 30000,
        multiplier: 2.0,
        features: [
            'Complimentary access to City Bank Lounge (1 person)',
            'Accelerated reward points',
            'Travel insurance coverage',
            'Priority services at branches'
        ]
    },
    {
        id: 'city-amex-plat',
        bank: 'City Bank (Amex)',
        name: 'Platinum Credit Card',
        tier: 'Platinum',
        minIncome: 50000,
        multiplier: 2.5,
        features: [
            'Unlimited access to City Bank Lounge (with guest)',
            'Priority Pass for international lounges',
            'Highest tier reward points',
            'Elite lifestyle privileges'
        ]
    },
    {
        id: 'ebl-visa-plat',
        bank: 'Eastern Bank (EBL)',
        name: 'Visa Platinum Card',
        tier: 'Platinum',
        minIncome: 50000,
        multiplier: 2.5,
        features: [
            'Access to EBL Sky-Lounge',
            'Zero renewal fee with 18 transactions',
            'B1G1 on selected buffet dining',
            'Airport meet and greet services'
        ]
    },
    {
        id: 'ebl-visa-sign',
        bank: 'Eastern Bank (EBL)',
        name: 'Visa Signature Card',
        tier: 'Signature',
        minIncome: 120000,
        multiplier: 4.0,
        features: [
            'Unlimited access to EBL Sky-Lounge',
            'World-wide Priority Pass lounge access',
            'Highest credit limit in the market',
            'Exclusive priority banking manager'
        ]
    },
    {
        id: 'scb-visa-plat',
        bank: 'Standard Chartered',
        name: 'Visa Platinum Card',
        tier: 'Platinum',
        minIncome: 40000,
        multiplier: 2.2,
        features: [
            'Dining and retail discounts up to 50%',
            '0% Interest SCB InstaBuys',
            'Global acceptance and 24/7 support',
            'Secure chip and PIN technology'
        ]
    },
    {
        id: 'scb-sign-visa',
        bank: 'Standard Chartered',
        name: 'Visa Signature Card',
        tier: 'Signature',
        minIncome: 100000,
        multiplier: 3.5,
        features: [
            'Global Priority Pass lounge access',
            'Premium travel insurance benefits',
            'Concierge services worldwide',
            'Exclusive golf access deals'
        ]
    },
    {
        id: 'brac-plat',
        bank: 'BRAC Bank',
        name: 'Visa Platinum Card',
        tier: 'Platinum',
        minIncome: 50000,
        multiplier: 2.3,
        features: [
            'Lounge access at Dhaka Airport',
            'B1G1 at popular restaurants',
            'Reward points with no expiry',
            'Contactless payment facility'
        ]
    },
    {
        id: 'mtb-world-mc',
        bank: 'Mutual Trust Bank (MTB)',
        name: 'World Mastercard',
        tier: 'Signature / World',
        minIncome: 120000,
        multiplier: 4.5,
        features: [
            'Complimentary access to MTB Air Lounge',
            'Mastercard Airport LoungeKey access',
            'Luxury hotel collection benefits',
            'Highest reward density for travel'
        ]
    },
    {
        id: 'dbbl-titanium',
        bank: 'Dutch-Bangla Bank (DBBL)',
        name: 'Titanium Credit Card',
        tier: 'Titanium',
        minIncome: 30000,
        multiplier: 2.0,
        features: [
            'Widespread ATM coverage',
            'Low annual fees',
            'Discounts at partner merchants',
            'NFC Enabled payments'
        ]
    },
    {
        id: 'prime-monarch',
        bank: 'Prime Bank',
        name: 'Monarch Credit Card',
        tier: 'Premium',
        minIncome: 50000,
        multiplier: 2.2,
        features: [
            'Exclusive premium benefits',
            'Airport lounge access',
            'High reward points',
            'Global acceptance'
        ]
    },
    {
        id: 'islami-khidmah',
        bank: 'Islami Bank BB',
        name: 'Khidmah Credit Card',
        tier: 'Gold / Platinum',
        minIncome: 40000,
        multiplier: 1.8,
        features: [
            'Fully Shari`ah Compliant',
            'No hidden interest charges',
            'Discounts at Halal restaurants',
            'Secure transactions'
        ]
    },
    {
        id: 'bank-asia-visa',
        bank: 'Bank Asia',
        name: 'Visa Gold Credit Card',
        tier: 'Gold',
        minIncome: 30000,
        multiplier: 1.8,
        features: [
            'Flexible repayment options',
            'Reward points on all purchases',
            'Exclusive dining offers',
            'SMS alert facility'
        ]
    },
    {
        id: 'jamuna-visa-plat',
        bank: 'Jamuna Bank',
        name: 'Visa Platinum Card',
        tier: 'Platinum',
        minIncome: 45000,
        multiplier: 2.0,
        features: [
            'Complimentary airport lounge access',
            '24/7 customer service',
            'Attractive merchant discounts',
            'E-commerce transaction facility'
        ]
    },
    {
        id: 'nrb-visa',
        bank: 'NRB Bank',
        name: 'Visa Credit Card',
        tier: 'Classic / Gold',
        minIncome: 25000,
        multiplier: 1.5,
        features: [
            'Zero issuance fee',
            'Attractive EMI facilities',
            'Free supplementary card',
            'Global acceptance'
        ]
    },
    {
        id: 'ific-shohoj',
        bank: 'IFIC Bank',
        name: 'Shohoj Credit Card',
        tier: 'Classic',
        minIncome: 20000,
        multiplier: 1.5,
        features: [
            'Low minimum income requirement',
            'Easy approval process',
            'Secure chip and PIN technology',
            'Convenient bill payment options'
        ]
    },
    {
        id: 'pubali-visa',
        bank: 'Pubali Bank',
        name: 'Visa Credit Card',
        tier: 'Gold / Platinum',
        minIncome: 35000,
        multiplier: 1.8,
        features: [
            'Wide merchant network',
            'Competitive interest rates',
            'Reward points program',
            '24/7 call center support'
        ]
    },
    {
        id: 'southeast-visa',
        bank: 'South East Bank',
        name: 'Visa Signature Card',
        tier: 'Signature',
        minIncome: 100000,
        multiplier: 3.0,
        features: [
            'Exclusive lifestyle privileges',
            'Global travel insurance',
            'Priority customer service',
            'Complimentary lounge access worldwide'
        ]
    },
    {
        id: 'mercantile-visa',
        bank: 'Mercantile Bank',
        name: 'Visa Gold Card',
        tier: 'Gold',
        minIncome: 30000,
        multiplier: 1.8,
        features: [
            'Easy installment plans',
            'Discounts on electronics and dining',
            'Free e-statement facility',
            'Secure online transactions'
        ]
    },
    {
        id: 'one-mastercard',
        bank: 'One Bank',
        name: 'Mastercard Titanium',
        tier: 'Titanium',
        minIncome: 40000,
        multiplier: 2.0,
        features: [
            'Special travel offers',
            'B1G1 dining privileges',
            'No annual fee option with minimum spends',
            'Mastercard Global Service'
        ]
    },
    {
        id: 'nrbc-visa',
        bank: 'NRBC Bank',
        name: 'Visa Platinum Card',
        tier: 'Platinum',
        minIncome: 50000,
        multiplier: 2.2,
        features: [
            'Airport meet and greet',
            'High reward earning rate',
            'Discount at premium hotels',
            'Enhanced security features'
        ]
    },
    {
        id: 'sonali-visa',
        bank: 'Sonali Bank PLC',
        name: 'Visa Credit Card',
        tier: 'Classic / Gold',
        minIncome: 20000,
        multiplier: 1.2,
        features: [
            'Government backed security',
            'Lowest interest rates in the market',
            'Widespread branch network support',
            'Digital transaction alerts'
        ]
    },
    {
        id: 'janata-visa',
        bank: 'Janata Bank PLC',
        name: 'Visa Credit Card',
        tier: 'Classic / Gold',
        minIncome: 20000,
        multiplier: 1.2,
        features: [
            'Reliable state-owned banking',
            'Minimal hidden charges',
            'Accepted nationwide',
            'Accessible to government employees'
        ]
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const incomeInput = document.getElementById('monthly-income');
    const ageInput = document.getElementById('age');
    const emiInput = document.getElementById('existing-loan');
    const professionSelect = document.getElementById('profession');
    const checkBtn = document.getElementById('check-eligibility-btn');
    const resultsArea = document.getElementById('results-section');
    const cardGrid = document.getElementById('card-list');
    const MAX_UNSECURED_LIMIT = 2000000;
    let cardFavs = JSON.parse(localStorage.getItem('financebd_cards_favs')) || [];

    checkBtn.addEventListener('click', () => {
        const income = parseFloat(incomeInput.value) || 0;
        const age = parseInt(ageInput.value) || 0;
        const emi = parseFloat(emiInput.value) || 0;
        const profession = professionSelect.value;

        if (income < 20000) {
            alert('Under 2026 guidelines, most banks require ৳20,000+ monthly income for unsecured cards.');
            return;
        }

        if (age < 18) {
            alert('As per Bangladesh Bank, primary cardholders must be 18+. Supplementary cards allowed for 16+.');
            return;
        }

        calculateEligibility(income, age, emi, profession);
    });

    function calculateEligibility(income, age, emi, profession) {
        cardGrid.innerHTML = '';
        
        // 2026 DTI Regulation
        const dtiRatio = profession === 'govt' ? 0.50 : 0.45;
        const maxDbtAllowed = income * dtiRatio;
        const remainingCapacity = maxDbtAllowed - emi;

        if (remainingCapacity <= 0) {
            cardGrid.innerHTML = `
                <div class="not-eligible" style="grid-column: 1 / -1;">
                    <i data-lucide="alert-octagon" style="width: 48px; height: 48px; margin-bottom: 1rem; color: #f43f5e;"></i>
                    <h3>Regulatory Debt Cap Reached</h3>
                    <p>Under current Central Bank rules, your total EMI burden of ৳${emi.toLocaleString()} exceeds the allowed ratio for your income level. Banks are prohibited from issuing more unsecured credit in this scenario.</p>
                </div>
            `;
            updateView();
            return;
        }

        let effectiveIncome = income;
        if (profession === 'govt') effectiveIncome = income * 1.15; 

        const eligibleCards = cardDatabase.filter(card => effectiveIncome >= card.minIncome);

        if (eligibleCards.length === 0) {
            cardGrid.innerHTML = `
                <div class="not-eligible" style="grid-column: 1 / -1;">
                    <i data-lucide="shield-plus" style="width: 48px; height: 48px; margin-bottom: 1rem; color: var(--primary);"></i>
                    <h3>Secured Card Path</h3>
                    <p>Based on your ৳${income.toLocaleString()} income, per 2026 guidelines, we recommend a <strong>Secured Card</strong> against an FDR. You can get up to 90% of your FDR amount as a credit limit with instant approval.</p>
                </div>
            `;
        } else {
            if (emi > 0) {
                cardGrid.innerHTML += `
                    <div style="grid-column: 1 / -1; background: #fffbeb; border: 1px solid #fde68a; padding: 15px; border-radius: 12px; margin-bottom: 1rem; font-size: 0.85rem; color: #92400e;">
                        <i data-lucide="alert-circle" style="width: 14px; height: 14px; display: inline-block; vertical-align: middle;"></i>
                        <strong>Compliance Note:</strong> Since you have existing loans, you must sign a <strong>Credit Limit Declaration</strong> as per BB Circular 2026 stating your total limits across all banks.
                    </div>
                `;
            }

            const bankUrls = {
                'city-amex-green': 'https://www.thecitybank.com/cards',
                'city-amex-gold': 'https://www.thecitybank.com/cards',
                'city-amex-plat': 'https://www.thecitybank.com/cards',
                'ebl-visa-plat': 'https://www.ebl.com.bd/retail/cards',
                'ebl-visa-sign': 'https://www.ebl.com.bd/retail/cards',
                'scb-visa-plat': 'https://www.sc.com/bd/credit-cards/',
                'scb-sign-visa': 'https://www.sc.com/bd/credit-cards/',
                'brac-plat': 'https://www.bracbank.com/en/personal/cards',
                'mtb-world-mc': 'https://www.mutualtrustbank.com/retail/cards/' ,
                'dbbl-titanium': 'https://www.dutchbanglabank.com/electronic-banking/credit-cards.html',
                'prime-monarch': 'https://www.primebank.com.bd/cards/credit-card',
                'islami-khidmah': 'https://www.islamibankbd.com/cards/khidmah.php',
                'bank-asia-visa': 'https://www.bankasia-bd.com/cards/',
                'jamuna-visa-plat': 'https://jamunabankbd.com/front/card',
                'nrb-visa': 'https://www.nrbbankbd.com/cards/',
                'ific-shohoj': 'https://www.ificbank.com.bd/cards/',
                'pubali-visa': 'https://www.pubalibangla.com/cards.asp',
                'southeast-visa': 'https://www.southeastbank.com.bd/cards/',
                'mercantile-visa': 'https://www.mblbd.com/cards',
                'one-mastercard': 'https://www.onebank.com.bd/cards',
                'nrbc-visa': 'https://www.nrbcbank.com.bd/cards',
                'sonali-visa': 'https://www.sonalibank.com.bd/cards',
                'janata-visa': 'https://www.jb.com.bd/cards'
            };

            eligibleCards.forEach(card => {
                let limit = income * card.multiplier;
                if (profession === 'govt') limit *= 1.30;
                if (profession === 'professional') limit *= 1.15;
                
                const capacityMultiplier = 15; 
                const finalLimit = Math.min(limit, (remainingCapacity * capacityMultiplier), MAX_UNSECURED_LIMIT);
                const formattedLimit = Math.round(finalLimit / 1000) * 1000;
                const isFav = cardFavs.includes(card.id);
                
                const targetUrl = bankUrls[card.id] || 'https://www.google.com/search?q=Apply+' + encodeURIComponent(card.bank + ' ' + card.name);

                const cardHtml = `
                    <div class="offer-card" style="position: relative;">
                        <div class="card-actions">
                            <button class="action-btn fav-btn ${isFav ? 'active' : ''}" data-id="${card.id}" title="Save to Favorites">
                                <i data-lucide="heart"></i>
                            </button>
                        </div>
                        <div class="card-tier-label">${card.tier}</div>
                        <div class="bank-name">${card.bank}</div>
                        <h3 style="margin-bottom: 1rem;">${card.name}</h3>
                        
                        <div class="limit-badge">Est. Limit: ৳${formattedLimit.toLocaleString()}</div>
                        
                        <ul class="feature-list">
                            ${card.features.map(f => `<li><i data-lucide="check-circle-2"></i> ${f}</li>`).join('')}
                            <li style="color: var(--primary); font-weight: 600;"><i data-lucide="percent"></i> 25% APR (Regulated Max)</li>
                        </ul>

                        <div style="margin-top: 2rem;">
                            <button class="btn-primary-outline" onclick="window.open('${targetUrl}', '_blank')" style="width: 100%; border-radius: 12px; display: flex; align-items: center; justify-content: center; gap: 8px;">
                                Apply with 2026 Guidelines <i data-lucide="external-link" style="width: 16px; height: 16px;"></i>
                            </button>
                        </div>
                    </div>
                `;
                cardGrid.innerHTML += cardHtml;
            });
            
            // Attach favorite listeners
            cardGrid.querySelectorAll('.fav-btn').forEach(btn => {
                btn.addEventListener('click', (e) => {
                    const id = e.currentTarget.getAttribute('data-id');
                    if(cardFavs.includes(id)) {
                        cardFavs = cardFavs.filter(f => f !== id);
                        e.currentTarget.classList.remove('active');
                    } else {
                        cardFavs.push(id);
                        e.currentTarget.classList.add('active');
                    }
                    localStorage.setItem('financebd_cards_favs', JSON.stringify(cardFavs));
                });
            });

        }

        updateView();
    }

    function updateView() {
        resultsArea.classList.add('active');
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
        resultsArea.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
});
