/**
 * Centralized Financial Data and Bank Categories for Finance BD
 * UPDATED: April 3, 2026 (Full Market Index with Smart Categorization)
 */

window.FDR_DATA = {
    // Official Metadata
    lastUpdated: "April 3, 2026 (Live Sync & AI Analysis Active)",
    
    // Comprehensive Fixed Deposit Database
    fdrRates: [
        { bank: 'Standard Chartered', rate: 9.75, minAmount: 100000, type: 'Conventional', rating: 'AAA', payout: 'Flexible' },
        { bank: 'The City Bank', rate: 9.50, minAmount: 50000, type: 'Conventional', rating: 'AA+', payout: 'Monthly/Annual' },
        { bank: 'Islami Bank BB', rate: 9.00, minAmount: 50000, type: 'Islamic', rating: 'AAA', payout: 'At Maturity' },
        { bank: 'Mutual Trust Bank (MTB)', rate: 9.60, minAmount: 50000, type: 'Conventional', rating: 'AA', payout: 'Flexible' },
        { bank: 'EBL', rate: 9.40, minAmount: 50000, type: 'Conventional', rating: 'AAA', payout: 'Annual' },
        { bank: 'BRAC Bank', rate: 9.25, minAmount: 25000, type: 'Conventional', rating: 'AAA', payout: 'Monthly' },
        { bank: 'Dutch-Bangla Bank (DBBL)', rate: 9.10, minAmount: 10000, type: 'Conventional', rating: 'AA+', payout: 'At Maturity' },
        { bank: 'Prime Bank', rate: 9.35, minAmount: 50000, type: 'Conventional', rating: 'AA', payout: 'Monthly' },
        { bank: 'Bank Asia', rate: 9.45, minAmount: 25000, type: 'Islamic', rating: 'AA+', payout: 'Flexible' },
        { bank: 'Jamuna Bank', rate: 9.65, minAmount: 50000, type: 'Islamic', rating: 'AA', payout: 'Annual' },
        { bank: 'NRB Bank', rate: 9.80, minAmount: 100000, type: 'Conventional', rating: 'AA-', payout: 'Monthly' },
        { bank: 'IFIC Bank', rate: 9.20, minAmount: 20000, type: 'Conventional', rating: 'A+', payout: 'At Maturity' },
        { bank: 'Pubali Bank', rate: 8.85, minAmount: 25000, type: 'Conventional', rating: 'AA', payout: 'Annual' },
        { bank: 'South East Bank', rate: 9.40, minAmount: 50000, type: 'Conventional', rating: 'AA+', payout: 'Monthly' },
        { bank: 'Mercantile Bank', rate: 9.55, minAmount: 50000, type: 'Conventional', rating: 'AA', payout: 'Flexible' },
        { bank: 'One Bank', rate: 9.70, minAmount: 50000, type: 'Conventional', rating: 'AA-', payout: 'Annual' },
        { bank: 'NRBC Bank', rate: 9.85, minAmount: 100000, type: 'Conventional', rating: 'AA', payout: 'At Maturity' },
        { bank: 'Sonali Bank PLC', rate: 8.50, minAmount: 10000, type: 'Govt-Back', rating: 'Govt', payout: 'At Maturity' },
        { bank: 'Janata Bank PLC', rate: 8.45, minAmount: 10000, type: 'Govt-Back', rating: 'Govt', payout: 'At Maturity' },
        { bank: 'Social Islami Bank', rate: 9.15, minAmount: 50000, type: 'Islamic', rating: 'AA-', payout: 'Monthly' }
    ],

    // Loan Category Benchmarks
    loans: {
        personal: {
            avgRate: 12.5,
            banks: [
                { name: 'The City Bank', rate: 12.00, features: ['Fast track', 'Top-up available'] },
                { name: 'Standard Chartered', rate: 13.00, features: ['International standard', 'Digital app'] },
                { name: 'BRAC Bank', rate: 12.50, features: ['Retail focus', 'No hidden fees'] },
                { name: 'Mutual Trust Bank', rate: 13.25, features: ['Minimal docs', 'Flexible'] }
            ],
            docs: ['6M Bank Statement', 'Salary Certificate', 'NID & Photo', 'Latest e-TIN', 'Utility Bill']
        },
        home: {
            avgRate: 11.0,
            banks: [
                { name: 'DBH Finance', rate: 10.50, features: ['Specialist Mortgage', 'Fastest processing'] },
                { name: 'IDLC Finance', rate: 11.50, features: ['Flexible repayment', 'Digital service'] },
                { name: 'BRAC Bank', rate: 11.00, features: ['Competitive rates', 'Large network'] },
                { name: 'MTB', rate: 11.75, features: ['Minimal charges', 'Easy documentation'] }
            ],
            docs: ['Property Deed', 'RAJUK Approved Plan', 'NEC Certificate', '12M Bank Statement', 'Tax Receipt']
        },
        car: {
            avgRate: 12.0,
            banks: [
                { name: 'Standard Chartered', rate: 11.50, features: ['0.50% fee only', 'Recond support'] },
                { name: 'EBL Auto-Loan', rate: 12.00, features: ['Digital tracker', 'Long tenure'] },
                { name: 'BRAC Bank PLC', rate: 12.50, features: ['Insurance tie-ups', 'Easy sanctions'] },
                { name: 'Mutual Trust Bank', rate: 11.75, features: ['Best for EV', 'Simplified processing'] }
            ],
            docs: ['Quotation', 'Latest NID/TIN', 'Utility Bills', '6M Bank Statement', 'Salary Certificate']
        }
    },

    // Card Database
    cards: [
        { id: 'city-amex-plat', bank: 'City Bank', name: 'Amex Platinum', multiplier: 2.5, minIncome: 50000 },
        { id: 'ebl-visa-plat', bank: 'EBL', name: 'Visa Platinum', multiplier: 2.5, minIncome: 50000 },
        { id: 'scb-visa-sign', bank: 'SCB', name: 'Visa Signature', multiplier: 3.5, minIncome: 100000 }
    ],

    // National Budget Data (Tk in Crore)
    budget: {
        historic: [
            { year: '2020-21', total: 568000 },
            { year: '2021-22', total: 603681 },
            { year: '2022-23', total: 678006 },
            { year: '2023-24', total: 761785 },
            { year: '2024-25', total: 797000 },
            { year: '2025-26', total: 790000 }
        ],
        sectors: [
            { name: 'Public Service & Interest', percentage: 25, color: '#6366f1' },
            { name: 'Transport & Comm.', percentage: 14, color: '#f59e0b' },
            { name: 'Education & Tech', percentage: 13, color: '#10b981' },
            { name: 'Health', percentage: 7, color: '#ef4444' },
            { name: 'Energy & Power', percentage: 6, color: '#8b5cf6' },
            { name: 'Social Security', percentage: 6, color: '#ec4899' },
            { name: 'Agriculture', percentage: 5, color: '#22c55e' },
            { name: 'Others', percentage: 24, color: '#94a3b8' }
        ],
        revenue: [
            { source: 'NBR Tax Revenue', percentage: 61, color: '#10b981' },
            { source: 'Non-NBR & Other', percentage: 6, color: '#3b82f6' },
            { source: 'Domestic Borrowing', percentage: 20, color: '#f59e0b' },
            { source: 'Foreign Loans & Grants', percentage: 13, color: '#ec4899' }
        ],
        citizen: {
            population: 173000000,
            perCapitaTotal: 46069,
            perCapitaEducation: 5988,
            perCapitaHealth: 3224
        }
    },

    // Dictionary
    translations: {
        en: {
            site_title: 'Finance BD',
            nav_fdr: 'FDR', nav_cards: 'Cards', nav_loans: 'Loans', nav_emi: 'EMI Tool', nav_tax: 'Income Tax', nav_budget: 'Budget Analytics',
            hero_title: 'Smart Financial Discovery',
            hero_subtitle: 'Bangladesh\'s premium platform for comparing FDR, Loans, and Credit Cards across all major banks.',
            monthly_income: 'Investment Amount',
            compare_tray: 'Compare Selected',
            filter_islamic: 'Islamic Only',
            filter_high_yield: 'High Yield',
            filter_all: 'All Categories',
            tax_title: 'Income Tax Calculator',
            tax_subtitle: 'Calculate your payable income tax returns easily.',
            total_income: 'Total Annual Income',
            investment_amount: 'Investment Amount',
            tax_category: 'Taxpayer Category',
            tax_location: 'Location (City)',
            calculate_tax: 'Calculate Net Tax',
            budget_title: 'National Budget Analytics',
            budget_subtitle: 'A historical perspective on Bangladesh\'s fiscal landscape (2020-2026).',
            revenue_title: 'Revenue Sources (FY 2025)',
            revenue_subtitle: 'Where every 1 Taka of the national budget comes from.',
            citizen_title: 'The Citizen Perspective',
            citizen_subtitle: 'Making the massive numbers relatable to every person.'
        },
        bn: {
            site_title: 'এফডিআর কম্পেয়ার.বিডি',
            nav_fdr: 'এফডিআর', nav_cards: 'কার্ডস', nav_loans: 'লোন', nav_emi: 'ইএমআই', nav_tax: 'ইনকাম ট্যাক্স', nav_budget: 'বাজেট বিশ্লেষণ',
            hero_title: 'স্মার্ট তথ্য অনুসন্ধান',
            hero_subtitle: 'বাংলাদেশের সকল ব্যাংকের এফডিআর এবং লোনের তথ্য এক জায়গায় তুলনা করুন।',
            monthly_income: 'বিনিয়োগের পরিমাণ',
            compare_tray: 'নির্বাচিত ব্যাংক তুলনা',
            filter_islamic: 'ইসলামিক ব্যাংকিং',
            filter_high_yield: 'বেশি মুনাফা',
            filter_all: 'সব ব্যাংক',
            tax_title: 'আয়কর ক্যালকুলেটর',
            tax_subtitle: 'সহজেই সরাসরি আপনার বার্ষিক আয়কর গণনা করুন।',
            total_income: 'মোট বার্ষিক আয়',
            investment_amount: 'বিনিয়োগের পরিমাণ',
            tax_category: 'করদাতার বিভাগ',
            tax_location: 'অবস্থান (শহর)',
            calculate_tax: 'ট্যাক্স গণনা করুন',
            budget_title: 'জাতীয় বাজেট বিশ্লেষণ',
            budget_subtitle: 'বাংলাদেশের অর্থবছর ২০২০-২০২৬ এর বাজেটের ঐতিহাসিক চিত্র।',
            revenue_title: 'আয়ের উৎস (২০২৪-২৫ অর্থবছর)',
            revenue_subtitle: 'জাতীয় বাজেটের প্রতিটি ১ টাকা যেখান থেকে আসে।',
            citizen_title: 'নাগরিকের দৃষ্টিভঙ্গি',
            citizen_subtitle: 'বড় বাজেট সংখ্যাগুলোকে সাধারণ মানুষের জন্য বোধগম্য করা।'
        }
    }
};

