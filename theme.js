/**
 * Finance BD - Central Theme & UI Logic
 * Manages: Theme Toggle, Mobile Nav, Accordions, Language Switching
 */

window.Theme = {
    init() {
        this.standardizeNav();
        this.addGlobalStyles();
        this.setupMobileMenu();
        this.setupDropdowns();
        this.injectThemeToggle();
        this.registerServiceWorker();
        
        // Initial setup
        this.applySavedTheme();
        this.setupScrollAnimations();
        this.injectInstallBanner();
        
        // Load initial language
        const savedLang = localStorage.getItem('siteLang') || 'en';
        this.setLanguage(savedLang);

        // Show tour only once
        if (!localStorage.getItem('fb_tour_done') && window.location.pathname.includes('index')) {
            setTimeout(() => this.showOnboardingTour(), 800);
        }
    },

    standardizeNav() {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;

        const page = window.location.pathname.split('/').pop() || 'index.html';

        // Determine which top-level item is active
        const isActive = (pages) => pages.some(p => page.includes(p));

        const fdrActive = isActive(['index.html', 'index']) && !page.includes('fdr-ladder') ? 'class="active"' : '';
        const cardsActive = isActive(['cards.html']) ? 'class="active"' : '';
        const loansActive = isActive(['personal-loan', 'home-loan', 'car-loan']) ? 'class="active"' : '';
        const emiActive = isActive(['emi.html']) ? 'class="active"' : '';
        const toolsActive = isActive(['dps.html', 'savings-goal', 'net-worth', 'fdr-ladder']) ? 'class="active"' : '';
        const taxActive = isActive(['tax.html']) ? 'class="active"' : '';
        const budgetActive = isActive(['budget.html']) ? 'class="active"' : '';

        navLinks.innerHTML = `
            <a href="index.html" ${fdrActive} data-t="nav_fdr">FDR</a>
            <a href="cards.html" ${cardsActive} data-t="nav_cards">Cards</a>
            <div class="dropdown">
                <a href="#" ${loansActive}><span data-t="nav_loans">Loans</span> <i data-lucide="chevron-down" style="width:14px;height:14px;vertical-align:middle;"></i></a>
                <div class="dropdown-content">
                    <a href="personal-loan.html">Personal Loan</a>
                    <a href="home-loan.html">Home Loan</a>
                    <a href="car-loan.html">Car Loan</a>
                </div>
            </div>
            <a href="emi.html" ${emiActive} data-t="nav_emi">EMI Tool</a>
            <div class="dropdown">
                <a href="#" ${toolsActive}>Tools <i data-lucide="chevron-down" style="width:14px;height:14px;vertical-align:middle;"></i></a>
                <div class="dropdown-content">
                    <a href="dps.html">DPS Calculator</a>
                    <a href="savings-goal.html">Savings Goal</a>
                    <a href="net-worth.html">Net Worth</a>
                    <a href="fdr-ladder.html">FDR Ladder</a>
                </div>
            </div>
            <a href="tax.html" ${taxActive}><span data-t="nav_tax">Income Tax</span></a>
            <a href="budget.html" ${budgetActive} data-t="nav_budget">Budget</a>
            <div class="lang-toggle">
                <button id="lang-en" class="active" onclick="setLanguage('en')">EN</button>
                <button id="lang-bn" onclick="setLanguage('bn')">বাংলা</button>
            </div>
        `;

        // Render Lucide icons injected into the nav
        if (window.lucide) window.lucide.createIcons();
    },

    addGlobalStyles() {
        const style = document.createElement('style');
        style.innerHTML = `
            .mobile-menu-toggle { display: none; background: none; border: none; padding: 10px; cursor: pointer; color: var(--secondary); z-index: 3500; }
            .nav-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); backdrop-filter: blur(8px); display: none; z-index: 2800; opacity: 0; transition: opacity 0.3s; }
            .nav-overlay.active { display: block; opacity: 1; }
            
            @media (max-width: 768px) {
                .mobile-menu-toggle { display: block; }
                .nav-links {
                    position: fixed; top: 0; right: -100%; width: 75%; height: 100vh;
                    background: var(--white); flex-direction: column; padding: 6rem 2rem;
                    transition: right 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 3000;
                    box-shadow: -10px 0 30px rgba(0,0,0,0.1); display: flex !important;
                }
                .nav-links.active { right: 0; }
                .nav-links a { width: 100%; font-size: 1.2rem; border-bottom: 1px solid var(--border); padding: 10px 0; }
                .dropdown-content { display: none; padding-left: 1rem; border-left: 2px solid var(--primary); margin-top: 10px; }
                .dropdown.active .dropdown-content { display: block; }
            }
            .theme-toggle-btn { background: #f1f5f9; color: var(--secondary); border: none; width: 38px; height: 38px; border-radius: 12px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: all 0.3s; }
            body.dark-mode .theme-toggle-btn { background: #1e293b; color: #818cf8; }
        `;
        document.head.appendChild(style);
    },

    setupMobileMenu() {
        const nav = document.querySelector('.nav-links');
        const headerContainer = document.querySelector('.main-header nav') || document.querySelector('.main-header .container');
        if (!nav || !headerContainer) return;

        let overlay = document.querySelector('.nav-overlay') || document.createElement('div');
        if (!overlay.parentNode) { overlay.className = 'nav-overlay'; document.body.appendChild(overlay); }

        let toggle = document.querySelector('.mobile-menu-toggle');
        if (!toggle) {
            toggle = document.createElement('button');
            toggle.className = 'mobile-menu-toggle';
            toggle.innerHTML = '<i data-lucide="menu"></i>';
            const logo = document.querySelector('.logo');
            if (logo) logo.after(toggle);
            else headerContainer.prepend(toggle);
        }

        toggle.onclick = (e) => {
            e.preventDefault();
            const isOpen = nav.classList.toggle('active');
            overlay.classList.toggle('active');
            toggle.innerHTML = `<i data-lucide="${isOpen ? 'x' : 'menu'}"></i>`;
            if (window.lucide) window.lucide.createIcons();
            if (!isOpen) document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
        };

        overlay.onclick = () => {
            nav.classList.remove('active');
            overlay.classList.remove('active');
            toggle.innerHTML = '<i data-lucide="menu"></i>';
            if (window.lucide) window.lucide.createIcons();
            document.querySelectorAll('.dropdown').forEach(d => d.classList.remove('active'));
        };
    },

    setupDropdowns() {
        document.querySelectorAll('.dropdown').forEach(dd => {
            const toggle = dd.querySelector('a');
            if (toggle) {
                toggle.addEventListener('click', (e) => {
                    if (window.innerWidth <= 768) {
                        e.preventDefault();
                        e.stopPropagation();
                        const isNowActive = dd.classList.toggle('active');
                        document.querySelectorAll('.dropdown').forEach(other => {
                            if (other !== dd) other.classList.remove('active');
                        });
                    }
                });
            }
        });
    },

    setupScrollAnimations() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-fade-up');
                    entry.target.style.opacity = '1';
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.05, rootMargin: '0px 0px -30px 0px' });

        const selectors = [
            '.calculator-card', '.tax-card', '.guide-card', 
            '.guideline-point', '.offer-card', '.info-modules > div',
            '.stat-box', '.result-panel'
        ];
        
        const elements = document.querySelectorAll(selectors.join(', '));
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            observer.observe(el);
        });

        // Dynamic elements (like FDR search results)
        const observeDynamic = new MutationObserver((mutations) => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1 && (node.className.includes('card') || node.tagName === 'TR')) {
                        node.classList.add('animate-fade-up');
                        node.style.animationFillMode = 'both';
                        // Stagger dynamic children
                        const index = Array.from(node.parentNode.children).indexOf(node);
                        node.style.animationDelay = `${(index % 8) * 0.08}s`;
                    }
                });
            });
        });

        const listsToObserve = ['fdr-list', 'card-list', 'amort-table'];
        listsToObserve.forEach(id => {
            const list = document.getElementById(id);
            if (list) observeDynamic.observe(list, { childList: true, subtree: true });
        });
        
        // Float hero elements for cool visual
        const heroFloat = document.querySelector('.calculator-card') || document.querySelector('.tax-card');
        if(heroFloat && window.innerWidth > 900) {
            heroFloat.classList.add('animate-float');
        }
    },

    setLanguage(lang) {
        localStorage.setItem('siteLang', lang);
        document.querySelectorAll('.lang-toggle button').forEach(b => {
             b.classList.toggle('active', b.id === `lang-${lang}`);
        });
        
        document.body.classList.toggle('lang-bn', lang === 'bn');

        if (window.FDR_DATA && window.FDR_DATA.translations) {
            const dict = window.FDR_DATA.translations[lang];
            document.querySelectorAll('[data-t]').forEach(el => {
                const key = el.getAttribute('data-t');
                if (dict[key]) {
                    // Update text content safely while preserving icon siblings
                    el.textContent = dict[key];
                }
            });
            
            // On certain pages, we might need a custom refresh
            if (window.updateComparison) window.updateComparison();
            if (window.updateTaxUI) window.updateTaxUI();
        }
    },

    injectThemeToggle() {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;
        let btn = document.getElementById('theme-toggle') || document.createElement('button');
        if (!btn.parentNode) {
            btn.id = 'theme-toggle'; btn.className = 'theme-toggle-btn';
            btn.innerHTML = '<i data-lucide="moon"></i>';
            navLinks.appendChild(btn);
        }
        btn.onclick = () => this.toggleTheme();
    },

    toggleTheme() {
        const isDark = document.body.classList.toggle('dark-mode');
        localStorage.setItem('siteTheme', isDark ? 'dark' : 'light');
        this.updateIcon(isDark ? 'sun' : 'moon');
    },

    updateIcon(iconName) {
        const btn = document.getElementById('theme-toggle');
        if (btn) btn.innerHTML = `<i data-lucide="${iconName}"></i>`;
        if (window.lucide) window.lucide.createIcons();
    },

    applySavedTheme() {
        const isDark = localStorage.getItem('siteTheme') === 'dark';
        document.body.classList.toggle('dark-mode', isDark);
        this.updateIcon(isDark ? 'sun' : 'moon');
    },

    registerServiceWorker() {
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.register('/sw.js').catch(() => {});
        }
    },

    injectInstallBanner() {
        let deferredPrompt;
        window.addEventListener('beforeinstallprompt', (e) => {
            e.preventDefault();
            deferredPrompt = e;
            const banner = document.createElement('div');
            banner.id = 'install-banner';
            banner.style.cssText = `position:fixed;bottom:1.5rem;left:50%;transform:translateX(-50%);background:#1e293b;color:white;padding:12px 20px;border-radius:16px;display:flex;align-items:center;gap:12px;z-index:9999;box-shadow:0 10px 40px rgba(0,0,0,0.3);font-size:0.9rem;font-weight:600;animation:fadeUpElement 0.4s ease;`;
            banner.innerHTML = `<span>📱 Install Finance BD as an app</span><button onclick="window.Theme.installApp()" style="background:#2563eb;color:white;border:none;padding:6px 14px;border-radius:10px;cursor:pointer;font-weight:700;">Install</button><button onclick="document.getElementById('install-banner').remove()" style="background:none;border:none;color:#94a3b8;cursor:pointer;font-size:1.2rem;line-height:1;">×</button>`;
            document.body.appendChild(banner);
            this._deferredPrompt = deferredPrompt;
        });
    },

    installApp() {
        if (this._deferredPrompt) {
            this._deferredPrompt.prompt();
            this._deferredPrompt.userChoice.then(() => {
                const b = document.getElementById('install-banner');
                if (b) b.remove();
                this._deferredPrompt = null;
            });
        }
    },

    showOnboardingTour() {
        const steps = [
            { title: '👋 Welcome to Finance BD!', text: 'Bangladesh\'s most comprehensive financial comparison platform. Let us show you around.' },
            { title: '💰 Compare FDR Rates', text: 'Enter your amount and tenure to instantly compare fixed deposit rates across 20+ banks. Sorted by highest return.' },
            { title: '🎯 New Tools Available', text: 'Try our new DPS Calculator, Savings Goal Planner, Net Worth Tracker, and FDR Ladder Strategy!' },
            { title: '🌙 Dark Mode & Bilingual', text: 'Switch between light/dark mode and English/বাংলা using the controls in the top-right. Settings are saved.' },
        ];
        let current = 0;

        const overlay = document.createElement('div');
        overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.6);backdrop-filter:blur(6px);z-index:99998;display:flex;align-items:center;justify-content:center;padding:1rem;';

        const box = document.createElement('div');
        box.style.cssText = 'background:white;border-radius:24px;padding:2.5rem;max-width:440px;width:100%;text-align:center;position:relative;animation:fadeUpElement 0.4s ease;';

        const render = () => {
            const s = steps[current];
            box.innerHTML = `
                <div style="font-size:0.75rem;font-weight:700;color:var(--text-muted);text-transform:uppercase;letter-spacing:1px;margin-bottom:1rem;">Step ${current+1} of ${steps.length}</div>
                <div style="font-size:1.5rem;font-weight:800;color:var(--secondary);font-family:'Outfit';margin-bottom:0.75rem;">${s.title}</div>
                <p style="color:var(--text-muted);font-size:1rem;line-height:1.6;margin-bottom:2rem;">${s.text}</p>
                <div style="display:flex;gap:1rem;">
                    ${current > 0 ? '<button onclick="window.Theme._tourPrev()" style="flex:1;padding:12px;border-radius:12px;border:1.5px solid var(--border);background:white;font-weight:600;cursor:pointer;">← Back</button>' : ''}
                    <button onclick="window.Theme._tourNext()" style="flex:2;padding:12px;border-radius:12px;background:var(--primary);color:white;border:none;font-weight:700;font-size:1rem;cursor:pointer;">${current === steps.length - 1 ? 'Get Started! 🚀' : 'Next →'}</button>
                </div>
                <button onclick="window.Theme._tourClose()" style="position:absolute;top:1rem;right:1rem;background:none;border:none;font-size:1.5rem;color:var(--text-muted);cursor:pointer;line-height:1;">×</button>
                <div style="display:flex;justify-content:center;gap:6px;margin-top:1.5rem;">
                    ${steps.map((_,i) => `<div style="width:8px;height:8px;border-radius:50%;background:${i===current?'var(--primary)':'#e2e8f0'};"></div>`).join('')}
                </div>
            `;
        };

        this._tourNext = () => { if (current < steps.length - 1) { current++; render(); } else { this._tourClose(); } };
        this._tourPrev = () => { if (current > 0) { current--; render(); } };
        this._tourClose = () => { overlay.remove(); localStorage.setItem('fb_tour_done', '1'); };

        overlay.addEventListener('click', (e) => { if (e.target === overlay) this._tourClose(); });
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        render();
    }
};
window.FinanceBD = {
    shareResult(title, text) {
        const fullText = `${title}\n${text}\n\nCalculated at Finance BD — financebd.com`;
        if (navigator.share) {
            navigator.share({ title, text: fullText }).catch(() => {});
        } else {
            window.open('https://wa.me/?text=' + encodeURIComponent(fullText), '_blank');
        }
    },
    copyResult(text) {
        navigator.clipboard.writeText(text).then(() => {
            const toast = document.createElement('div');
            toast.textContent = '✅ Copied to clipboard!';
            toast.style.cssText = 'position:fixed;bottom:5rem;left:50%;transform:translateX(-50%);background:#1e293b;color:white;padding:10px 20px;border-radius:12px;z-index:99999;font-size:0.9rem;font-weight:600;animation:fadeUpElement 0.3s ease;';
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2500);
        });
    }
};

// Global setLanguage alias for buttons
window.setLanguage = (l) => Theme.setLanguage(l);

// Startup
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => Theme.init());
} else {
    Theme.init();
}

