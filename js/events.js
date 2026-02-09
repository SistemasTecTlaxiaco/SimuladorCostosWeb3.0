/**
 * ============================================
 * EVENTS.JS - Sistema de Eventos Aleatorios
 * Simulador de Costos Web 3.0
 * ============================================
 */

const Events = {
    /**
     * Generate random events for a sprint
     * @param {Object} projectState - Current project state
     * @returns {Array} Array of events that occurred
     */
    generateSprintEvents(projectState) {
        const events = [];
        const { current, total } = projectState.sprints;

        // Event probability modifiers based on project progress
        const progressModifier = current / total;

        // Check for positive events (20% base chance)
        const positiveChance = 0.20;
        if (Math.random() < positiveChance) {
            const positiveEvent = this.selectRandomEvent(SIMULATION_EVENTS.positive);
            if (positiveEvent) {
                events.push({ ...positiveEvent, category: 'positive' });
            }
        }

        // Check for negative events (30% base chance, increases with progress)
        const negativeChance = 0.30 + (progressModifier * 0.10);
        if (Math.random() < negativeChance) {
            const negativeEvent = this.selectRandomEvent(SIMULATION_EVENTS.negative);
            if (negativeEvent) {
                events.push({ ...negativeEvent, category: 'negative' });
            }
        }

        // Check for educational events (10% chance)
        const educationalChance = 0.10;
        if (Math.random() < educationalChance) {
            const eduEvent = this.selectRandomEvent(SIMULATION_EVENTS.educational);
            if (eduEvent) {
                events.push({ ...eduEvent, category: 'educational' });
            }
        }

        // Ensure at least one event per sprint for engagement
        if (events.length === 0 && Math.random() < 0.5) {
            const randomCategory = Math.random() < 0.6 ? 'educational' : 'positive';
            const event = this.selectRandomEvent(SIMULATION_EVENTS[randomCategory]);
            if (event) {
                events.push({ ...event, category: randomCategory });
            }
        }

        return events;
    },

    /**
     * Select a random event based on probability
     */
    selectRandomEvent(eventsArray) {
        // Filter by probability
        const possibleEvents = eventsArray.filter(e => Math.random() < e.probability);

        if (possibleEvents.length === 0) {
            // If no events pass probability, pick any random one
            return { ...eventsArray[Math.floor(Math.random() * eventsArray.length)] };
        }

        return { ...possibleEvents[Math.floor(Math.random() * possibleEvents.length)] };
    },

    /**
     * Calculate the cost impact of an event
     * @param {Object} event - The event object
     * @param {Object} projectState - Current project state
     * @returns {number} Cost impact (positive = cost increase, negative = savings)
     */
    calculateEventImpact(event, projectState) {
        const { impact } = event;
        const avgRate = Calculator.calculateAverageRate(projectState);

        switch (impact.type) {
            case 'cost':
                return impact.value;
            case 'hours':
                return impact.value * avgRate;
            case 'days':
                return impact.value * projectState.sprints.hoursPerDay * avgRate;
            case 'percentage':
                if (impact.category === 'gas') {
                    return projectState.breakdown.gas * impact.value;
                }
                return projectState.budget.total * impact.value;
            case 'info':
                return 0;
            default:
                return 0;
        }
    },

    /**
     * Get event display data
     */
    getEventDisplayData(event) {
        let impactText = '';
        let impactClass = '';
        const { impact } = event;

        if (impact.type === 'info') {
            impactText = '💡 Información';
            impactClass = 'info';
        } else if (impact.type === 'cost') {
            impactText = impact.value >= 0 ? `+${formatCurrency(impact.value)}` : formatCurrency(impact.value);
            impactClass = impact.value >= 0 ? 'negative' : 'positive';
        } else if (impact.type === 'hours') {
            const sign = impact.value >= 0 ? '+' : '';
            impactText = `${sign}${impact.value} horas`;
            impactClass = impact.value >= 0 ? 'negative' : 'positive';
        } else if (impact.type === 'days') {
            impactText = `+${impact.value} días`;
            impactClass = 'negative';
        } else if (impact.type === 'percentage') {
            const percentage = (impact.value * 100).toFixed(0);
            const sign = impact.value >= 0 ? '+' : '';
            impactText = `${sign}${percentage}% ${impact.category || 'costos'}`;
            impactClass = impact.value >= 0 ? 'negative' : 'positive';
        }

        return {
            ...event,
            impactText,
            impactClass,
            categoryIcon: this.getCategoryIcon(event.category),
            categoryColor: this.getCategoryColor(event.category)
        };
    },

    /**
     * Get category icon
     */
    getCategoryIcon(category) {
        switch (category) {
            case 'positive': return '✅';
            case 'negative': return '⚠️';
            case 'educational': return '📚';
            default: return '📋';
        }
    },

    /**
     * Get category color
     */
    getCategoryColor(category) {
        switch (category) {
            case 'positive': return '#10b981';
            case 'negative': return '#ef4444';
            case 'educational': return '#6366f1';
            default: return '#94a3b8';
        }
    },

    /**
     * Render event modal
     */
    renderEventModal(events, onClose) {
        if (!events || events.length === 0) return '';

        const eventsHTML = events.map(event => {
            const displayData = this.getEventDisplayData(event);
            return `
                <div class="event-item ${displayData.category}">
                    <div class="event-header">
                        <span class="event-category-icon">${displayData.categoryIcon}</span>
                        <h4 class="event-title">${displayData.title}</h4>
                    </div>
                    <p class="event-description">${displayData.description}</p>
                    <div class="event-impact ${displayData.impactClass}">
                        ${displayData.impactText}
                    </div>
                </div>
            `;
        }).join('');

        return `
            <div class="modal-header">
                <h3 class="modal-title">📊 Eventos del Sprint</h3>
                <button class="modal-close" onclick="${onClose}">&times;</button>
            </div>
            <div class="modal-body">
                <div class="events-container">
                    ${eventsHTML}
                </div>
            </div>
            <div class="modal-footer">
                <button class="btn btn-primary" onclick="${onClose}">
                    Continuar
                </button>
            </div>
        `;
    },

    /**
     * Show event notification toast
     */
    showEventToast(event) {
        const displayData = this.getEventDisplayData(event);
        App.showToast(
            `${displayData.title}: ${displayData.impactText}`,
            displayData.category === 'negative' ? 'warning' :
                displayData.category === 'positive' ? 'success' : 'info',
            5000
        );
    },

    /**
     * Generate project completion events summary
     */
    generateCompletionSummary(projectState) {
        const { sprints, achievements, budget } = projectState;
        const allEvents = sprints.events || [];

        const positiveCount = allEvents.filter(e => e.category === 'positive').length;
        const negativeCount = allEvents.filter(e => e.category === 'negative').length;
        const eduCount = allEvents.filter(e => e.category === 'educational').length;

        let totalSavings = 0;
        let totalCosts = 0;

        allEvents.forEach(event => {
            const impact = this.calculateEventImpact(event, projectState);
            if (impact < 0) {
                totalSavings += Math.abs(impact);
            } else {
                totalCosts += impact;
            }
        });

        return {
            totalEvents: allEvents.length,
            positiveEvents: positiveCount,
            negativeEvents: negativeCount,
            educationalEvents: eduCount,
            totalSavings: Math.round(totalSavings),
            totalUnexpectedCosts: Math.round(totalCosts),
            netImpact: Math.round(totalCosts - totalSavings),
            achievementsUnlocked: achievements.unlocked.length,
            totalPoints: achievements.points,
            budgetStatus: budget.remaining >= 0 ? 'under' : 'over',
            budgetDifference: Math.abs(budget.remaining)
        };
    }
};
