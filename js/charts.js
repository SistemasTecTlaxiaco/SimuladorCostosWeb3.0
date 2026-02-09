/**
 * ============================================
 * CHARTS.JS - Gráficos con Canvas API
 * Simulador de Costos Web 3.0
 * ============================================
 */

const Charts = {
    // Colors for charts
    colors: {
        primary: '#6366f1',
        secondary: '#8b5cf6',
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        text: '#f8fafc',
        textSecondary: '#94a3b8',
        grid: 'rgba(148, 163, 184, 0.1)',
        gradient1: '#6366f1',
        gradient2: '#8b5cf6'
    },

    // Category colors for pie chart
    categoryColors: [
        '#6366f1', // Primary
        '#8b5cf6', // Purple
        '#ec4899', // Pink
        '#10b981', // Green
        '#f59e0b', // Amber
        '#3b82f6', // Blue
        '#ef4444', // Red
        '#14b8a6', // Teal
        '#f97316', // Orange
        '#a855f7'  // Violet
    ],

    /**
     * Initialize all charts
     */
    init() {
        this.burndownChart = null;
        this.costDistributionChart = null;
        this.sprintCostChart = null;
    },

    /**
     * Draw Burn-Down Chart
     * @param {string} canvasId - Canvas element ID
     * @param {Object} data - Chart data
     */
    drawBurndownChart(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const { ideal, actual, sprints } = data;

        // Set canvas size
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        const width = rect.width;
        const height = rect.height;
        const padding = { top: 30, right: 30, bottom: 50, left: 70 };
        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Find max value for scaling
        const maxValue = Math.max(...ideal, ...actual);
        const yScale = chartHeight / maxValue;
        const xStep = chartWidth / (sprints.length - 1);

        // Draw grid lines
        ctx.strokeStyle = this.colors.grid;
        ctx.lineWidth = 1;
        const gridLines = 5;
        for (let i = 0; i <= gridLines; i++) {
            const y = padding.top + (chartHeight / gridLines) * i;
            ctx.beginPath();
            ctx.moveTo(padding.left, y);
            ctx.lineTo(width - padding.right, y);
            ctx.stroke();

            // Y-axis labels
            const value = maxValue - (maxValue / gridLines) * i;
            ctx.fillStyle = this.colors.textSecondary;
            ctx.font = '12px Inter, sans-serif';
            ctx.textAlign = 'right';
            ctx.fillText(formatCurrency(value), padding.left - 10, y + 4);
        }

        // Draw ideal line (dashed)
        ctx.strokeStyle = this.colors.textSecondary;
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.beginPath();
        ideal.forEach((value, i) => {
            const x = padding.left + i * xStep;
            const y = padding.top + chartHeight - (value * yScale);
            if (i === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
        });
        ctx.stroke();
        ctx.setLineDash([]);

        // Draw actual line with gradient
        const gradient = ctx.createLinearGradient(padding.left, 0, width - padding.right, 0);
        gradient.addColorStop(0, this.colors.gradient1);
        gradient.addColorStop(1, this.colors.gradient2);

        ctx.strokeStyle = gradient;
        ctx.lineWidth = 3;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.beginPath();

        const actualPoints = [];
        actual.forEach((value, i) => {
            if (value !== null) {
                const x = padding.left + i * xStep;
                const y = padding.top + chartHeight - (value * yScale);
                actualPoints.push({ x, y });
                if (actualPoints.length === 1) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
        });
        ctx.stroke();

        // Draw area under actual line
        if (actualPoints.length > 0) {
            const areaGradient = ctx.createLinearGradient(0, padding.top, 0, height - padding.bottom);
            areaGradient.addColorStop(0, 'rgba(99, 102, 241, 0.3)');
            areaGradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

            ctx.fillStyle = areaGradient;
            ctx.beginPath();
            ctx.moveTo(actualPoints[0].x, height - padding.bottom);
            actualPoints.forEach(point => ctx.lineTo(point.x, point.y));
            ctx.lineTo(actualPoints[actualPoints.length - 1].x, height - padding.bottom);
            ctx.closePath();
            ctx.fill();
        }

        // Draw points on actual line
        actualPoints.forEach(point => {
            ctx.beginPath();
            ctx.arc(point.x, point.y, 6, 0, Math.PI * 2);
            ctx.fillStyle = '#1a1f3a';
            ctx.fill();
            ctx.strokeStyle = this.colors.primary;
            ctx.lineWidth = 3;
            ctx.stroke();
        });

        // X-axis labels
        ctx.fillStyle = this.colors.textSecondary;
        ctx.font = '12px Inter, sans-serif';
        ctx.textAlign = 'center';
        sprints.forEach((label, i) => {
            const x = padding.left + i * xStep;
            ctx.fillText(label, x, height - padding.bottom + 25);
        });

        // Legend
        const legendY = 15;
        ctx.font = '12px Inter, sans-serif';

        // Ideal legend
        ctx.setLineDash([5, 5]);
        ctx.strokeStyle = this.colors.textSecondary;
        ctx.beginPath();
        ctx.moveTo(width - 180, legendY);
        ctx.lineTo(width - 150, legendY);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = this.colors.textSecondary;
        ctx.textAlign = 'left';
        ctx.fillText('Ideal', width - 145, legendY + 4);

        // Actual legend
        ctx.strokeStyle = this.colors.primary;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(width - 90, legendY);
        ctx.lineTo(width - 60, legendY);
        ctx.stroke();
        ctx.fillStyle = this.colors.text;
        ctx.fillText('Real', width - 55, legendY + 4);
    },

    /**
     * Draw Cost Distribution Pie Chart
     * @param {string} canvasId - Canvas element ID
     * @param {Object} data - Chart data
     */
    drawCostDistributionChart(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const { categories } = data;

        // Set canvas size
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        const width = rect.width;
        const height = rect.height;
        const centerX = width / 3;
        const centerY = height / 2;
        const radius = Math.min(width / 3, height / 2) - 20;
        const innerRadius = radius * 0.6; // Donut chart

        // Calculate total
        const total = categories.reduce((sum, cat) => sum + cat.value, 0);
        if (total === 0) return;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Draw slices
        let startAngle = -Math.PI / 2;
        categories.forEach((category, index) => {
            const sliceAngle = (category.value / total) * Math.PI * 2;
            const endAngle = startAngle + sliceAngle;

            // Draw slice
            ctx.beginPath();
            ctx.moveTo(centerX, centerY);
            ctx.arc(centerX, centerY, radius, startAngle, endAngle);
            ctx.closePath();

            ctx.fillStyle = this.categoryColors[index % this.categoryColors.length];
            ctx.fill();

            // Store for later use
            category.startAngle = startAngle;
            category.endAngle = endAngle;
            category.color = this.categoryColors[index % this.categoryColors.length];

            startAngle = endAngle;
        });

        // Draw inner circle (donut hole)
        ctx.beginPath();
        ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#1a1f3a';
        ctx.fill();

        // Draw center text
        ctx.fillStyle = this.colors.text;
        ctx.font = 'bold 18px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('Total', centerX, centerY - 10);
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillStyle = this.colors.primary;
        ctx.fillText(formatCurrency(total), centerX, centerY + 12);

        // Draw legend
        const legendX = width / 2 + 40;
        let legendY = 30;
        const legendSpacing = 28;

        categories.forEach((category, index) => {
            const percentage = ((category.value / total) * 100).toFixed(1);

            // Color box
            ctx.fillStyle = category.color;
            ctx.beginPath();
            ctx.roundRect(legendX, legendY - 8, 16, 16, 4);
            ctx.fill();

            // Label
            ctx.fillStyle = this.colors.text;
            ctx.font = '13px Inter, sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(category.name, legendX + 24, legendY);

            // Value
            ctx.fillStyle = this.colors.textSecondary;
            ctx.font = '12px Inter, sans-serif';
            ctx.fillText(`${formatCurrency(category.value)} (${percentage}%)`, legendX + 24, legendY + 16);

            legendY += legendSpacing + 12;
        });
    },

    /**
     * Draw Sprint Cost Bar Chart
     * @param {string} canvasId - Canvas element ID
     * @param {Object} data - Chart data
     */
    drawSprintCostChart(canvasId, data) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const { sprints, costs, completedIndex } = data;

        // Set canvas size
        const dpr = window.devicePixelRatio || 1;
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * dpr;
        canvas.height = rect.height * dpr;
        ctx.scale(dpr, dpr);

        const width = rect.width;
        const height = rect.height;
        const padding = { top: 20, right: 20, bottom: 40, left: 60 };
        const chartWidth = width - padding.left - padding.right;
        const chartHeight = height - padding.top - padding.bottom;

        // Clear canvas
        ctx.clearRect(0, 0, width, height);

        // Find max value
        const maxCost = Math.max(...costs);
        if (maxCost === 0) return;

        const barWidth = (chartWidth / sprints.length) * 0.6;
        const barSpacing = (chartWidth / sprints.length) * 0.4;

        // Draw bars
        sprints.forEach((sprint, i) => {
            const x = padding.left + i * (barWidth + barSpacing) + barSpacing / 2;
            const barHeight = (costs[i] / maxCost) * chartHeight;
            const y = padding.top + chartHeight - barHeight;

            // Create gradient
            const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
            if (i <= completedIndex) {
                gradient.addColorStop(0, this.colors.primary);
                gradient.addColorStop(1, this.colors.secondary);
            } else {
                gradient.addColorStop(0, 'rgba(99, 102, 241, 0.3)');
                gradient.addColorStop(1, 'rgba(139, 92, 246, 0.3)');
            }

            // Draw bar with rounded top
            ctx.beginPath();
            ctx.roundRect(x, y, barWidth, barHeight, [8, 8, 0, 0]);
            ctx.fillStyle = gradient;
            ctx.fill();

            // Value label
            if (i <= completedIndex) {
                ctx.fillStyle = this.colors.text;
                ctx.font = 'bold 11px Inter, sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(formatCurrency(costs[i]), x + barWidth / 2, y - 8);
            }

            // X-axis label
            ctx.fillStyle = this.colors.textSecondary;
            ctx.font = '11px Inter, sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText(sprint, x + barWidth / 2, height - padding.bottom + 20);
        });

        // Draw baseline
        ctx.strokeStyle = this.colors.grid;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding.left, height - padding.bottom);
        ctx.lineTo(width - padding.right, height - padding.bottom);
        ctx.stroke();
    },

    /**
     * Draw mini progress ring
     * @param {string} canvasId - Canvas element ID
     * @param {number} percentage - Progress percentage (0-100)
     * @param {string} color - Ring color
     */
    drawProgressRing(canvasId, percentage, color = null) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;

        const ctx = canvas.getContext('2d');

        // Set canvas size
        const dpr = window.devicePixelRatio || 1;
        const size = Math.min(canvas.offsetWidth, canvas.offsetHeight) || 60;
        canvas.width = size * dpr;
        canvas.height = size * dpr;
        ctx.scale(dpr, dpr);

        const centerX = size / 2;
        const centerY = size / 2;
        const radius = size / 2 - 6;
        const lineWidth = 6;

        // Determine color based on percentage
        let ringColor = color || this.colors.primary;
        if (!color) {
            if (percentage > 100) ringColor = this.colors.error;
            else if (percentage > 80) ringColor = this.colors.warning;
            else ringColor = this.colors.success;
        }

        // Clear canvas
        ctx.clearRect(0, 0, size, size);

        // Background ring
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(148, 163, 184, 0.2)';
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Progress ring
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + (Math.min(percentage, 100) / 100) * Math.PI * 2;

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, startAngle, endAngle);
        ctx.strokeStyle = ringColor;
        ctx.lineWidth = lineWidth;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Center text
        ctx.fillStyle = this.colors.text;
        ctx.font = 'bold 14px Inter, sans-serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${Math.round(percentage)}%`, centerX, centerY);
    },

    /**
     * Animate a value change
     * @param {HTMLElement} element - Element to animate
     * @param {number} startValue - Starting value
     * @param {number} endValue - Ending value
     * @param {number} duration - Animation duration in ms
     * @param {Function} formatter - Value formatter function
     */
    animateValue(element, startValue, endValue, duration, formatter = formatCurrency) {
        const startTime = performance.now();
        const diff = endValue - startValue;

        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);

            // Ease out cubic
            const easeProgress = 1 - Math.pow(1 - progress, 3);
            const currentValue = startValue + diff * easeProgress;

            element.textContent = formatter(currentValue);

            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }

        requestAnimationFrame(update);
    },

    /**
     * Redraw all charts with current data
     */
    redrawAll(projectState) {
        if (!projectState) return;

        // Burndown chart
        const burndownData = this.prepareBurndownData(projectState);
        this.drawBurndownChart('burndown-chart', burndownData);

        // Cost distribution
        const distributionData = this.prepareCostDistributionData(projectState);
        this.drawCostDistributionChart('cost-distribution-chart', distributionData);
    },

    /**
     * Prepare burndown chart data
     */
    prepareBurndownData(projectState) {
        const totalSprints = projectState.sprints.total;
        const totalBudget = projectState.budget.total;
        const sprints = [];
        const ideal = [];
        const actual = [];

        for (let i = 0; i <= totalSprints; i++) {
            sprints.push(i === 0 ? 'Start' : `S${i}`);
            ideal.push(totalBudget - (totalBudget / totalSprints) * i);

            if (i <= projectState.sprints.current) {
                actual.push(projectState.budget.remaining + (projectState.budget.spent / projectState.sprints.current) * (projectState.sprints.current - i));
            } else {
                actual.push(null);
            }
        }

        // Adjust first actual value
        if (actual[0] !== null) {
            actual[0] = totalBudget;
        }

        return { ideal, actual, sprints };
    },

    /**
     * Prepare cost distribution data
     */
    prepareCostDistributionData(projectState) {
        const breakdown = projectState.breakdown || {};
        const categories = [];

        if (breakdown.personnel) {
            categories.push({ name: 'Personal', value: breakdown.personnel });
        }
        if (breakdown.infrastructure) {
            categories.push({ name: 'Infraestructura', value: breakdown.infrastructure });
        }
        if (breakdown.tools) {
            categories.push({ name: 'Herramientas', value: breakdown.tools });
        }
        if (breakdown.marketing) {
            categories.push({ name: 'Marketing', value: breakdown.marketing });
        }
        if (breakdown.audits) {
            categories.push({ name: 'Auditorías', value: breakdown.audits });
        }
        if (breakdown.gas) {
            categories.push({ name: 'Gas Fees', value: breakdown.gas });
        }
        if (breakdown.contingency) {
            categories.push({ name: 'Contingencia', value: breakdown.contingency });
        }

        return { categories };
    }
};

// Initialize charts
Charts.init();
