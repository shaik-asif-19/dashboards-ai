const monthlyLabels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

let salesData = [82000, 91000, 98000, 102000, 116000, 127000, 135000, 148000, 155000, 168000, 172000, 186000];
let regionData = [320000, 210000, 150000, 180000, 100000, 80000];
let regionLabels = ['North America', 'Europe', 'Asia Pacific', 'Latin America', 'Middle East', 'Africa'];
let categoryData = [34, 27, 18, 12, 9];
let categoryLabels = ['Software', 'Hardware', 'Services', 'Subscriptions', 'Professional'];
let segmentData = [38, 25, 20, 12, 5];
let segmentLabels = ['Enterprise', 'SMB', 'Retail', 'Partners', 'Government'];
let channelData = [85, 75, 68, 55, 45, 32];
let channelLabels = ['Email', 'PPC', 'Organic Search', 'Social', 'Events', 'Affiliate'];

const accent = '#38bdf8';
const accentSoft = 'rgba(56, 221, 248, 0.25)';
const textColor = '#f8fafc';
const mutedColor = '#94a3b8';
const charts = {};

function createChart(context, config) {
    return new Chart(context, config);
}

function buildSalesTrendChart() {
    const ctx = document.getElementById('salesTrendChart');
    charts.salesTrendChart = createChart(ctx, {
        type: 'line',
        data: {
            labels: monthlyLabels,
            datasets: [{
                label: 'Sales Revenue',
                data: salesData,
                borderColor: accent,
                backgroundColor: accentSoft,
                tension: 0.35,
                fill: true,
                pointRadius: 4,
                pointBackgroundColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { display: false }
            },
            scales: {
                x: { ticks: { color: textColor }, grid: { color: 'rgba(148,163,184,0.12)' } },
                y: { ticks: { color: textColor, callback: value => `$${value / 1000}k` }, grid: { color: 'rgba(148,163,184,0.12)' } }
            }
        }
    });
}

function buildRegionRevenueChart() {
    const ctx = document.getElementById('regionRevenueChart');
    charts.regionRevenueChart = createChart(ctx, {
        type: 'bar',
        data: {
            labels: regionLabels,
            datasets: [{
                label: 'Revenue',
                data: regionData,
                backgroundColor: ['#38bdf8', '#0ea5e9', '#0284c7', '#0369a1', '#075985', '#0c4a6e'],
                borderRadius: 8,
                maxBarThickness: 40
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { display: false } },
            scales: {
                x: { ticks: { color: textColor }, grid: { display: false } },
                y: { ticks: { color: textColor, callback: value => `$${value / 1000}k` }, grid: { color: 'rgba(148,163,184,0.12)' } }
            }
        }
    });
}

function buildCategoryShareChart() {
    const ctx = document.getElementById('categoryShareChart');
    charts.categoryShareChart = createChart(ctx, {
        type: 'pie',
        data: {
            labels: categoryLabels,
            datasets: [{
                data: categoryData,
                backgroundColor: ['#38bdf8', '#818cf8', '#a855f7', '#ec4899', '#fb7185'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: textColor }
                }
            }
        }
    });
}

function buildSegmentDistributionChart() {
    const ctx = document.getElementById('segmentDistributionChart');
    charts.segmentDistributionChart = createChart(ctx, {
        type: 'doughnut',
        data: {
            labels: segmentLabels,
            datasets: [{
                data: segmentData,
                backgroundColor: ['#38bdf8', '#4f46e5', '#7c3aed', '#f472b6', '#fb7185'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            cutout: '55%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: textColor }
                }
            }
        }
    });
}

function buildChannelPerformanceChart() {
    const ctx = document.getElementById('channelPerformanceChart');
    charts.channelPerformanceChart = createChart(ctx, {
        type: 'radar',
        data: {
            labels: channelLabels,
            datasets: [{
                label: 'Performance Score',
                data: channelData,
                fill: true,
                backgroundColor: 'rgba(56, 221, 248, 0.18)',
                borderColor: accent,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: accent,
                pointRadius: 5
            }]
        },
        options: {
            responsive: true,
            plugins: { legend: { labels: { color: textColor } } },
            scales: {
                r: {
                    angleLines: { color: 'rgba(148,163,184,0.16)' },
                    grid: { color: 'rgba(148,163,184,0.16)' },
                    pointLabels: { color: textColor },
                    ticks: { color: mutedColor, stepSize: 20, backdropColor: 'transparent' }
                }
            }
        }
    });
}

function parseCsv(text) {
    const lines = text.trim().split(/\r?\n/).filter(Boolean);
    if (lines.length < 2) return [];

    const headers = lines[0].split(',').map(h => h.trim().toLowerCase());
    return lines.slice(1).map(line => {
        const values = line.split(',').map(v => v.trim());
        return headers.reduce((row, header, index) => {
            row[header] = values[index] || '';
            return row;
        }, {});
    });
}

function toNumber(value) {
    const num = parseFloat(value.toString().replace(/[^0-9.\-]/g, ''));
    return Number.isNaN(num) ? 0 : num;
}

function updateSummary() {
    const totalRevenue = salesData.reduce((sum, value) => sum + value, 0) + regionData.reduce((sum, value) => sum + value, 0);
    document.getElementById('totalRevenue').textContent = `$${Math.round(totalRevenue / 1000)}k`;
    document.getElementById('growthRate').textContent = '+18.6%';
    document.getElementById('activeRegions').textContent = regionLabels.length;
}

function updateChart(chartKey, labels, data) {
    const chart = charts[chartKey];
    if (!chart) return;
    chart.data.labels = labels;
    chart.data.datasets[0].data = data;
    chart.update();
}

function loadCsv(file) {
    const reader = new FileReader();
    reader.onload = event => {
        const rows = parseCsv(event.target.result);
        if (!rows.length) {
            document.getElementById('statusMessage').textContent = 'CSV file is empty or invalid.';
            return;
        }

        const monthLabels = [];
        const salesValues = [];
        const newRegionLabels = [];
        const newRegionData = [];
        const newCategoryLabels = [];
        const newCategoryData = [];
        const newSegmentLabels = [];
        const newSegmentData = [];
        const newChannelLabels = [];
        const newChannelData = [];

        rows.forEach(row => {
            if (row.month && row.sales) {
                monthLabels.push(row.month);
                salesValues.push(toNumber(row.sales));
            }
            if (row.region && row.revenue) {
                newRegionLabels.push(row.region);
                newRegionData.push(toNumber(row.revenue));
            }
            if (row.category && row.share) {
                newCategoryLabels.push(row.category);
                newCategoryData.push(toNumber(row.share));
            }
            if (row.segment && row.distribution) {
                newSegmentLabels.push(row.segment);
                newSegmentData.push(toNumber(row.distribution));
            }
            if (row.channel && row.score) {
                newChannelLabels.push(row.channel);
                newChannelData.push(toNumber(row.score));
            }
        });

        if (monthLabels.length && salesValues.length) {
            updateChart('salesTrendChart', monthLabels, salesValues);
            salesData = salesValues;
        }

        if (newRegionLabels.length && newRegionData.length) {
            updateChart('regionRevenueChart', newRegionLabels, newRegionData);
            regionLabels = newRegionLabels;
            regionData = newRegionData;
        }

        if (newCategoryLabels.length && newCategoryData.length) {
            updateChart('categoryShareChart', newCategoryLabels, newCategoryData);
            categoryLabels = newCategoryLabels;
            categoryData = newCategoryData;
        }

        if (newSegmentLabels.length && newSegmentData.length) {
            updateChart('segmentDistributionChart', newSegmentLabels, newSegmentData);
            segmentLabels = newSegmentLabels;
            segmentData = newSegmentData;
        }

        if (newChannelLabels.length && newChannelData.length) {
            updateChart('channelPerformanceChart', newChannelLabels, newChannelData);
            channelLabels = newChannelLabels;
            channelData = newChannelData;
        }

        document.getElementById('statusMessage').textContent = 'CSV data uploaded successfully.';
        updateSummary();
    };
    reader.readAsText(file);
}

function setupUpload() {
    const uploadInput = document.getElementById('csvUpload');
    uploadInput.addEventListener('change', event => {
        const file = event.target.files[0];
        if (!file) return;
        loadCsv(file);
    });
}

function initializeDashboard() {
    buildSalesTrendChart();
    buildRegionRevenueChart();
    buildCategoryShareChart();
    buildSegmentDistributionChart();
    buildChannelPerformanceChart();
    setupUpload();
    updateSummary();
}

initializeDashboard();
