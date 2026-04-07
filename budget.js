/**
 * Bangladesh National Budget Analytics - 2026 Engine
 * Visualizes historic budget data and sector-wise distribution.
 */

const BudgetEngine = {
    init() {
        this.renderQuickStats();
        this.renderCitizenStats();
        this.renderRevenueChart();
        this.renderGrowthChart();
        this.renderSectorBreakdown();
    },

    renderRevenueChart() {
        const chart = document.getElementById('revenue-chart');
        const legend = document.getElementById('revenue-legend');
        if (!chart || !legend) return;

        const data = window.FDR_DATA.budget.revenue;
        
        chart.innerHTML = '';
        legend.innerHTML = '';

        data.forEach(item => {
            // Bar
            const seg = document.createElement('div');
            seg.className = 'revenue-segment';
            seg.style.width = `${item.percentage}%`;
            seg.style.background = item.color;
            seg.innerHTML = item.percentage > 10 ? `${item.percentage}%` : '';
            chart.appendChild(seg);

            // Legend
            const leg = document.createElement('div');
            leg.className = 'rev-item';
            leg.innerHTML = `
                <div class="rev-dot" style="background: ${item.color}"></div>
                <span>${item.source} (${item.percentage}%)</span>
            `;
            legend.appendChild(leg);
        });
    },

    renderCitizenStats() {
        const container = document.getElementById('citizen-stats');
        if (!container) return;

        const c = window.FDR_DATA.budget.citizen;
        const items = [
            { icon: 'users', label: 'Average Spend Per Citizen', value: c.perCapitaTotal },
            { icon: 'graduation-cap', label: 'Education Spend Per Kid', value: c.perCapitaEducation },
            { icon: 'stethoscope', label: 'Health Spend Per Person', value: c.perCapitaHealth },
            { icon: 'heart-pulse', label: 'Social Safety Per Person', value: '৳2,800' }
        ];

        container.innerHTML = items.map(item => `
            <div class="per-capita-card">
                <div class="per-capita-icon">
                    <i data-lucide="${item.icon}"></i>
                </div>
                <div class="per-capita-amount">${typeof item.value === 'number' ? '৳' + item.value.toLocaleString() : item.value}</div>
                <div class="per-capita-label">${item.label}</div>
            </div>
        `).join('');
        
        if (window.lucide) window.lucide.createIcons();
    },

    renderGrowthChart() {
        const container = document.getElementById('budget-growth-chart');
        if (!container) return;

        const data = window.FDR_DATA.budget.historic;
        const max = Math.max(...data.map(d => d.total));
        
        container.innerHTML = '';
        data.forEach(d => {
            const height = (d.total / max) * 100;
            const bar = document.createElement('div');
            bar.className = 'growth-bar-wrapper';
            bar.innerHTML = `
                <div class="growth-bar" style="height: ${height}%" title="৳${d.total.toLocaleString()} Cr">
                    <span class="bar-value">৳${(d.total/1000).toFixed(1)}k Cr</span>
                </div>
                <span class="bar-label">${d.year}</span>
            `;
            container.appendChild(bar);
        });
    },

    renderSectorBreakdown() {
        const container = document.getElementById('sector-list');
        const pieContainer = document.getElementById('sector-pie');
        if (!container || !pieContainer) return;

        const sectors = window.FDR_DATA.budget.sectors;
        const totalAmount = window.FDR_DATA.budget.historic[window.FDR_DATA.budget.historic.length - 1].total;
        
        // Render Legend List
        container.innerHTML = '';
        sectors.forEach((s, index) => {
            const item = document.createElement('div');
            item.className = 'sector-item';
            item.dataset.index = index;
            item.innerHTML = `
                <div class="sector-dot" style="background: ${s.color}"></div>
                <div class="sector-info">
                    <span class="sector-name">${s.name}</span>
                    <span class="sector-percentage">${s.percentage}%</span>
                </div>
                <div class="sector-progress">
                    <div class="progress-fill" style="width: ${s.percentage}%; background: ${s.color}"></div>
                </div>
            `;
            
            item.addEventListener('mouseenter', () => this.highlightSector(index));
            item.addEventListener('mouseleave', () => this.resetHighlight());
            container.appendChild(item);
        });

        // Render Doughnut Chart (High fidelity)
        let cumulativePercent = 0;
        const svgContent = sectors.map((s, index) => {
            const startStr = this.getCoordinatesForPercent(cumulativePercent);
            cumulativePercent += s.percentage / 100;
            const endStr = this.getCoordinatesForPercent(cumulativePercent);
            const largeArcFlag = s.percentage / 100 > 0.5 ? 1 : 0;
            
            return `
                <path 
                    d="M ${startStr[0]} ${startStr[1]} A 1 1 0 ${largeArcFlag} 1 ${endStr[0]} ${endStr[1]} L 0 0" 
                    fill="${s.color}" 
                    class="chart-slice" 
                    data-index="${index}"
                    style="transition: all 0.3s; cursor: pointer; transform-origin: center;"
                ></path>
            `;
        }).join('');

        pieContainer.style.position = 'relative';
        pieContainer.innerHTML = `
            <svg viewBox="-1.1 -1.1 2.2 2.2" style="transform: rotate(-90deg); overflow: visible;">
                ${svgContent}
                <circle cx="0" cy="0" r="0.65" fill="white"></circle>
            </svg>
            <div class="pie-center-info">
                <div class="pie-center-label">Total Budget</div>
                <div class="pie-center-value">৳${(totalAmount/1000).toFixed(1)}k Cr</div>
            </div>
        `;

        // Add slice interactions
        pieContainer.querySelectorAll('.chart-slice').forEach(slice => {
            slice.addEventListener('mouseenter', (e) => {
                const idx = slice.dataset.index;
                this.highlightSector(idx);
                this.showTooltip(e, sectors[idx], totalAmount);
            });
            slice.addEventListener('mouseleave', () => {
                this.resetHighlight();
                this.hideTooltip();
            });
        });
    },

    highlightSector(index) {
        // Highlight Slice
        const slices = document.querySelectorAll('.chart-slice');
        slices.forEach(s => {
            if (s.dataset.index == index) {
                s.style.transform = 'scale(1.08)';
                s.style.filter = 'drop-shadow(0 5px 15px rgba(0,0,0,0.2))';
                s.style.opacity = '1';
            } else {
                s.style.opacity = '0.4';
                s.style.transform = 'scale(1)';
            }
        });

        // Highlight Legend Item
        document.querySelectorAll('.sector-item').forEach(item => {
            item.style.opacity = (item.dataset.index == index) ? '1' : '0.4';
            if (item.dataset.index == index) item.style.transform = 'translateX(5px)';
            else item.style.transform = 'translateX(0)';
        });
    },

    resetHighlight() {
        document.querySelectorAll('.chart-slice').forEach(s => {
            s.style.transform = 'scale(1)';
            s.style.opacity = '1';
            s.style.filter = 'none';
        });
        document.querySelectorAll('.sector-item').forEach(item => {
            item.style.opacity = '1';
            item.style.transform = 'translateX(0)';
        });
    },

    showTooltip(e, sector, total) {
        let tooltip = document.getElementById('chart-tooltip');
        if (!tooltip) {
            tooltip = document.createElement('div');
            tooltip.id = 'chart-tooltip';
            tooltip.className = 'chart-tooltip';
            document.body.appendChild(tooltip);
        }
        
        const amount = (total * sector.percentage / 100);
        tooltip.innerHTML = `
            <strong>${sector.name}</strong><br/>
            <span>Allocation: ৳${Math.round(amount).toLocaleString()} Cr</span><br/>
            <span style="font-size: 0.75rem; color: #94a3b8">${sector.percentage}% of Total</span>
        `;
        
        tooltip.style.display = 'block';
        this.moveTooltip(e);
    },

    moveTooltip(e) {
        const tooltip = document.getElementById('chart-tooltip');
        if (tooltip) {
            tooltip.style.left = (e.pageX + 10) + 'px';
            tooltip.style.top = (e.pageY + 10) + 'px';
        }
    },

    hideTooltip() {
        const tooltip = document.getElementById('chart-tooltip');
        if (tooltip) tooltip.style.display = 'none';
    },

    getCoordinatesForPercent(percent) {
        const x = Math.cos(2 * Math.PI * percent);
        const y = Math.sin(2 * Math.PI * percent);
        return [x, y];
    },

    renderQuickStats() {
        const data = window.FDR_DATA.budget.historic;
        const current = data[data.length - 1]; // 2025-26
        const previous = data[data.length - 2]; // 2024-25
        
        const change = ((current.total - previous.total) / previous.total) * 100;
        
        const statsRow = document.getElementById('budget-stats');
        if (statsRow) {
            statsRow.innerHTML = `
                <div class="stat-card">
                    <div class="stat-label">Latest Budget Size</div>
                    <div class="stat-value">৳${current.total.toLocaleString()} Cr</div>
                    <div class="stat-delta ${change >= 0 ? 'pos' : 'neg'}">
                        <i data-lucide="${change >= 0 ? 'trending-up' : 'trending-down'}"></i>
                        ${Math.abs(change).toFixed(2)}% vs Prev. Year
                    </div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">5-Year Growth</div>
                    <div class="stat-value">${((data[data.length-1].total / data[0].total - 1) * 100).toFixed(1)}%</div>
                    <div class="stat-delta pos">Significant Expansion</div>
                </div>
            `;
            if (window.lucide) window.lucide.createIcons();
        }
    }
};

document.addEventListener('DOMContentLoaded', () => BudgetEngine.init());
