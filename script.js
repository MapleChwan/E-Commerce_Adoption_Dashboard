// ========== DATA AWAL (berdasarkan tabel yang diberikan) ==========
let provincesData = [
    { id: 1, provinsi: "Aceh", ecommerce: 31.53, nonEcommerce: 68.47, total: 100 },
    { id: 2, provinsi: "Sumatera Utara", ecommerce: 42.81, nonEcommerce: 57.19, total: 100 },
    { id: 3, provinsi: "Sumatera Barat", ecommerce: 22.29, nonEcommerce: 77.71, total: 100 },
    { id: 4, provinsi: "Riau", ecommerce: 45.23, nonEcommerce: 54.77, total: 100 },
    { id: 5, provinsi: "Jambi", ecommerce: 35.80, nonEcommerce: 64.20, total: 100 },
    { id: 6, provinsi: "Sumatera Selatan", ecommerce: 28.46, nonEcommerce: 71.54, total: 100 },
    { id: 7, provinsi: "Bengkulu", ecommerce: 32.21, nonEcommerce: 67.79, total: 100 },
    { id: 8, provinsi: "Lampung", ecommerce: 39.32, nonEcommerce: 60.68, total: 100 },
    { id: 9, provinsi: "Kep. Bangka Belitung", ecommerce: 37.70, nonEcommerce: 62.30, total: 100 },
    { id: 10, provinsi: "Kepulauan Riau", ecommerce: 47.82, nonEcommerce: 52.18, total: 100 },
    { id: 11, provinsi: "DKI Jakarta", ecommerce: 56.79, nonEcommerce: 43.21, total: 100 },
    { id: 12, provinsi: "Jawa Barat", ecommerce: 44.55, nonEcommerce: 55.45, total: 100 },
    { id: 13, provinsi: "Jawa Tengah", ecommerce: 40.74, nonEcommerce: 59.26, total: 100 },
    { id: 14, provinsi: "D.I. Yogyakarta", ecommerce: 44.51, nonEcommerce: 55.49, total: 100 },
    { id: 15, provinsi: "Jawa Timur", ecommerce: 43.24, nonEcommerce: 56.76, total: 100 },
    { id: 16, provinsi: "Banten", ecommerce: 52.71, nonEcommerce: 47.29, total: 100 },
    { id: 17, provinsi: "Bali", ecommerce: 41.45, nonEcommerce: 58.55, total: 100 },
    { id: 18, provinsi: "Nusa Tenggara Barat", ecommerce: 25.09, nonEcommerce: 74.91, total: 100 },
    { id: 19, provinsi: "Nusa Tenggara Timur", ecommerce: 18.20, nonEcommerce: 81.80, total: 100 },
    { id: 20, provinsi: "Kalimantan Barat", ecommerce: 32.12, nonEcommerce: 67.88, total: 100 },
    { id: 21, provinsi: "Kalimantan Tengah", ecommerce: 32.77, nonEcommerce: 67.23, total: 100 },
    { id: 22, provinsi: "Kalimantan Selatan", ecommerce: 29.61, nonEcommerce: 70.39, total: 100 },
    { id: 23, provinsi: "Kalimantan Timur", ecommerce: 41.81, nonEcommerce: 58.19, total: 100 },
    { id: 24, provinsi: "Kalimantan Utara", ecommerce: 35.63, nonEcommerce: 64.37, total: 100 },
    { id: 25, provinsi: "Sulawesi Utara", ecommerce: 38.96, nonEcommerce: 61.04, total: 100 },
    { id: 26, provinsi: "Sulawesi Tengah", ecommerce: 33.12, nonEcommerce: 66.88, total: 100 },
    { id: 27, provinsi: "Sulawesi Selatan", ecommerce: 34.08, nonEcommerce: 65.92, total: 100 },
    { id: 28, provinsi: "Sulawesi Tenggara", ecommerce: 26.07, nonEcommerce: 73.93, total: 100 },
    { id: 29, provinsi: "Gorontalo", ecommerce: 20.52, nonEcommerce: 79.48, total: 100 },
    { id: 30, provinsi: "Sulawesi Barat", ecommerce: 33.92, nonEcommerce: 66.08, total: 100 },
    { id: 31, provinsi: "Maluku", ecommerce: 19.60, nonEcommerce: 80.40, total: 100 },
    { id: 32, provinsi: "Maluku Utara", ecommerce: 25.26, nonEcommerce: 74.74, total: 100 },
    { id: 33, provinsi: "Papua Barat", ecommerce: 20.72, nonEcommerce: 79.28, total: 100 },
    { id: 34, provinsi: "Papua Barat Daya", ecommerce: 20.58, nonEcommerce: 79.42, total: 100 },
    { id: 35, provinsi: "Papua", ecommerce: 21.59, nonEcommerce: 78.41, total: 100 },
    { id: 36, provinsi: "Papua Selatan", ecommerce: 27.76, nonEcommerce: 72.24, total: 100 }
];

let nextId = 37;
let selectedProvinceId = null;
let currentPieProvince = null;

// Chart instances
let barChart, pieChart;

// ========== DOM ELEMENTS ==========
const provNameInput = document.getElementById('provName');
const ecomPctInput = document.getElementById('ecomPct');
const nonecomPctInput = document.getElementById('nonecomPct');
const totalPctInput = document.getElementById('totalPct');
const btnAdd = document.getElementById('btnAdd');
const btnClearForm = document.getElementById('btnClearForm');
const tableBody = document.getElementById('tableBody');
const provinsiList = document.getElementById('provinsiList');

// ========== HELPER FUNCTIONS ==========
function updateNonEcom() {
    let ecom = parseFloat(ecomPctInput.value);
    if (!isNaN(ecom) && ecom >= 0 && ecom <= 100) {
        let non = (100 - ecom).toFixed(2);
        nonecomPctInput.value = non;
        totalPctInput.value = "100";
    } else if (ecomPctInput.value === "") {
        nonecomPctInput.value = "";
    } else {
        nonecomPctInput.value = "";
    }
}

ecomPctInput.addEventListener('input', updateNonEcom);

// Hitung statistik untuk KPI
function calculateStats() {
    const totalProv = provincesData.length;
    const avgEcom = provincesData.reduce((sum, p) => sum + p.ecommerce, 0) / totalProv;
    const maxEcom = Math.max(...provincesData.map(p => p.ecommerce));
    const minEcom = Math.min(...provincesData.map(p => p.ecommerce));
    const aboveAvg = provincesData.filter(p => p.ecommerce > avgEcom).length;
    
    return { totalProv, avgEcom, maxEcom, minEcom, aboveAvg };
}

// Render KPI Cards
function renderKPI() {
    const stats = calculateStats();
    const kpiContainer = document.getElementById('kpiContainer');
    kpiContainer.innerHTML = `
        <div class="kpi-card">
            <h4><i class="fas fa-building"></i> Total Provinsi</h4>
            <div class="kpi-value">${stats.totalProv}</div>
            <div class="kpi-sub">dengan data tersedia</div>
        </div>
        <div class="kpi-card">
            <h4><i class="fas fa-chart-line"></i> Rata-rata E-Commerce</h4>
            <div class="kpi-value">${stats.avgEcom.toFixed(2)}%</div>
            <div class="kpi-sub">nasional</div>
        </div>
        <div class="kpi-card">
            <h4><i class="fas fa-arrow-up"></i> Tertinggi</h4>
            <div class="kpi-value">${stats.maxEcom.toFixed(2)}%</div>
            <div class="kpi-sub">penetrasi maksimum</div>
        </div>
        <div class="kpi-card">
            <h4><i class="fas fa-arrow-down"></i> Terendah</h4>
            <div class="kpi-value">${stats.minEcom.toFixed(2)}%</div>
            <div class="kpi-sub">potensi digital</div>
        </div>
        <div class="kpi-card">
            <h4><i class="fas fa-chart-simple"></i> Di atas rata-rata</h4>
            <div class="kpi-value">${stats.aboveAvg}</div>
            <div class="kpi-sub">dari ${stats.totalProv} provinsi</div>
        </div>
    `;
}

// Render Tabel
function renderTable() {
    tableBody.innerHTML = '';
    provincesData.forEach(prov => {
        const row = tableBody.insertRow();
        if (selectedProvinceId === prov.id) {
            row.classList.add('selected-row');
        }
        row.insertCell(0).innerText = prov.provinsi;
        row.insertCell(1).innerHTML = `<strong>${prov.ecommerce.toFixed(2)}%</strong>`;
        row.insertCell(2).innerText = `${prov.nonEcommerce.toFixed(2)}%`;
        row.insertCell(3).innerText = `${prov.total}%`;
        
        const actionCell = row.insertCell(4);
        actionCell.innerHTML = `
            <button class="btn-icon edit" data-id="${prov.id}" title="Edit"><i class="fas fa-pen"></i></button>
            <button class="btn-icon delete" data-id="${prov.id}" title="Hapus"><i class="fas fa-trash"></i></button>
        `;
        
        // Klik baris untuk memilih provinsi di pie chart & form edit
        row.addEventListener('click', (e) => {
            if (e.target.closest('.edit') || e.target.closest('.delete')) return;
            selectProvinceForPie(prov);
            fillFormForEdit(prov);
        });
        
        // event listener untuk tombol edit/hapus
        actionCell.querySelector('.edit').addEventListener('click', (e) => {
            e.stopPropagation();
            fillFormForEdit(prov);
        });
        actionCell.querySelector('.delete').addEventListener('click', (e) => {
            e.stopPropagation();
            if (confirm(`Hapus provinsi "${prov.provinsi}"?`)) {
                deleteProvince(prov.id);
            }
        });
    });
    
    // Update dropdown datalist untuk auto suggest
    updateDatalist();
}

function updateDatalist() {
    provinsiList.innerHTML = '';
    provincesData.forEach(p => {
        const option = document.createElement('option');
        option.value = p.provinsi;
        provinsiList.appendChild(option);
    });
}

function fillFormForEdit(prov) {
    provNameInput.value = prov.provinsi;
    ecomPctInput.value = prov.ecommerce;
    nonecomPctInput.value = prov.nonEcommerce;
    totalPctInput.value = prov.total;
    selectedProvinceId = prov.id;
    btnAdd.innerHTML = '<i class="fas fa-pen"></i> Update Data';
}

function clearForm() {
    provNameInput.value = '';
    ecomPctInput.value = '';
    nonecomPctInput.value = '';
    totalPctInput.value = '100';
    selectedProvinceId = null;
    btnAdd.innerHTML = '<i class="fas fa-save"></i> Simpan / Update';
}

function selectProvinceForPie(prov) {
    currentPieProvince = prov;
    updatePieChart();
}

// CRUD Functions
function addOrUpdateProvince() {
    let provName = provNameInput.value.trim();
    let ecom = parseFloat(ecomPctInput.value);
    
    if (!provName) {
        alert('Nama provinsi tidak boleh kosong!');
        return;
    }
    if (isNaN(ecom) || ecom < 0 || ecom > 100) {
        alert('E-Commerce harus angka antara 0-100');
        return;
    }
    
    const nonEcom = (100 - ecom).toFixed(2);
    const existingIndex = provincesData.findIndex(p => p.provinsi.toLowerCase() === provName.toLowerCase() && (selectedProvinceId === null || p.id !== selectedProvinceId));
    
    if (existingIndex !== -1 && selectedProvinceId === null) {
        alert(`Provinsi "${provName}" sudah ada! Gunakan edit atau nama lain.`);
        return;
    }
    
    if (selectedProvinceId !== null) {
        // Update existing
        const index = provincesData.findIndex(p => p.id === selectedProvinceId);
        if (index !== -1) {
            provincesData[index] = {
                ...provincesData[index],
                provinsi: provName,
                ecommerce: ecom,
                nonEcommerce: parseFloat(nonEcom)
            };
        }
        clearForm();
    } else {
        // Add new
        const newProv = {
            id: nextId++,
            provinsi: provName,
            ecommerce: ecom,
            nonEcommerce: parseFloat(nonEcom),
            total: 100
        };
        provincesData.push(newProv);
        clearForm();
    }
    
    refreshAll();
}

function deleteProvince(id) {
    provincesData = provincesData.filter(p => p.id !== id);
    if (selectedProvinceId === id) {
        clearForm();
        selectedProvinceId = null;
    }
    if (currentPieProvince && currentPieProvince.id === id) {
        currentPieProvince = null;
    }
    refreshAll();
}

// CHART: Bar Chart Top 10
function renderBarChart() {
    const sorted = [...provincesData].sort((a,b) => b.ecommerce - a.ecommerce).slice(0,10);
    const labels = sorted.map(p => p.provinsi.length > 15 ? p.provinsi.substring(0,12)+'..' : p.provinsi);
    const data = sorted.map(p => p.ecommerce);
    
    const ctx = document.getElementById('barChartTop').getContext('2d');
    if (barChart) barChart.destroy();
    barChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: 'E-Commerce (%)',
                data: data,
                backgroundColor: 'rgba(59,130,246,0.7)',
                borderRadius: 8,
                borderSkipped: false,
                barPercentage: 0.65
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: { position: 'top', labels: { font: { size: 11 } } },
                tooltip: { callbacks: { label: (ctx) => `${ctx.raw.toFixed(2)}%` } }
            },
            scales: {
                y: { title: { display: true, text: 'Persentase (%)', font: { size: 10 } }, beginAtZero: true, max: 70 }
            }
        }
    });
}

function updatePieChart() {
    if (!currentPieProvince) {
        if (provincesData.length > 0) currentPieProvince = provincesData[0];
        else return;
    }
    const avgEcom = provincesData.reduce((sum,p) => sum + p.ecommerce,0) / provincesData.length;
    const selectedEcom = currentPieProvince.ecommerce;
    const ctx = document.getElementById('pieSample').getContext('2d');
    if (pieChart) pieChart.destroy();
    pieChart = new Chart(ctx, {
        type: 'pie',
        data: {
            labels: [`${currentPieProvince.provinsi} (E-Commerce)`, `Rata-rata Nasional (${avgEcom.toFixed(1)}%)`, `Lainnya`],
            datasets: [{
                data: [selectedEcom, avgEcom, 100 - avgEcom],
                backgroundColor: ['#3b82f6', '#f59e0b', '#e2e8f0'],
                borderWidth: 0
            }]
        },
        options: {
            responsive: true,
            plugins: {
                legend: { position: 'bottom', labels: { font: { size: 10 } } },
                tooltip: { callbacks: { label: (ctx) => `${ctx.label}: ${ctx.raw.toFixed(2)}%` } }
            }
        }
    });
}

// Refresh semua visual
function refreshAll() {
    renderKPI();
    renderTable();
    renderBarChart();
    if (currentPieProvince && provincesData.find(p => p.id === currentPieProvince.id)) {
        updatePieChart();
    } else if (provincesData.length > 0) {
        currentPieProvince = provincesData[0];
        updatePieChart();
    } else {
        if (pieChart) pieChart.destroy();
    }
    // update total provinsi di insight tidak perlu tapi sudah lewat KPI
}

// Event Listeners
btnAdd.addEventListener('click', addOrUpdateProvince);
btnClearForm.addEventListener('click', clearForm);

// Inisialisasi
function init() {
    refreshAll();
    // default pie province
    if (provincesData.length) currentPieProvince = provincesData.find(p => p.provinsi === "DKI Jakarta") || provincesData[0];
    updatePieChart();
}

init();