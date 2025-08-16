// ===== MOCK DE 5 ANUNCIOS =====
const MOCK_ADS = [
    { 
        adName: 'Premium – Producto A', 
        spend: 4800, 
        agendas: 342, 
        shows: 298, 
        sales: 22, 
        revenue: 15600, 
        pending: 18, 
        nextAt: new Date(Date.now()+36e5).toISOString() 
    },
    { 
        adName: 'Estándar – Producto B', 
        spend: 3200, 
        agendas: 215, 
        shows: 178, 
        sales: 11, 
        revenue: 8900, 
        pending: 12, 
        nextAt: new Date(Date.now()+3*36e5).toISOString() 
    },
    { 
        adName: 'Promocional – Producto C', 
        spend: 2100, 
        agendas: 189, 
        shows: 145, 
        sales: 7, 
        revenue: 7200, 
        pending: 9, 
        nextAt: new Date(Date.now()+5*36e5).toISOString() 
    },
    { 
        adName: 'Básico – Producto D', 
        spend: 1600, 
        agendas: 156, 
        shows: 112, 
        sales: 3, 
        revenue: 4800, 
        pending: 6, 
        nextAt: new Date(Date.now()+9*36e5).toISOString() 
    },
    { 
        adName: 'Remarketing – Mix', 
        spend: 950, 
        agendas: 98, 
        shows: 74, 
        sales: 5, 
        revenue: 5100, 
        pending: 4, 
        nextAt: new Date(Date.now()+12*36e5).toISOString() 
    }
];

// Types and helpers
const fmtMoney = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

const fmtMoney2 = (n) =>
  n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 2 });

const fmtX = (n) => (Number.isFinite(n) ? `${n.toFixed(1)}x` : '—');

const safeDiv = (num, den) => (den > 0 ? num / den : NaN);

// Compute ad views with calculated metrics
const computeAdViews = (rows) =>
  rows.map(a => ({
    ...a,
    cpaAgenda: safeDiv(a.spend, a.agendas),
    cpaShow: safeDiv(a.spend, a.shows),
    cpaAcq: safeDiv(a.spend, a.sales),
    roas: safeDiv(a.revenue, a.spend),
  }));

// Sample data for the advertising campaigns with dates
const adsData = [
    {
        id: "1",
        name: "🚀 TurboBoost Pro - Suplementos Fitness",
        agendas: 287,
        asistencia: 234,
        ventas: 18200,
        roas: 4.8,
        ctr: 6.2,
        performance: "excellent",
        createdAt: "2024-01-15",
        adSpend: 3800,
        scheduledAt: "2024-02-20T14:00:00",
        status: "scheduled",
        pending: 23
    },
    {
        id: "2",
        name: "💎 DiamondSkin - Tratamiento Anti-Edad",
        agendas: 156,
        asistencia: 142,
        ventas: 12400,
        roas: 3.1,
        ctr: 4.8,
        performance: "good",
        createdAt: "2024-01-20",
        adSpend: 4000,
        scheduledAt: "2024-02-21T10:30:00",
        status: "scheduled",
        pending: 8
    },
    {
        id: "3",
        name: "⚡ PowerTech - Cursos de Programación",
        agendas: 423,
        asistencia: 378,
        ventas: 15600,
        roas: 2.6,
        ctr: 3.9,
        performance: "average",
        createdAt: "2024-01-25",
        adSpend: 6000,
        scheduledAt: "2024-02-22T16:00:00",
        status: "scheduled",
        pending: 31
    },
    {
        id: "4",
        name: "🌿 GreenLife - Productos Orgánicos",
        agendas: 198,
        asistencia: 167,
        ventas: 8900,
        roas: 1.8,
        ctr: 2.7,
        performance: "poor",
        createdAt: "2024-01-30",
        adSpend: 4900,
        scheduledAt: "2024-02-23T11:00:00",
        status: "scheduled",
        pending: 12
    },
    {
        id: "5",
        name: "🎯 EliteCoach - Coaching Ejecutivo",
        agendas: 89,
        asistencia: 76,
        ventas: 22400,
        roas: 5.6,
        ctr: 7.1,
        performance: "excellent",
        createdAt: "2024-02-01",
        adSpend: 4000,
        scheduledAt: "2024-02-24T15:30:00",
        status: "scheduled",
        pending: 5
    }
];

// Date filtering utilities
const presets = {
    "7": 7,
    "30": 30,
    "90": 90
};

function inRange(d, start, end) {
    const x = d.getTime();
    const startTime = start.setHours(0, 0, 0, 0);
    const endTime = end.setHours(23, 59, 59, 999);
    return x >= startTime && x <= endTime;
}

// Initialize date range (last 30 days by default)
let startDate = new Date();
startDate.setDate(startDate.getDate() - 30);
let endDate = new Date();

// State variables for demo data
let adViews = [];
let pendingByAd = [];

// Load demo data function
function loadDemoAds() {
    const computed = computeAdViews(MOCK_ADS);
    adViews = computed;
    pendingByAd = computed.map(a => ({ 
        adName: a.adName, 
        pending: a.pending, 
        nextAt: a.nextAt ?? null 
    }));
    
    // Update all sections with demo data
    updateDashboardWithDemo();
}

// Update dashboard with demo data
function updateDashboardWithDemo() {
    // Calculate KPIs from demo data
    const totalSpend = adViews.reduce((sum, ad) => sum + ad.spend, 0);
    const totalAgendas = adViews.reduce((sum, ad) => sum + ad.agendas, 0);
    const totalShows = adViews.reduce((sum, ad) => sum + ad.shows, 0);
    const totalSales = adViews.reduce((sum, ad) => sum + ad.sales, 0);
    const totalRevenue = adViews.reduce((sum, ad) => sum + ad.revenue, 0);
    const avgRoas = totalSpend > 0 ? totalRevenue / totalSpend : 0;
    const avgCtr = 2.7; // Fixed CTR value as requested
    
    // Update KPI values
    document.getElementById('gastoValue').textContent = fmtMoney(totalSpend);
    document.getElementById('agendasValue').textContent = formatNumber(totalAgendas);
    document.getElementById('asistenciaValue').textContent = formatNumber(totalShows);
    document.getElementById('ventasValue').textContent = fmtMoney(totalRevenue);
    document.getElementById('roasValue').textContent = fmtX(avgRoas);
    document.getElementById('ctrValue').textContent = avgCtr.toFixed(1) + '%';
    
    // Update tables
    populateTableWithDemo();
    populatePendingAppointmentsWithDemo();
    createChartWithDemo();
}

// Initialize the dashboard
document.addEventListener('DOMContentLoaded', function() {
    updateLastUpdate();
    initializeDateControls();
    setupEventListeners();
    addAnimations();
    
    // Load demo data automatically if no real data
    if (adViews.length === 0) {
        loadDemoAds();
    }
});

// Update last update timestamp
function updateLastUpdate() {
    const now = new Date();
    const options = {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    };
    document.getElementById('lastUpdate').textContent = now.toLocaleDateString('es-ES', options);
}

// Initialize date controls
function initializeDateControls() {
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    
    // Set initial dates
    startDateInput.value = startDate.toISOString().slice(0, 10);
    endDateInput.value = endDate.toISOString().slice(0, 10);
}

// Filter data based on date range
function getFilteredData() {
    return adsData.filter(ad => {
        const adDate = new Date(ad.createdAt);
        return inRange(adDate, new Date(startDate), new Date(endDate));
    });
}

// Calculate KPIs from filtered data
function calculateKPIs(filteredData) {
    const totalAgendas = filteredData.reduce((sum, ad) => sum + ad.agendas, 0);
    const totalAsistencia = filteredData.reduce((sum, ad) => sum + ad.asistencia, 0);
    const totalVentas = filteredData.reduce((sum, ad) => sum + ad.ventas, 0);
    const totalGasto = filteredData.reduce((sum, ad) => sum + (ad.adSpend || 0), 0);
    const avgRoas = filteredData.length > 0 ? 
        filteredData.reduce((sum, ad) => sum + ad.roas, 0) / filteredData.length : 0;
    const avgCtr = 2.7; // Fixed CTR value as requested

    return {
        gasto: totalGasto,
        agendas: totalAgendas,
        asistencia: totalAsistencia,
        ventas: totalVentas,
        roas: avgRoas,
        ctr: avgCtr
    };
}

// Calculate aggregated metrics by ad
function calculateAdAggregates(filteredData) {
    const adAggs = [];
    
    // Group by ad name
    const adMap = new Map();
    
    for (const ad of filteredData) {
        const adName = ad.name;
        
        if (!adMap.has(adName)) {
            adMap.set(adName, {
                adName: adName,
                agendas: 0,
                shows: 0,
                sales: 0,
                revenue: 0,
                spend: 0,
                pending: 0
            });
        }
        
        const agg = adMap.get(adName);
        agg.agendas += ad.agendas;
        agg.shows += ad.asistencia;
        agg.sales += 1; // Assuming each ad record represents a sale
        agg.revenue += ad.ventas;
        agg.spend += ad.adSpend || 0;
        agg.pending += ad.pending || 0;
    }
    
    // Convert to array and calculate metrics
    return Array.from(adMap.values()).map(agg => {
        const cpaAgenda = safeDiv(agg.spend, agg.agendas);
        const cpaShow = safeDiv(agg.spend, agg.shows);
        const cpaAcq = safeDiv(agg.spend, agg.sales);
        const roas = safeDiv(agg.revenue, agg.spend);
        
        return {
            ...agg,
            cpaAgenda,
            cpaShow,
            cpaAcq,
            roas
        };
    });
}

// Calculate pending appointments by ad
function calculatePendingAppointments(filteredData) {
    const now = new Date();
    const pendingMap = new Map();
    
    for (const ad of filteredData) {
        const adName = ad.name;
        
        if (!pendingMap.has(adName)) {
            pendingMap.set(adName, {
                adName: adName,
                pending: 0,
                nextAt: null
            });
        }
        
        const pending = pendingMap.get(adName);
        
        // Use the pending count from the data
        pending.pending += ad.pending || 0;
        
        // Calculate next appointment if scheduledAt exists
        if (ad.scheduledAt) {
            const scheduledDate = new Date(ad.scheduledAt);
            if (scheduledDate >= now && ad.status === 'scheduled') {
                if (!pending.nextAt || scheduledDate < pending.nextAt) {
                    pending.nextAt = scheduledDate;
                }
            }
        }
    }
    
    return Array.from(pendingMap.values());
}

// Update dashboard with filtered data
function updateDashboard() {
    const filteredData = getFilteredData();
    const kpis = calculateKPIs(filteredData);
    const adAggregates = calculateAdAggregates(filteredData);
    const pendingAppointments = calculatePendingAppointments(filteredData);
    
    // Update KPI values
    document.getElementById('gastoValue').textContent = fmtMoney(kpis.gasto);
    document.getElementById('agendasValue').textContent = formatNumber(kpis.agendas);
    document.getElementById('asistenciaValue').textContent = formatNumber(kpis.asistencia);
    document.getElementById('ventasValue').textContent = fmtMoney(kpis.ventas);
    document.getElementById('roasValue').textContent = fmtX(kpis.roas);
    document.getElementById('ctrValue').textContent = kpis.ctr.toFixed(1) + '%';
    
    // Update table
    populateTable(adAggregates);
    
    // Update pending appointments section
    populatePendingAppointments(pendingAppointments);
    
    // Update summary table with demo data
    populateSummaryTableWithDemo();
    
    // Update chart
    createChart(adAggregates);
}

// Populate the table with aggregated ad data
function populateTable(adAggregates = []) {
    const tableBody = document.getElementById('adsTableBody');
    tableBody.innerHTML = '';

    adAggregates.forEach(ad => {
        const row = document.createElement('tr');
        
        const performanceClass = getPerformanceClass(ad.roas);
        const performanceIcon = getPerformanceIcon(ad.roas);
        const performanceText = getPerformanceText(ad.roas);

        row.innerHTML = `
            <td class="ad-name">${ad.adName}</td>
            <td class="metric-value text-right">${ad.agendas.toLocaleString()}</td>
            <td class="metric-value text-right">${ad.shows.toLocaleString()}</td>
            <td class="metric-value text-right">${ad.sales.toLocaleString()}</td>
            <td class="metric-value text-right">
                ${ad.pending > 0 ? 
                    `<span class="badge badge-warning">${ad.pending}</span>` : 
                    '<span class="text-tx2">0</span>'}
            </td>
            <td class="metric-value text-right font-medium">${fmtMoney(ad.spend)}</td>
            <td class="metric-value text-right">${Number.isFinite(ad.cpaAgenda) ? fmtMoney2(ad.cpaAgenda) : '—'}</td>
            <td class="metric-value text-right">${Number.isFinite(ad.cpaShow) ? fmtMoney2(ad.cpaShow) : '—'}</td>
            <td class="metric-value text-right">${Number.isFinite(ad.cpaAcq) ? fmtMoney2(ad.cpaAcq) : '—'}</td>
            <td class="roas-value text-right ${ad.roas < 0 ? 'negative-roas' : ''}">${fmtX(ad.roas)}</td>
            <td class="performance-indicator ${performanceClass}">
                <i class="${performanceIcon}"></i>
                ${performanceText}
            </td>
        `;

        tableBody.appendChild(row);
    });
}

// Get performance class based on ROAS
function getPerformanceClass(roas) {
    if (roas >= 4.0) return 'excellent';
    if (roas >= 3.0) return 'good';
    if (roas >= 2.0) return 'average';
    if (roas >= 0) return 'poor';
    return 'negative';
}

// Get performance icon based on ROAS
function getPerformanceIcon(roas) {
    if (roas >= 4.0) return 'fas fa-rocket';
    if (roas >= 3.0) return 'fas fa-arrow-up';
    if (roas >= 2.0) return 'fas fa-minus';
    if (roas >= 0) return 'fas fa-arrow-down';
    return 'fas fa-exclamation-triangle';
}

// Get performance text based on ROAS
function getPerformanceText(roas) {
    if (roas >= 4.0) return 'Excelente';
    if (roas >= 3.0) return 'Bueno';
    if (roas >= 2.0) return 'Promedio';
    if (roas >= 0) return 'Bajo';
    return 'Negativo';
}

// Create the ROAS comparison chart
function createChart(adAggregates = []) {
    const ctx = document.getElementById('roasChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (window.roasChart) {
        window.roasChart.destroy();
    }
    
    const chartData = {
        labels: adAggregates.map(ad => ad.adName.split(' - ')[1]), // Extract product name
        datasets: [{
            label: 'ROAS',
            data: adAggregates.map(ad => ad.roas),
            backgroundColor: adAggregates.map(ad => {
                const roas = ad.roas;
                if (roas >= 4.0) return 'rgba(0, 255, 0, 0.8)';
                if (roas >= 3.0) return 'rgba(255, 255, 0, 0.8)';
                if (roas >= 2.0) return 'rgba(255, 170, 0, 0.8)';
                if (roas >= 0) return 'rgba(255, 68, 68, 0.8)';
                return 'rgba(255, 0, 0, 0.9)';
            }),
            borderColor: adAggregates.map(ad => {
                const roas = ad.roas;
                if (roas >= 4.0) return 'rgba(0, 255, 0, 1)';
                if (roas >= 3.0) return 'rgba(255, 255, 0, 1)';
                if (roas >= 2.0) return 'rgba(255, 170, 0, 1)';
                if (roas >= 0) return 'rgba(255, 68, 68, 1)';
                return 'rgba(255, 0, 0, 1)';
            }),
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false,
        }]
    };

    const config = {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#00ffff',
                    bodyColor: '#ffffff',
                    borderColor: '#00ffff',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `ROAS: ${context.parsed.y}x`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 255, 255, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#b0b0b0',
                        font: {
                            family: 'Rajdhani',
                            size: 12
                        },
                        callback: function(value) {
                            return value + 'x';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#b0b0b0',
                        font: {
                            family: 'Rajdhani',
                            size: 11
                        },
                        maxRotation: 45
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    };

    window.roasChart = new Chart(ctx, config);
}

// Populate pending appointments section
function populatePendingAppointments(pendingAppointments) {
    const pendingSection = document.getElementById('pendingAppointments');
    if (!pendingSection) return;
    
    const tbody = pendingSection.querySelector('tbody');
    tbody.innerHTML = '';
    
    pendingAppointments.forEach(appointment => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-white/5';
        
        const nextAtFormatted = appointment.nextAt ? 
            new Date(appointment.nextAt).toLocaleString('es-ES', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            }) : '—';
        
        row.innerHTML = `
            <td class="px-3 py-2">${appointment.adName}</td>
            <td class="px-3 py-2 text-right font-medium">
                ${appointment.pending > 0 ? 
                    `<span class="badge badge-warning">${appointment.pending}</span>` : 
                    '<span class="text-tx2">0</span>'}
            </td>
            <td class="px-3 py-2 text-right">${nextAtFormatted}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// Generate summary table with all metrics
function generateSummaryTable() {
    const summarySection = document.getElementById('summaryTable');
    if (!summarySection) return;
    
    const tbody = summarySection.querySelector('tbody');
    tbody.innerHTML = '';
    
    adsData.forEach(ad => {
        const cpaAgenda = safeDiv(ad.adSpend, ad.agendas);
        const cpaShow = safeDiv(ad.adSpend, ad.asistencia);
        const cpaAcq = safeDiv(ad.adSpend, 1); // Assuming each ad record represents one sale
        const roas = safeDiv(ad.ventas, ad.adSpend);
        
        const nextAtFormatted = ad.scheduledAt ? 
            new Date(ad.scheduledAt).toLocaleString('es-ES', {
                year: 'numeric',
                month: '2-digit',
                day: '2-digit',
                hour: '2-digit',
                minute: '2-digit'
            }) : '—';
        
        const row = document.createElement('tr');
        row.className = 'hover:bg-white/5';
        
        row.innerHTML = `
            <td class="px-4 py-3 font-medium">${ad.name}</td>
            <td class="px-4 py-3 text-right">${fmtMoney(ad.adSpend)}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(cpaAgenda) ? fmtMoney2(cpaAgenda) : '—'}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(cpaShow) ? fmtMoney2(cpaShow) : '—'}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(cpaAcq) ? fmtMoney2(cpaAcq) : '—'}</td>
            <td class="px-4 py-3 text-right font-medium">${fmtX(roas)}</td>
            <td class="px-4 py-3 text-right">
                ${ad.pending > 0 ? 
                    `<span class="badge badge-warning">${ad.pending}</span>` : 
                    '<span class="text-tx2">0</span>'}
            </td>
            <td class="px-4 py-3 text-right">${nextAtFormatted}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// Populate table with demo data
function populateTableWithDemo() {
    const tableBody = document.getElementById('adsTableBody');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    adViews.forEach(r => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-white/5';
        
        row.innerHTML = `
            <td class="px-4 py-3">${r.adName}</td>
            <td class="px-4 py-3 text-right">${r.agendas}</td>
            <td class="px-4 py-3 text-right">${r.shows}</td>
            <td class="px-4 py-3 text-right">${r.sales}</td>
            <td class="px-4 py-3 text-right">
                ${r.pending > 0 ? 
                    `<span class="badge badge-warning">${r.pending}</span>` : 
                    '<span class="text-tx2">0</span>'}
            </td>
            <td class="px-4 py-3 text-right">${fmtMoney(r.spend)}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(r.cpaAgenda) ? fmtMoney2(r.cpaAgenda) : '—'}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(r.cpaShow) ? fmtMoney2(r.cpaShow) : '—'}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(r.cpaAcq) ? fmtMoney2(r.cpaAcq) : '—'}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(r.roas) ? fmtX(r.roas) : '—'}</td>
            <td class="performance-indicator ${getPerformanceClass(r.roas)}">
                <i class="${getPerformanceIcon(r.roas)}"></i>
                ${getPerformanceText(r.roas)}
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Populate pending appointments with demo data
function populatePendingAppointmentsWithDemo() {
    const pendingSection = document.getElementById('pendingAppointments');
    if (!pendingSection) return;
    
    const tbody = pendingSection.querySelector('tbody');
    tbody.innerHTML = '';
    
    pendingByAd.forEach(p => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-white/5';
        
        row.innerHTML = `
            <td class="px-3 py-2">${p.adName}</td>
            <td class="px-3 py-2 text-right font-medium">${p.pending}</td>
            <td class="px-3 py-2 text-right">${p.nextAt ? new Date(p.nextAt).toLocaleString() : '—'}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// Populate summary table with demo data
function populateSummaryTableWithDemo() {
    const summarySection = document.getElementById('summaryTable');
    if (!summarySection) return;
    
    const tbody = summarySection.querySelector('tbody');
    tbody.innerHTML = '';
    
    adViews.forEach(r => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-white/5';
        
        row.innerHTML = `
            <td class="px-4 py-3 font-medium">${r.adName}</td>
            <td class="px-4 py-3 text-right">${fmtMoney(r.spend)}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(r.cpaAgenda) ? fmtMoney2(r.cpaAgenda) : '—'}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(r.cpaShow) ? fmtMoney2(r.cpaShow) : '—'}</td>
            <td class="px-4 py-3 text-right">${Number.isFinite(r.cpaAcq) ? fmtMoney2(r.cpaAcq) : '—'}</td>
            <td class="px-4 py-3 text-right font-medium">${Number.isFinite(r.roas) ? fmtX(r.roas) : '—'}</td>
            <td class="px-4 py-3 text-right">
                ${r.pending > 0 ? 
                    `<span class="badge badge-warning">${r.pending}</span>` : 
                    '<span class="text-tx2">0</span>'}
            </td>
            <td class="px-4 py-3 text-right">${r.nextAt ? new Date(r.nextAt).toLocaleString() : '—'}</td>
        `;
        
        tbody.appendChild(row);
    });
}

// Create chart with demo data
function createChartWithDemo() {
    const ctx = document.getElementById('roasChart').getContext('2d');
    
    // Destroy existing chart if it exists
    if (window.roasChart) {
        window.roasChart.destroy();
    }
    
    const chartData = {
        labels: adViews.map(ad => ad.adName.split(' – ')[1]), // Extract product name
        datasets: [{
            label: 'ROAS',
            data: adViews.map(ad => ad.roas),
            backgroundColor: adViews.map(ad => {
                const roas = ad.roas;
                if (roas >= 4.0) return 'rgba(0, 255, 0, 0.8)';
                if (roas >= 3.0) return 'rgba(255, 255, 0, 0.8)';
                if (roas >= 2.0) return 'rgba(255, 170, 0, 0.8)';
                if (roas >= 0) return 'rgba(255, 68, 68, 0.8)';
                return 'rgba(255, 0, 0, 0.9)';
            }),
            borderColor: adViews.map(ad => {
                const roas = ad.roas;
                if (roas >= 4.0) return 'rgba(0, 255, 0, 1)';
                if (roas >= 3.0) return 'rgba(255, 255, 0, 1)';
                if (roas >= 2.0) return 'rgba(255, 170, 0, 1)';
                if (roas >= 0) return 'rgba(255, 68, 68, 1)';
                return 'rgba(255, 0, 0, 1)';
            }),
            borderWidth: 2,
            borderRadius: 8,
            borderSkipped: false,
        }]
    };
    
    const config = {
        type: 'bar',
        data: chartData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(0, 0, 0, 0.9)',
                    titleColor: '#00ffff',
                    bodyColor: '#ffffff',
                    borderColor: '#00ffff',
                    borderWidth: 1,
                    cornerRadius: 8,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `ROAS: ${context.parsed.y.toFixed(1)}x`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(0, 255, 255, 0.1)',
                        drawBorder: false
                    },
                    ticks: {
                        color: '#b0b0b0',
                        font: {
                            family: 'Rajdhani',
                            size: 12
                        },
                        callback: function(value) {
                            return value + 'x';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#b0b0b0',
                        font: {
                            family: 'Rajdhani',
                            size: 11
                        },
                        maxRotation: 45
                    }
                }
            },
            animation: {
                duration: 2000,
                easing: 'easeInOutQuart'
            }
        }
    };
    
    window.roasChart = new Chart(ctx, config);
}

// Setup event listeners
function setupEventListeners() {
    // Demo data button
    const loadDemoBtn = document.getElementById('loadDemoBtn');
    if (loadDemoBtn) {
        loadDemoBtn.addEventListener('click', function() {
            loadDemoAds();
            this.textContent = 'Datos demo cargados ✓';
            this.style.background = 'rgba(88, 241, 120, 0.1)';
            this.style.borderColor = 'var(--acc-green)';
            this.style.color = 'var(--acc-green)';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-database"></i>Cargar datos demo (5 anuncios)';
                this.style.background = 'rgba(77, 163, 255, 0.1)';
                this.style.borderColor = 'rgba(77, 163, 255, 0.3)';
                this.style.color = 'var(--acc-blue)';
            }, 2000);
        });
    }
    
    // Date preset buttons
    const presetButtons = document.querySelectorAll('.date-preset-btn');
    presetButtons.forEach(button => {
        button.addEventListener('click', function() {
            const days = parseInt(this.dataset.days);
            const end = new Date();
            const start = new Date();
            start.setDate(end.getDate() - days);
            
            startDate = start;
            endDate = end;
            
            // Update inputs
            document.getElementById('startDate').value = start.toISOString().slice(0, 10);
            document.getElementById('endDate').value = end.toISOString().slice(0, 10);
            
            // Update active button
            presetButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update dashboard
            updateDashboard();
        });
    });
    
    // Date inputs
    const startDateInput = document.getElementById('startDate');
    const endDateInput = document.getElementById('endDate');
    
    startDateInput.addEventListener('change', function() {
        startDate = new Date(this.value);
        updateDashboard();
    });
    
    endDateInput.addEventListener('change', function() {
        endDate = new Date(this.value);
        updateDashboard();
    });

    // Card neon hover effects
    const neonCards = document.querySelectorAll('.card-neon');
    neonCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Table row hover effects
    const tableRows = document.querySelectorAll('.performance-table tbody tr');
    tableRows.forEach(row => {
        row.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.02)';
            this.style.zIndex = '10';
        });
        
        row.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
            this.style.zIndex = '1';
        });
    });
}

// Add animations and effects
function addAnimations() {
    // Animate metric values on load
    const metricValues = document.querySelectorAll('.metric-value');
    metricValues.forEach((value, index) => {
        setTimeout(() => {
            value.style.opacity = '0';
            value.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                value.style.transition = 'all 0.8s ease-out';
                value.style.opacity = '1';
                value.style.transform = 'translateY(0)';
            }, 100);
        }, index * 200);
    });

    // Add pulse animation to performance indicators
    const performanceIndicators = document.querySelectorAll('.performance-indicator');
    performanceIndicators.forEach(indicator => {
        if (indicator.classList.contains('excellent')) {
            indicator.style.animation = 'pulse 2s ease-in-out infinite';
        }
    });

    // Add glow effect to chart container
    const chartContainer = document.querySelector('.chart-container');
    chartContainer.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 0 30px rgba(0, 255, 255, 0.3)';
    });
    
    chartContainer.addEventListener('mouseleave', function() {
        this.style.boxShadow = 'none';
    });
}

// Utility function to format numbers
function formatNumber(num) {
    return new Intl.NumberFormat('es-ES').format(num);
}

// Utility function to format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('es-ES', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Note: Real-time updates have been removed as per requirements
// Data is now updated daily at 12:00 pm (GMT-5) via snapshot 