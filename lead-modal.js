/**
 * Global Information Modal and Bank Detail Logic for Finance BD
 * Handles the "Rules & Benefits" floating card with WhatsApp integration.
 */

window.App = {
    init() {
        this.addModalStyles();
        this.injectModalHTML();
    },

    addModalStyles() {
        const style = document.createElement('style');
        style.innerHTML = `
            .info-modal-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(15, 23, 42, 0.4); backdrop-filter: blur(12px);
                z-index: 10000; display: none; align-items: center; justify-content: center; opacity: 0; transition: opacity 0.3s;
            }
            .info-modal-overlay.active { display: flex; opacity: 1; }
            
            .info-card {
                background: var(--white); border-radius: 32px; padding: 40px; width: 90%; max-width: 500px;
                box-shadow: 0 40px 100px rgba(0,0,0,0.2); transform: translateY(30px); transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                position: relative; overflow: hidden;
            }
            .info-modal-overlay.active .info-card { transform: translateY(0); }
            
            body.dark-mode .info-card { background: #0f172a; border: 1px solid #1e293b; }
            
            .info-card h2 { margin-bottom: 1rem; color: var(--secondary); font-family: 'Outfit'; font-size: 2rem; }
            
            .result-summary-box {
                background: var(--primary-light); padding: 20px; border-radius: 20px; margin-bottom: 2rem;
                display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; border: 1px solid rgba(37, 99, 235, 0.1);
            }
            .result-summary-box .label { font-size: 0.7rem; text-transform: uppercase; color: var(--text-muted); margin-bottom: 5px; }
            .result-summary-box .val { font-size: 1.1rem; font-weight: 800; color: var(--primary); }
            
            .info-section { margin-bottom: 1.5rem; }
            .info-section h4 { color: var(--primary); margin-bottom: 0.5rem; font-size: 0.9rem; text-transform: uppercase; letter-spacing: 1px; }
            .info-section ul { list-style: none; padding: 0; }
            .info-section li { margin-bottom: 8px; font-size: 0.95rem; display: flex; align-items: center; gap: 0.5rem; color: var(--text-main); }
            .info-section li::before { content: "•"; color: var(--primary); font-weight: bold; }
            
            .cta-official {
                width: 100%; padding: 18px; background: var(--primary); color: white; border: none; border-radius: 16px;
                font-weight: 700; cursor: pointer; transition: 0.3s; display: flex; align-items: center; justify-content: center; gap: 0.75rem;
                text-decoration: none; margin-top: 1rem;
            }
            .cta-official:hover { transform: scale(1.02); filter: brightness(1.1); }
        `;
        document.head.appendChild(style);
    },

    injectModalHTML() {
        const modal = document.createElement('div');
        modal.className = 'info-modal-overlay';
        modal.id = 'infoModal';
        modal.onclick = (e) => { if(e.target === modal) this.closeInfo(); };
        modal.innerHTML = `
            <div class="info-card">
                <button onclick="App.closeInfo()" style="position: absolute; top: 25px; right: 25px; border: none; background: #f1f5f9; width: 35px; height: 35px; border-radius: 50%; cursor: pointer;"><i data-lucide="x" style="width: 18px;"></i></button>
                <div id="info-content-target">
                    <!-- Dynamic Content -->
                </div>
            </div>
        `;
        document.body.appendChild(modal);
    },

    showInfo(bank, rate, interest, maturity) {
        const isBn = localStorage.getItem('siteLang') === 'bn';
        const target = document.getElementById('info-content-target');
        
        // Official FDR page URLs — keys match EXACTLY the bank names in data.js and script.js
        const officialUrls = {
            // --- From data.js (fdrRates, used in index.html inline renderer) ---
            'Standard Chartered':        'https://www.sc.com/bd/save/fixed-deposits/',
            'The City Bank':             'https://www.thecitybank.com/product/fixed-deposit',
            'Islami Bank BB':            'https://www.islamibankbd.com/personal_banking/mudaraba_term_deposit.php',
            'Mutual Trust Bank (MTB)':   'https://www.mutualtrustbank.com/retail/deposits/fixed-deposit/',
            'EBL':                       'https://www.ebl.com.bd/retail/ebl-fixed-deposit',
            'BRAC Bank':                 'https://www.bracbank.com/en/personal/retail-deposits/fixed-deposit',
            'Dutch-Bangla Bank (DBBL)':  'https://www.dutchbanglabank.com/personal/fixed-deposit.html',
            'Prime Bank':                'https://primebank.com.bd/personal-banking/deposits/fixed-deposit',
            'Bank Asia':                 'https://www.bankasia-bd.com/product/deposit/fixed-deposit-receipt',
            'Jamuna Bank':               'https://www.jamunabankbd.com/deposits/fixed-deposit',
            'NRB Bank':                  'https://www.nrbbank.com.bd/deposits/fixed-deposit',
            'IFIC Bank':                 'https://www.ificbank.com.bd/deposits/term-deposit',
            'Pubali Bank':               'https://www.pubalibangla.com/retail-banking/deposits/fdr',
            'South East Bank':           'https://www.southeastbank.com.bd/deposit/fixed-deposit',
            'Mercantile Bank':           'https://www.mblbd.com/personal-banking/deposits/term-deposit',
            'One Bank':                  'https://www.onebank.com.bd/personal/fixed-deposit',
            'NRBC Bank':                 'https://www.nrbcbank.com.bd/retail-banking/fixed-deposit',
            'Sonali Bank PLC':           'https://www.sonalibank.com.bd/product-pages/deposit/fdr',
            'Janata Bank PLC':           'https://www.janatabank-bd.com/products-services/deposit/fixed-deposit',
            'Social Islami Bank':        'https://www.sibl-bd.com/personal-banking/deposit/term-deposit',
            // --- From script.js (banksData, used in Explore Schemes modal) ---
            'BRAC Bank':                 'https://www.bracbank.com/en/personal/retail-deposits/fixed-deposit',
            'Dutch-Bangla Bank':         'https://www.dutchbanglabank.com/personal/fixed-deposit.html',
            'Islami Bank (IBBL)':        'https://www.islamibankbd.com/personal_banking/mudaraba_term_deposit.php',
            'Eastern Bank (EBL)':        'https://www.ebl.com.bd/retail/ebl-fixed-deposit',
            'Mutual Trust Bank':         'https://www.mutualtrustbank.com/retail/deposits/fixed-deposit/',
            'Trust Bank':                'https://www.trustbank.com.bd/fixed-deposit-receipt-fdr',
            'UCB Bank':                  'https://www.ucb.com.bd/retail-banking/deposits/fixed-deposit',
        };

        const bankUrl = officialUrls[bank] || null;
        
        target.innerHTML = `
            <h2>${bank}</h2>
            
            <div class="result-summary-box">
                <div>
                    <div class="label">${isBn ? 'নিট মুনাফা' : 'Net Profit'}</div>
                    <div class="val">৳${parseInt(interest).toLocaleString()}</div>
                </div>
                <div>
                    <div class="label">${isBn ? 'পূর্ণতা মূল্য' : 'Maturity Value'}</div>
                    <div class="val">৳${parseInt(maturity).toLocaleString()}</div>
                </div>
            </div>

            <div class="info-section">
                <h4>${isBn ? 'প্রয়োজনীয় কাগজপত্র' : 'Required Documents'}</h4>
                <ul>
                    <li>${isBn ? '২ কপি পাসপোর্ট সাইজের ছবি' : '2 Passport size photos'}</li>
                    <li>${isBn ? 'এনআইডি কার্ডের ফটোকপি' : 'NID/Passport Photocopy'}</li>
                    <li>${isBn ? 'ট্যাক্স সার্টিফিকেট (ই-টিন লিংক করা)' : 'TIN Certificate (ETIN)'}</li>
                </ul>
            </div>

            ${bankUrl ? `
            <a href="${bankUrl}" target="_blank" rel="noopener noreferrer" class="cta-official">
                ${isBn ? 'অফিসিয়াল ওয়েবসাইট দেখুন' : 'Visit Official Bank Page'}
                <i data-lucide="external-link" style="width: 20px;"></i>
            </a>` : `
            <div style="margin-top:1rem;padding:14px;background:#f8fafc;border-radius:14px;border:1px solid var(--border);text-align:center;font-size:0.85rem;color:var(--text-muted);">
                Visit the bank's branch or call their helpline for FDR details.
            </div>`}
        `;
        
        document.getElementById('infoModal').classList.add('active');
        if (typeof lucide !== 'undefined') lucide.createIcons();
    },

    closeInfo() {
        document.getElementById('infoModal').classList.remove('active');
    }
};

App.init();

