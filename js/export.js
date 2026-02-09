/**
 * ============================================
 * EXPORT.JS - Generación de Reportes
 * Simulador de Costos Web 3.0
 * ============================================
 */

const Export = {
    /**
     * Show export modal with options
     */
    showExportModal() {
        const modal = document.getElementById('modal-container');
        const content = document.getElementById('modal-content');

        content.innerHTML = `
            <div class="modal-header">
                <h3 class="modal-title">📥 Exportar Reporte</h3>
                <button class="modal-close" id="modal-close-btn">&times;</button>
            </div>
            <div class="modal-body">
                <p class="export-description">Selecciona el formato de exportación:</p>
                <div class="export-options">
                    <button class="export-option" data-format="pdf">
                        <span class="export-icon">📄</span>
                        <span class="export-name">PDF</span>
                        <span class="export-desc">Reporte completo con gráficos</span>
                    </button>
                    <button class="export-option" data-format="csv">
                        <span class="export-icon">📊</span>
                        <span class="export-name">CSV</span>
                        <span class="export-desc">Tabla de datos para Excel</span>
                    </button>
                    <button class="export-option" data-format="json">
                        <span class="export-icon">💾</span>
                        <span class="export-name">JSON</span>
                        <span class="export-desc">Datos completos del proyecto</span>
                    </button>
                </div>
            </div>
        `;

        modal.classList.remove('hidden');

        // Bind close button
        document.getElementById('modal-close-btn').addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        // Bind overlay click
        modal.querySelector('.modal-overlay').addEventListener('click', () => {
            modal.classList.add('hidden');
        });

        // Bind export options
        content.querySelectorAll('.export-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const format = e.currentTarget.dataset.format;
                this.exportReport(format);
                modal.classList.add('hidden');
            });
        });
    },

    /**
     * Export report in specified format
     */
    exportReport(format) {
        const projectData = JSON.parse(localStorage.getItem('currentProject'));
        if (!projectData) {
            App.showToast('No hay datos del proyecto para exportar', 'error');
            return;
        }

        switch (format) {
            case 'pdf':
                this.exportPDF(projectData);
                break;
            case 'csv':
                this.exportCSV(projectData);
                break;
            case 'json':
                this.exportJSON(projectData);
                break;
        }
    },

    /**
     * Export as PDF (HTML-based print)
     */
    exportPDF(projectData) {
        const state = projectData.state;
        const config = projectData.config;
        const projectType = PROJECT_TYPES[state.type];
        const scope = PROJECT_SCOPES[state.scope];

        // Create print-friendly HTML
        const printWindow = window.open('', '_blank');

        const html = `
            <!DOCTYPE html>
            <html lang="es">
            <head>
                <meta charset="UTF-8">
                <title>Reporte de Costos - ${state.name}</title>
                <style>
                    * {
                        margin: 0;
                        padding: 0;
                        box-sizing: border-box;
                    }
                    body {
                        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
                        padding: 40px;
                        max-width: 800px;
                        margin: 0 auto;
                        color: #333;
                        line-height: 1.6;
                    }
                    .header {
                        text-align: center;
                        margin-bottom: 30px;
                        padding-bottom: 20px;
                        border-bottom: 2px solid #6366f1;
                    }
                    .header h1 {
                        color: #6366f1;
                        font-size: 28px;
                        margin-bottom: 5px;
                    }
                    .header p {
                        color: #666;
                    }
                    .section {
                        margin-bottom: 30px;
                    }
                    .section h2 {
                        color: #6366f1;
                        font-size: 18px;
                        border-bottom: 1px solid #e5e7eb;
                        padding-bottom: 10px;
                        margin-bottom: 15px;
                    }
                    .summary-grid {
                        display: grid;
                        grid-template-columns: repeat(2, 1fr);
                        gap: 15px;
                    }
                    .summary-item {
                        background: #f9fafb;
                        padding: 15px;
                        border-radius: 8px;
                    }
                    .summary-item .label {
                        color: #666;
                        font-size: 12px;
                        display: block;
                    }
                    .summary-item .value {
                        font-size: 20px;
                        font-weight: bold;
                        color: #333;
                    }
                    .budget-total {
                        text-align: center;
                        background: linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%);
                        color: white;
                        padding: 25px;
                        border-radius: 12px;
                        margin-bottom: 20px;
                    }
                    .budget-total h3 {
                        font-size: 14px;
                        margin-bottom: 5px;
                        opacity: 0.9;
                    }
                    .budget-total .amount {
                        font-size: 36px;
                        font-weight: bold;
                    }
                    table {
                        width: 100%;
                        border-collapse: collapse;
                        margin-top: 10px;
                    }
                    th, td {
                        padding: 12px;
                        text-align: left;
                        border-bottom: 1px solid #e5e7eb;
                    }
                    th {
                        background: #f9fafb;
                        font-weight: 600;
                        color: #666;
                    }
                    .amount-cell {
                        text-align: right;
                        font-family: monospace;
                    }
                    .footer {
                        margin-top: 40px;
                        text-align: center;
                        color: #999;
                        font-size: 12px;
                        border-top: 1px solid #e5e7eb;
                        padding-top: 20px;
                    }
                    .metrics-grid {
                        display: grid;
                        grid-template-columns: repeat(4, 1fr);
                        gap: 10px;
                        margin-bottom: 20px;
                    }
                    .metric {
                        text-align: center;
                        padding: 15px;
                        background: #f9fafb;
                        border-radius: 8px;
                    }
                    .metric .icon {
                        font-size: 24px;
                        margin-bottom: 5px;
                    }
                    .metric .value {
                        font-size: 18px;
                        font-weight: bold;
                    }
                    .metric .label {
                        font-size: 11px;
                        color: #666;
                    }
                    @media print {
                        body {
                            padding: 20px;
                        }
                        .no-print {
                            display: none;
                        }
                    }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>📊 Reporte de Estimación de Costos</h1>
                    <p>${state.name} | ${projectType?.name || state.type}</p>
                </div>

                <div class="section">
                    <div class="budget-total">
                        <h3>PRESUPUESTO TOTAL</h3>
                        <div class="amount">${formatCurrency(state.budget.total)}</div>
                    </div>

                    <div class="summary-grid">
                        <div class="summary-item">
                            <span class="label">Tipo de Proyecto</span>
                            <span class="value">${projectType?.icon || ''} ${projectType?.name || state.type}</span>
                        </div>
                        <div class="summary-item">
                            <span class="label">Alcance</span>
                            <span class="value">${scope?.icon || ''} ${scope?.name || state.scope}</span>
                        </div>
                        <div class="summary-item">
                            <span class="label">Duración</span>
                            <span class="value">${state.sprints.total} sprints (${state.timeline?.totalWeeks || 0} semanas)</span>
                        </div>
                        <div class="summary-item">
                            <span class="label">Equipo</span>
                            <span class="value">${state.team.length} roles</span>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <h2>📈 Métricas del Proyecto</h2>
                    <div class="metrics-grid">
                        <div class="metric">
                            <div class="icon">💰</div>
                            <div class="value">${formatCurrency(state.budget.spent)}</div>
                            <div class="label">Gastado</div>
                        </div>
                        <div class="metric">
                            <div class="icon">🔥</div>
                            <div class="value">${formatCurrency(state.metrics.burnRate)}</div>
                            <div class="label">Burn Rate/Sprint</div>
                        </div>
                        <div class="metric">
                            <div class="icon">📊</div>
                            <div class="value">${state.metrics.velocity || 0}</div>
                            <div class="label">Velocity</div>
                        </div>
                        <div class="metric">
                            <div class="icon">🏆</div>
                            <div class="value">${state.achievements?.points || 0}</div>
                            <div class="label">Puntos</div>
                        </div>
                    </div>
                </div>

                <div class="section">
                    <h2>💵 Breakdown de Costos</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Categoría</th>
                                <th class="amount-cell">Monto</th>
                                <th class="amount-cell">% del Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${Calculator.getCostBreakdownItems(state).map(item => `
                                <tr>
                                    <td>${item.icon} ${item.name}</td>
                                    <td class="amount-cell">${formatCurrency(item.value)}</td>
                                    <td class="amount-cell">${((item.value / state.budget.total) * 100).toFixed(1)}%</td>
                                </tr>
                            `).join('')}
                        </tbody>
                        <tfoot>
                            <tr style="font-weight: bold; background: #f0f0f0;">
                                <td>TOTAL</td>
                                <td class="amount-cell">${formatCurrency(state.budget.total)}</td>
                                <td class="amount-cell">100%</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <div class="section">
                    <h2>👥 Equipo</h2>
                    <table>
                        <thead>
                            <tr>
                                <th>Rol</th>
                                <th class="amount-cell">Tarifa/Hora</th>
                                <th class="amount-cell">Horas/Sprint</th>
                                <th class="amount-cell">Costo Total</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${state.team.map(member => `
                                <tr>
                                    <td>${member.icon} ${member.name}</td>
                                    <td class="amount-cell">${formatCurrency(member.rate)}</td>
                                    <td class="amount-cell">${member.hoursPerSprint}h</td>
                                    <td class="amount-cell">${formatCurrency(member.totalCost)}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>

                ${state.sprints.completed.length > 0 ? `
                    <div class="section">
                        <h2>🏃 Historial de Sprints</h2>
                        <table>
                            <thead>
                                <tr>
                                    <th>Sprint</th>
                                    <th class="amount-cell">Costo</th>
                                    <th class="amount-cell">Velocity</th>
                                    <th>Eventos</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${state.sprints.completed.map(sprint => `
                                    <tr>
                                        <td>Sprint ${sprint.number}</td>
                                        <td class="amount-cell">${formatCurrency(sprint.cost)}</td>
                                        <td class="amount-cell">${sprint.velocity} pts</td>
                                        <td>${sprint.events.map(e => Events.getCategoryIcon(e.category)).join(' ')}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                ` : ''}

                ${state.achievements?.unlocked?.length > 0 ? `
                    <div class="section">
                        <h2>🏆 Logros Desbloqueados</h2>
                        <ul>
                            ${state.achievements.unlocked.map(a => `
                                <li>${a.icon} <strong>${a.name}</strong> - ${a.description} (+${a.points} pts)</li>
                            `).join('')}
                        </ul>
                    </div>
                ` : ''}

                <div class="footer">
                    <p>Generado el ${new Date().toLocaleDateString('es-ES', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        })}</p>
                    <p>Web 3.0 Cost Simulator - Herramienta Educativa</p>
                </div>

                <button class="no-print" onclick="window.print()" style="
                    position: fixed;
                    bottom: 20px;
                    right: 20px;
                    padding: 15px 30px;
                    background: #6366f1;
                    color: white;
                    border: none;
                    border-radius: 8px;
                    cursor: pointer;
                    font-size: 16px;
                ">
                    🖨️ Imprimir / Guardar PDF
                </button>
            </body>
            </html>
        `;

        printWindow.document.write(html);
        printWindow.document.close();

        App.showToast('Reporte generado. Usa Ctrl+P para guardar como PDF', 'success');
    },

    /**
     * Export as CSV
     */
    exportCSV(projectData) {
        const state = projectData.state;
        const rows = [];

        // Header
        rows.push(['Categoría', 'Subcategoría', 'Valor']);
        rows.push(['']);

        // Project info
        rows.push(['Información del Proyecto', '', '']);
        rows.push(['', 'Nombre', state.name]);
        rows.push(['', 'Tipo', PROJECT_TYPES[state.type]?.name || state.type]);
        rows.push(['', 'Alcance', PROJECT_SCOPES[state.scope]?.name || state.scope]);
        rows.push(['', 'Total Sprints', state.sprints.total]);
        rows.push(['']);

        // Budget
        rows.push(['Presupuesto', '', '']);
        rows.push(['', 'Total', state.budget.total]);
        rows.push(['', 'Gastado', state.budget.spent]);
        rows.push(['', 'Restante', state.budget.remaining]);
        rows.push(['']);

        // Breakdown
        rows.push(['Breakdown de Costos', '', '']);
        Calculator.getCostBreakdownItems(state).forEach(item => {
            rows.push(['', item.name, item.value]);
        });
        rows.push(['']);

        // Team
        rows.push(['Equipo', '', '']);
        state.team.forEach(member => {
            rows.push(['', member.name, member.totalCost]);
        });
        rows.push(['']);

        // Sprints
        if (state.sprints.completed.length > 0) {
            rows.push(['Sprints Completados', '', '']);
            rows.push(['', 'Sprint', 'Costo', 'Velocity']);
            state.sprints.completed.forEach(sprint => {
                rows.push(['', `Sprint ${sprint.number}`, sprint.cost, sprint.velocity]);
            });
        }

        // Convert to CSV string
        const csvContent = rows.map(row =>
            row.map(cell => `"${cell}"`).join(',')
        ).join('\n');

        // Download
        this.downloadFile(csvContent, `reporte-${state.name.replace(/\s+/g, '-')}.csv`, 'text/csv');
        App.showToast('CSV exportado correctamente', 'success');
    },

    /**
     * Export as JSON
     */
    exportJSON(projectData) {
        const jsonContent = JSON.stringify(projectData, null, 2);
        const state = projectData.state;

        this.downloadFile(jsonContent, `proyecto-${state.name.replace(/\s+/g, '-')}.json`, 'application/json');
        App.showToast('JSON exportado correctamente', 'success');
    },

    /**
     * Trigger file download
     */
    downloadFile(content, filename, mimeType) {
        const blob = new Blob([content], { type: mimeType });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = filename;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    },

    /**
     * Import project from JSON
     */
    importProject(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (e) => {
                try {
                    const data = JSON.parse(e.target.result);
                    if (data.config && data.state) {
                        localStorage.setItem('currentProject', JSON.stringify(data));
                        resolve(data);
                    } else {
                        reject(new Error('Formato de archivo inválido'));
                    }
                } catch (err) {
                    reject(new Error('Error al parsear el archivo JSON'));
                }
            };

            reader.onerror = () => reject(new Error('Error al leer el archivo'));
            reader.readAsText(file);
        });
    }
};
