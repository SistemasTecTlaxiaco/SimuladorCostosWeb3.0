/**
 * ============================================
 * CALCULATOR.JS - Lógica de Cálculos
 * Simulador de Costos Web 3.0
 * ============================================
 */

const Calculator = {
    /**
     * Calculate all project costs based on configuration
     * @param {Object} config - Wizard configuration
     * @returns {Object} Project state with all calculated values
     */
    calculateProjectCosts(config) {
        const projectType = PROJECT_TYPES[config.projectType];
        const scope = PROJECT_SCOPES[config.scope];

        // Personnel costs
        const personnelCost = this.calculatePersonnelCost(config);

        // Infrastructure costs
        const infraCost = this.calculateInfrastructureCost(config);

        // Tools costs
        const toolsCost = this.calculateToolsCost(config);

        // Marketing costs
        const marketingCost = this.calculateMarketingCost(config);

        // Gas fees
        const gasCost = this.calculateGasCost(config);

        // Audit costs
        const auditCost = this.calculateAuditCost(config);

        // Subtotal before contingency
        const subtotal = personnelCost + infraCost + toolsCost + marketingCost + gasCost + auditCost;

        // Apply project type multiplier
        const typeMultiplier = projectType?.multiplier || 1.0;
        const scopeMultiplier = scope?.multiplier || 1.0;
        const adjustedSubtotal = subtotal * typeMultiplier * scopeMultiplier;

        // Contingency
        const contingency = adjustedSubtotal * config.extras.contingency;

        // Total
        const total = adjustedSubtotal + contingency;

        // Calculate project timeline
        const timeline = this.calculateTimeline(config);

        // Calculate burn rate
        const burnRate = total / config.sprints.total;

        // Return project state
        return {
            name: config.projectName,
            type: config.projectType,
            scope: config.scope,
            budget: {
                total: Math.round(total),
                spent: 0,
                remaining: Math.round(total),
                percentage: 0
            },
            breakdown: {
                personnel: Math.round(personnelCost * typeMultiplier * scopeMultiplier),
                infrastructure: Math.round(infraCost),
                tools: Math.round(toolsCost),
                marketing: Math.round(marketingCost),
                gas: Math.round(gasCost),
                audits: Math.round(auditCost),
                contingency: Math.round(contingency)
            },
            sprints: {
                current: 0,
                total: config.sprints.total,
                duration: config.sprints.duration,
                workDays: config.sprints.workDays,
                hoursPerDay: config.sprints.hoursPerDay,
                completed: [],
                events: [],
                plannedActivities: this.generateAllPlannedActivities(config)
            },
            team: this.buildTeamDetails(config),
            metrics: {
                burnRate: Math.round(burnRate),
                daysRemaining: timeline.totalDays,
                velocity: 0,
                velocityHistory: [],
                riskLevel: 'low',
                efficiency: 100
            },
            timeline: timeline,
            achievements: {
                unlocked: [],
                points: 0
            },
            config: config // Store original config
        };
    },

    /**
     * Calculate personnel costs
     */
    calculatePersonnelCost(config) {
        const { sprints, team } = config;
        const hoursPerSprint = sprints.duration * 7 * sprints.workDays / 7 * sprints.hoursPerDay;
        let totalCost = 0;

        Object.entries(team).forEach(([roleId, roleConfig]) => {
            const dedication = DEDICATION_TYPES[roleConfig.dedication];
            const hoursForRole = hoursPerSprint * dedication.multiplier;
            const costPerSprint = roleConfig.rate * hoursForRole;
            totalCost += costPerSprint * sprints.total;
        });

        return totalCost;
    },

    /**
     * Calculate infrastructure costs
     */
    calculateInfrastructureCost(config) {
        const { infrastructure, sprints } = config;
        const months = (sprints.total * sprints.duration) / 4;
        let monthlyCost = 0;

        // Nodes
        if (infrastructure.nodes) {
            const node = INFRASTRUCTURE.nodes.options[infrastructure.nodes];
            monthlyCost += node?.price || 0;
            if (node?.setupCost) {
                monthlyCost += node.setupCost / months; // Amortize setup cost
            }
        }

        // Storage
        if (infrastructure.storage) {
            const storage = INFRASTRUCTURE.storage.options[infrastructure.storage];
            monthlyCost += storage?.price || 0;
        }

        return monthlyCost * months;
    },

    /**
     * Calculate tools costs
     */
    calculateToolsCost(config) {
        const { extras, team, sprints } = config;
        const teamSize = Object.keys(team).length;
        const months = (sprints.total * sprints.duration) / 4;
        let totalCost = 0;

        Object.entries(extras.tools).forEach(([key, enabled]) => {
            if (enabled) {
                const tool = ADDITIONAL_COSTS.tools.items[key];
                if (tool) {
                    if (tool.pricePerUser) {
                        totalCost += tool.pricePerUser * teamSize * months;
                    } else {
                        totalCost += tool.price * months;
                    }
                }
            }
        });

        return totalCost;
    },

    /**
     * Calculate marketing costs
     */
    calculateMarketingCost(config) {
        const { extras, sprints } = config;
        const months = (sprints.total * sprints.duration) / 4;
        let totalCost = 0;

        Object.entries(extras.marketing).forEach(([key, marketingConfig]) => {
            const item = ADDITIONAL_COSTS.marketing.items[key];
            if (item && marketingConfig) {
                const amount = marketingConfig.amount || item.min;
                if (item.perMonth) {
                    totalCost += amount * months;
                } else {
                    totalCost += amount; // One-time cost
                }
            }
        });

        return totalCost;
    },

    /**
     * Calculate gas fees
     */
    calculateGasCost(config) {
        const { infrastructure } = config;
        const blockchain = INFRASTRUCTURE.gas.options[infrastructure.blockchain];

        if (!blockchain) return 0;

        const avgGas = (blockchain.min + blockchain.max) / 2;
        return avgGas * infrastructure.contracts;
    },

    /**
     * Calculate audit costs
     */
    calculateAuditCost(config) {
        const { infrastructure } = config;
        const audit = INFRASTRUCTURE.audits.options[infrastructure.audit];

        if (!audit) return 0;
        if (audit.price === 0) return 0;

        return audit.min ? (audit.min + audit.max) / 2 : audit.price;
    },

    /**
     * Calculate project timeline
     */
    calculateTimeline(config) {
        const { sprints } = config;
        const totalWeeks = sprints.total * sprints.duration;
        const totalDays = totalWeeks * sprints.workDays;
        const totalHours = totalDays * sprints.hoursPerDay;

        return {
            totalWeeks,
            totalDays,
            totalHours,
            totalMonths: totalWeeks / 4,
            startDate: new Date(),
            estimatedEndDate: new Date(Date.now() + totalWeeks * 7 * 24 * 60 * 60 * 1000)
        };
    },

    /**
     * Build team details object
     */
    buildTeamDetails(config) {
        const details = [];
        const hoursPerSprint = config.sprints.duration * 7 * config.sprints.workDays / 7 * config.sprints.hoursPerDay;

        Object.entries(config.team).forEach(([roleId, roleConfig]) => {
            const role = TEAM_ROLES[roleId];
            const dedication = DEDICATION_TYPES[roleConfig.dedication];
            const hoursForRole = hoursPerSprint * dedication.multiplier;
            const costPerSprint = roleConfig.rate * hoursForRole;

            details.push({
                id: roleId,
                name: role.name,
                icon: role.icon,
                rate: roleConfig.rate,
                dedication: roleConfig.dedication,
                dedicationName: dedication.name,
                hoursPerSprint: Math.round(hoursForRole),
                costPerSprint: Math.round(costPerSprint),
                totalCost: Math.round(costPerSprint * config.sprints.total)
            });
        });

        return details;
    },

    /**
     * Simulate a sprint completion
     * @param {Object} projectState - Current project state
     * @returns {Object} Updated project state with sprint results
     */
    simulateSprint(projectState) {
        const { sprints, budget, metrics } = projectState;

        if (sprints.current >= sprints.total) {
            return { ...projectState, completed: true };
        }

        // Increment sprint
        sprints.current++;

        // Calculate base sprint cost
        const baseCost = metrics.burnRate;

        // Generate random events
        const events = Events.generateSprintEvents(projectState);

        // Get planned activities if available, otherwise generate new ones
        let activities;
        if (sprints.plannedActivities && sprints.plannedActivities[sprints.current]) {
            activities = sprints.plannedActivities[sprints.current];
        } else {
            activities = this.generateSprintActivities(projectState);
        }

        // Calculate additional costs from events
        let additionalCost = 0;
        let additionalHours = 0;

        events.forEach(event => {
            if (event.impact.type === 'cost') {
                additionalCost += event.impact.value;
            } else if (event.impact.type === 'hours') {
                // Convert hours to cost based on average rate
                const avgRate = this.calculateAverageRate(projectState);
                additionalCost += event.impact.value * avgRate;
                additionalHours += event.impact.value;
            } else if (event.impact.type === 'percentage' && event.impact.category === 'gas') {
                additionalCost += projectState.breakdown.gas * event.impact.value;
            } else if (event.impact.type === 'days') {
                const hoursPerDay = sprints.hoursPerDay;
                const avgRate = this.calculateAverageRate(projectState);
                additionalCost += event.impact.value * hoursPerDay * avgRate;
            }
        });

        // Calculate final sprint cost
        const sprintCost = Math.max(0, baseCost + additionalCost);

        // Update budget
        budget.spent += sprintCost;
        budget.remaining = budget.total - budget.spent;
        budget.percentage = Math.round((budget.spent / budget.total) * 100);

        // Calculate velocity (simulated)
        const baseVelocity = 30 + Math.random() * 20;
        const velocityModifier = events.some(e => e.category === 'negative') ? 0.8 : 1.1;
        const velocity = Math.round(baseVelocity * velocityModifier);

        // Update metrics
        metrics.velocityHistory.push(velocity);
        metrics.velocity = velocity;
        metrics.daysRemaining = Math.max(0, metrics.daysRemaining - (sprints.duration * sprints.workDays));

        // Update risk level
        metrics.riskLevel = this.calculateRiskLevel(projectState);
        metrics.efficiency = this.calculateEfficiency(projectState);

        // Store sprint data
        sprints.completed.push({
            number: sprints.current,
            cost: Math.round(sprintCost),
            velocity: velocity,
            events: events,
            activities: activities,
            completedAt: new Date().toISOString()
        });

        // Store all events
        sprints.events.push(...events);

        // Check for achievements
        const newAchievements = this.checkAchievements(projectState);
        projectState.achievements.unlocked.push(...newAchievements);
        projectState.achievements.points += newAchievements.reduce((sum, a) => sum + a.points, 0);

        // Check if project is complete
        if (sprints.current >= sprints.total) {
            projectState.completed = true;
            projectState.completedAt = new Date().toISOString();

            // Final achievements
            const finalAchievements = this.checkFinalAchievements(projectState);
            projectState.achievements.unlocked.push(...finalAchievements);
            projectState.achievements.points += finalAchievements.reduce((sum, a) => sum + a.points, 0);
        }

        return projectState;
    },

    /**
     * Calculate average hourly rate across team
     */
    calculateAverageRate(projectState) {
        const team = projectState.team;
        if (!team || team.length === 0) return 75; // Default rate

        const totalRate = team.reduce((sum, member) => sum + member.rate, 0);
        return totalRate / team.length;
    },

    /**
     * Calculate risk level based on project state
     */
    calculateRiskLevel(projectState) {
        const { budget, sprints, metrics } = projectState;
        const percentComplete = (sprints.current / sprints.total) * 100;
        const percentBudgetUsed = budget.percentage;

        // If we've used more budget than progress, risk increases
        const budgetRatio = percentBudgetUsed / Math.max(percentComplete, 1);

        if (budgetRatio > 1.3) return 'high';
        if (budgetRatio > 1.1) return 'medium';
        return 'low';
    },

    /**
     * Calculate efficiency percentage
     */
    calculateEfficiency(projectState) {
        const { budget, sprints } = projectState;
        const expectedSpent = (budget.total / sprints.total) * sprints.current;
        const efficiency = (expectedSpent / Math.max(budget.spent, 1)) * 100;
        return Math.min(150, Math.max(50, Math.round(efficiency)));
    },

    /**
     * Check for achievements after each sprint
     */
    checkAchievements(projectState) {
        const unlocked = [];
        const { sprints, metrics, achievements } = projectState;
        const alreadyUnlocked = achievements.unlocked.map(a => a.id);

        // First simulation
        if (sprints.current === 1 && !alreadyUnlocked.includes('first_simulation')) {
            // Don't unlock yet - wait for completion
        }

        // Sprint champion (clean sprint)
        const lastSprint = sprints.completed[sprints.completed.length - 1];
        if (lastSprint && !lastSprint.events.some(e => e.category === 'negative')) {
            if (!alreadyUnlocked.includes('sprint_champion')) {
                unlocked.push({ ...ACHIEVEMENTS.sprint_champion, unlockedAt: new Date().toISOString() });
            }
        }

        // Velocity hero (3 consecutive high velocity)
        if (metrics.velocityHistory.length >= 3) {
            const lastThree = metrics.velocityHistory.slice(-3);
            if (lastThree.every(v => v >= 35) && !alreadyUnlocked.includes('velocity_hero')) {
                unlocked.push({ ...ACHIEVEMENTS.velocity_hero, unlockedAt: new Date().toISOString() });
            }
        }

        // Data driven (check metrics every sprint - simulated)
        if (sprints.current >= 3 && !alreadyUnlocked.includes('data_driven')) {
            unlocked.push({ ...ACHIEVEMENTS.data_driven, unlockedAt: new Date().toISOString() });
        }

        // Survivor (overcome 3 negative events)
        const negativeEvents = sprints.events.filter(e => e.category === 'negative').length;
        if (negativeEvents >= 3 && !alreadyUnlocked.includes('survivor')) {
            unlocked.push({ ...ACHIEVEMENTS.survivor, unlockedAt: new Date().toISOString() });
        }

        return unlocked;
    },

    /**
     * Check final achievements when project completes
     */
    checkFinalAchievements(projectState) {
        const unlocked = [];
        const { budget, type, config, achievements } = projectState;
        const alreadyUnlocked = achievements.unlocked.map(a => a.id);

        // First simulation complete
        if (!alreadyUnlocked.includes('first_simulation')) {
            unlocked.push({ ...ACHIEVEMENTS.first_simulation, unlockedAt: new Date().toISOString() });
        }

        // Budget master
        if (budget.remaining >= 0 && !alreadyUnlocked.includes('budget_master')) {
            unlocked.push({ ...ACHIEVEMENTS.budget_master, unlockedAt: new Date().toISOString() });
        }

        // Web3 expert (DeFi or DAO project)
        if ((type === 'defi' || type === 'dao') && !alreadyUnlocked.includes('web3_expert')) {
            unlocked.push({ ...ACHIEVEMENTS.web3_expert, unlockedAt: new Date().toISOString() });
        }

        // Security first (audit included)
        if (config.infrastructure.audit && config.infrastructure.audit !== 'auto_tools') {
            if (!alreadyUnlocked.includes('security_first')) {
                unlocked.push({ ...ACHIEVEMENTS.security_first, unlockedAt: new Date().toISOString() });
            }
        }

        // Team builder (all roles selected)
        if (Object.keys(config.team).length >= 8 && !alreadyUnlocked.includes('team_builder')) {
            unlocked.push({ ...ACHIEVEMENTS.team_builder, unlockedAt: new Date().toISOString() });
        }

        // Precise estimator (within 5% of budget)
        const accuracy = Math.abs(budget.spent - budget.total) / budget.total * 100;
        if (accuracy <= 5 && !alreadyUnlocked.includes('precise_estimator')) {
            unlocked.push({ ...ACHIEVEMENTS.precise_estimator, unlockedAt: new Date().toISOString() });
        }

        return unlocked;
    },

    /**
     * Generate planned activities for all sprints
     */
    generateAllPlannedActivities(config) {
        const planned = {};
        for (let i = 1; i <= config.sprints.total; i++) {
            // Mock state for generator
            const mockState = {
                config: config,
                sprints: { current: i, total: config.sprints.total },
                team: config.team
            };
            planned[i] = this.generateSprintActivities(mockState, i, config.sprints.total);
        }
        return planned;
    },

    /**
     * Generate activities for the current sprint
     */
    generateSprintActivities(projectState, sprintCurrent = null, sprintTotal = null) {
        const { sprints, team } = projectState;

        const current = sprintCurrent || sprints.current;
        const total = sprintTotal || sprints.total;

        const progress = current / total;
        const teamDetails = this.buildTeamDetails(projectState.config || projectState); // Handle both full state or config

        let categories = [];

        // Determine phase
        if (progress <= 0.2) {
            categories = ['setup', 'smart_contracts'];
        } else if (progress <= 0.8) {
            categories = ['smart_contracts', 'frontend', 'backend'];
        } else {
            categories = ['qa', 'deployment', 'frontend'];
        }

        const activities = [];
        const numActivities = getRandomInRange(4, 7); // Pick 4-7 activities

        for (let i = 0; i < numActivities; i++) {
            const category = pickRandom(categories);
            const template = pickRandom(SPRINT_ACTIVITIES_DB[category]);

            // Find role rate
            const roleDetail = teamDetails.find(m => m.id === template.role);
            const rate = roleDetail ? roleDetail.rate : 75; // Default if not found
            const roleName = roleDetail ? roleDetail.name : TEAM_ROLES[template.role]?.name || template.role;

            // Variate hours slightly
            const hours = Math.round(template.hours * (0.8 + Math.random() * 0.4));
            const cost = hours * rate;

            activities.push({
                task: template.task,
                role: roleName,
                roleId: template.role,
                hours: hours,
                rate: rate,
                cost: cost,
                category: category
            });
        }

        return activities;
    },

    /**
     * Get cost breakdown for display
     */
    getCostBreakdownItems(projectState) {
        const { breakdown } = projectState;
        return [
            { name: 'Personal', value: breakdown.personnel, icon: '👥', color: '#6366f1' },
            { name: 'Infraestructura', value: breakdown.infrastructure, icon: '🔗', color: '#8b5cf6' },
            { name: 'Herramientas', value: breakdown.tools, icon: '🛠️', color: '#ec4899' },
            { name: 'Marketing', value: breakdown.marketing, icon: '📢', color: '#10b981' },
            { name: 'Gas Fees', value: breakdown.gas, icon: '⛽', color: '#f59e0b' },
            { name: 'Auditorías', value: breakdown.audits, icon: '🔐', color: '#3b82f6' },
            { name: 'Contingencia', value: breakdown.contingency, icon: '🛡️', color: '#ef4444' }
        ].filter(item => item.value > 0);
    }
};
