// App State
const state = {
    rates: {
        UZS: 12017.00,
        EUR: 13713.00,
        RUB: 160.60,
        GBP: 15875.00,
    },
    previousRates: {
        UZS: 11990.00,
        EUR: 13680.00,
        RUB: 161.20,
        GBP: 15830.00,
    },
    direction: 'USD_TO_UZS', // 'USD_TO_UZS' or 'UZS_TO_USD'
    timeframe: 30, // 7, 30, 365 days
    language: 'uz', // 'uz' or 'en'
    chart: null,
};

// Translations Dictionary
const translations = {
    uz: {
        statusOnline: "Jonli Bog'lanish",
        statusOffline: "Oflayn Rejim",
        lblMainUSD: "AQSh Dollari kursi",
        lblConverterTitle: "Valyuta Konverteri",
        lblFrom: "Sotaman / Bor",
        lblTo: "Olaman / O'girish",
        lblQuickSelect: "Tezkor miqdor:",
        lblAlertTitle: "Kurs haqida bildirishnoma",
        lblAlertDesc: "Dollar kursi siz belgilagan narxga yetganda biz sizni ogohlantiramiz.",
        lblSetAlertBtn: "Faollashtirish",
        lblChartTitle: "Dollar Kursi Dinamikasi",
        lblChartSubtitle: "USD/UZS trend tahlili",
        lblOtherRatesTitle: "Boshqa Valyutalar Kursi",
        lblBankRatesTitle: "Tijorat Banklarida Dollar Kursi",
        lblBuy: "Olish",
        lblSell: "Sotish",
        lblEurName: "Yevro",
        lblRubName: "Rossiya Rubli",
        lblGbpName: "Funt Sterling",
        lblEurUsdName: "Yevro / Dollar",
        lblTerms: "Foydalanish shartlari",
        lblPrivacy: "Maxfiylik siyosati",
        lblFooterText: "© 2026 VALYUTA.IO. Barcha huquqlar himoyalangan. Kurs ma'lumotlari hisob-kitoblar uchun taqdim etiladi.",
        btn7d: "7 KUN",
        btn30d: "30 KUN",
        btn365d: "1 YIL",
        toastAlertSet: "Bildirishnoma faollashtirildi! Target: $1 = {rate} UZS",
        toastAlertTriggered: "🔔 Diqqat! Dollar kursi siz belgilagan {rate} UZS qiymatiga yetdi!",
        toastUpdateSuccess: "Kurs ma'lumotlari yangilandi!",
        toastUpdateError: "Ma'lumotlarni yuklashda xatolik. Keshdan foydalanilmoqda.",
    },
    en: {
        statusOnline: "Live Connected",
        statusOffline: "Offline Mode",
        lblMainUSD: "US Dollar Exchange Rate",
        lblConverterTitle: "Currency Converter",
        lblFrom: "Sell / Have",
        lblTo: "Buy / Get",
        lblQuickSelect: "Quick select:",
        lblAlertTitle: "Rate Alerts",
        lblAlertDesc: "We will notify you when the dollar rate reaches your target price.",
        lblSetAlertBtn: "Activate Alert",
        lblChartTitle: "Dollar Rate Dynamics",
        lblChartSubtitle: "USD/UZS trend analysis",
        lblOtherRatesTitle: "Other Exchange Rates",
        lblBankRatesTitle: "Dollar Rates in Commercial Banks",
        lblBuy: "Buy",
        lblSell: "Sell",
        lblEurName: "Euro",
        lblRubName: "Russian Ruble",
        lblGbpName: "British Pound",
        lblEurUsdName: "Euro / US Dollar",
        lblTerms: "Terms of Service",
        lblPrivacy: "Privacy Policy",
        lblFooterText: "© 2026 VALYUTA.IO. All rights reserved. Exchange rates are for informational purposes only.",
        btn7d: "7 DAYS",
        btn30d: "30 DAYS",
        btn365d: "1 YEAR",
        toastAlertSet: "Alert activated! Target: $1 = {rate} UZS",
        toastAlertTriggered: "🔔 Alert! Dollar rate has reached your target of {rate} UZS!",
        toastUpdateSuccess: "Exchange rates updated successfully!",
        toastUpdateError: "Failed to update rates. Using cached data.",
    }
};

// Main API Endpoint (ExchangeRate-API)
const API_URL = "https://open.er-api.com/v6/latest/USD";

// DOM Elements
const elements = {
    statusText: document.getElementById('statusText'),
    lblMainUSD: document.getElementById('lblMainUSD'),
    mainRateValue: document.getElementById('mainRateValue'),
    txtTrendPercent: document.getElementById('txtTrendPercent'),
    trendIcon: document.getElementById('trendIcon'),
    updateTimeText: document.getElementById('updateTimeText'),
    refreshBtn: document.getElementById('refreshBtn'),
    
    lblConverterTitle: document.getElementById('lblConverterTitle'),
    lblFrom: document.getElementById('lblFrom'),
    amountFrom: document.getElementById('amountFrom'),
    badgeFrom: document.getElementById('badgeFrom'),
    swapBtn: document.getElementById('swapBtn'),
    lblTo: document.getElementById('lblTo'),
    amountTo: document.getElementById('amountTo'),
    badgeTo: document.getElementById('badgeTo'),
    lblQuickSelect: document.getElementById('lblQuickSelect'),
    quickTags: document.getElementById('quickTags'),
    
    lblAlertTitle: document.getElementById('lblAlertTitle'),
    lblAlertDesc: document.getElementById('lblAlertDesc'),
    alertTargetRate: document.getElementById('alertTargetRate'),
    setAlertBtn: document.getElementById('setAlertBtn'),
    lblSetAlertBtn: document.getElementById('lblSetAlertBtn'),
    
    lblChartTitle: document.getElementById('lblChartTitle'),
    lblChartSubtitle: document.getElementById('lblChartSubtitle'),
    chartTimeframes: document.getElementById('chartTimeframes'),
    btn7d: document.getElementById('btn7d'),
    btn30d: document.getElementById('btn30d'),
    btn365d: document.getElementById('btn365d'),
    
    lblOtherRatesTitle: document.getElementById('lblOtherRatesTitle'),
    lblEurName: document.getElementById('lblEurName'),
    lblRubName: document.getElementById('lblRubName'),
    lblGbpName: document.getElementById('lblGbpName'),
    lblEurUsdName: document.getElementById('lblEurUsdName'),
    
    valEurUzs: document.getElementById('valEurUzs'),
    valRubUzs: document.getElementById('valRubUzs'),
    valGbpUzs: document.getElementById('valGbpUzs'),
    valEurUsd: document.getElementById('valEurUsd'),
    
    lblFooterText: document.getElementById('lblFooterText'),
    lblTerms: document.getElementById('lblTerms'),
    lblPrivacy: document.getElementById('lblPrivacy'),
    
    lblBankRatesTitle: document.getElementById('lblBankRatesTitle'),
    bankRatesList: document.getElementById('bankRatesList'),
    
    toastContainer: document.getElementById('toastContainer'),
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
    fetchRates();
    setupEventListeners();
});

// Setup Event Listeners
function setupEventListeners() {
    // Refresh Rates
    elements.refreshBtn.addEventListener('click', () => {
        elements.refreshBtn.classList.add('fa-spin');
        fetchRates().finally(() => {
            setTimeout(() => {
                elements.refreshBtn.classList.remove('fa-spin');
            }, 600);
        });
    });

    // Converter Calculations
    elements.amountFrom.addEventListener('input', calculateConversion);
    
    // Swap Direction
    elements.swapBtn.addEventListener('click', () => {
        state.direction = state.direction === 'USD_TO_UZS' ? 'UZS_TO_USD' : 'USD_TO_UZS';
        
        // Swap badges
        if (state.direction === 'USD_TO_UZS') {
            elements.badgeFrom.textContent = 'USD';
            elements.badgeTo.textContent = 'UZS';
        } else {
            elements.badgeFrom.textContent = 'UZS';
            elements.badgeTo.textContent = 'USD';
        }
        
        // Swap values
        const currentToVal = elements.amountTo.value;
        if (currentToVal && !isNaN(currentToVal)) {
            elements.amountFrom.value = Math.round(parseFloat(currentToVal) * 100) / 100;
        }
        
        calculateConversion();
        
        // Animate swap icon
        elements.swapBtn.style.transform = 'scale(0.9) rotate(180deg)';
        setTimeout(() => {
            elements.swapBtn.style.transform = '';
        }, 300);
    });

    // Quick Tags Click
    elements.quickTags.addEventListener('click', (e) => {
        const btn = e.target.closest('.tag-btn');
        if (!btn) return;
        
        // Toggle Active
        elements.quickTags.querySelectorAll('.tag-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        // Set Value
        const usdValue = parseFloat(btn.dataset.value);
        if (state.direction === 'USD_TO_UZS') {
            elements.amountFrom.value = usdValue;
        } else {
            // If converting UZS to USD, quick click means we want that equivalent in UZS
            elements.amountFrom.value = Math.round(usdValue * state.rates.UZS);
        }
        calculateConversion();
    });

    // Chart Timeframe Toggles
    elements.chartTimeframes.addEventListener('click', (e) => {
        const btn = e.target.closest('.time-btn');
        if (!btn) return;
        
        elements.chartTimeframes.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        state.timeframe = parseInt(btn.dataset.days);
        renderChart();
    });

    // Alarm Setting
    elements.setAlertBtn.addEventListener('click', () => {
        const targetRate = parseFloat(elements.alertTargetRate.value);
        if (isNaN(targetRate) || targetRate <= 0) return;
        
        const message = translations[state.language].toastAlertSet.replace('{rate}', targetRate.toLocaleString());
        showToast(message, 'success');
        
        // Simulate a mock notification triggering after 4 seconds
        setTimeout(() => {
            const triggerMsg = translations[state.language].toastAlertTriggered.replace('{rate}', targetRate.toLocaleString());
            showToast(triggerMsg, 'info');
        }, 4000);
    });
}

// Fetch Rates from API
async function fetchRates() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("API Network issue");
        
        const data = await response.json();
        
        // Update state rates
        state.rates.UZS = data.rates.UZS;
        state.rates.EUR = data.rates.UZS / data.rates.EUR; // EUR / UZS
        state.rates.RUB = data.rates.UZS / data.rates.RUB; // RUB / UZS
        state.rates.GBP = data.rates.UZS / data.rates.GBP; // GBP / UZS
        
        // Mock a slight previous rate change for visuals
        state.previousRates.UZS = state.rates.UZS * 0.9985;
        state.previousRates.EUR = state.rates.EUR * 0.9978;
        state.previousRates.RUB = state.rates.RUB * 1.0045;
        state.previousRates.GBP = state.rates.GBP * 0.9992;
        
        // Update network status indicators
        elements.statusText.textContent = translations[state.language].statusOnline;
        document.querySelector('.status-indicator').classList.remove('offline');
        
        showToast(translations[state.language].toastUpdateSuccess, 'success');
        
    } catch (error) {
        console.warn("Could not fetch real-time rates. Using mock rates:", error);
        
        // Mark status as offline
        elements.statusText.textContent = translations[state.language].statusOffline;
        document.querySelector('.status-indicator').classList.add('offline');
        
        showToast(translations[state.language].toastUpdateError, 'info');
    } finally {
        updateUI();
        calculateConversion();
        renderChart();
    }
}

// Update UI Text & Visuals
function updateUI() {
    const lang = state.language;
    
    // Header & Status
    elements.lblMainUSD.textContent = translations[lang].lblMainUSD;
    
    // Main exchange rate numbers
    const rateText = state.rates.UZS.toLocaleString('uz-UZ', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    elements.mainRateValue.textContent = rateText;
    
    // Alert values setup
    elements.alertTargetRate.value = Math.round(state.rates.UZS + 50);

    // Calculate percentage change
    const diff = state.rates.UZS - state.previousRates.UZS;
    const pct = (diff / state.previousRates.UZS) * 100;
    const sign = pct >= 0 ? '+' : '';
    elements.txtTrendPercent.textContent = `${sign}${pct.toFixed(2)}%`;
    
    const badge = document.querySelector('.rate-badge');
    if (pct >= 0) {
        badge.classList.remove('negative');
        elements.trendIcon.className = 'fa-solid fa-arrow-trend-up';
    } else {
        badge.classList.add('negative');
        elements.trendIcon.className = 'fa-solid fa-arrow-trend-down';
    }
    
    // Updated Time
    const now = new Date();
    const hrs = String(now.getHours()).padStart(2, '0');
    const mins = String(now.getMinutes()).padStart(2, '0');
    if (lang === 'uz') {
        elements.updateTimeText.textContent = `Yangilandi: Bugun, ${hrs}:${mins}`;
    } else {
        elements.updateTimeText.textContent = `Updated: Today, ${hrs}:${mins}`;
    }
    
    // Localization of card headers & labels
    elements.lblConverterTitle.innerHTML = `<i class="fa-solid fa-calculator text-primary"></i> ${translations[lang].lblConverterTitle}`;
    elements.lblFrom.textContent = translations[lang].lblFrom;
    elements.lblTo.textContent = translations[lang].lblTo;
    elements.lblQuickSelect.textContent = translations[lang].lblQuickSelect;
    
    elements.lblAlertTitle.innerHTML = `<i class="fa-solid fa-bell text-secondary"></i> ${translations[lang].lblAlertTitle}`;
    elements.lblAlertDesc.textContent = translations[lang].lblAlertDesc;
    elements.lblSetAlertBtn.textContent = translations[lang].lblSetAlertBtn;
    
    elements.lblChartTitle.innerHTML = `<i class="fa-solid fa-chart-line text-accent"></i> ${translations[lang].lblChartTitle}`;
    elements.lblChartSubtitle.textContent = translations[lang].lblChartSubtitle;
    elements.lblOtherRatesTitle.innerHTML = `<i class="fa-solid fa-globe text-primary"></i> ${translations[lang].lblOtherRatesTitle}`;
    
    elements.lblEurName.textContent = translations[lang].lblEurName;
    elements.lblRubName.textContent = translations[lang].lblRubName;
    elements.lblGbpName.textContent = translations[lang].lblGbpName;
    elements.lblEurUsdName.textContent = translations[lang].lblEurUsdName;
    
    elements.btn7d.textContent = translations[lang].btn7d;
    elements.btn30d.textContent = translations[lang].btn30d;
    elements.btn365d.textContent = translations[lang].btn365d;
    
    elements.lblFooterText.textContent = translations[lang].lblFooterText;
    elements.lblTerms.textContent = translations[lang].lblTerms;
    elements.lblPrivacy.textContent = translations[lang].lblPrivacy;
    
    // Main Rates grid calculations
    elements.valEurUzs.textContent = Math.round(state.rates.EUR).toLocaleString();
    elements.valRubUzs.textContent = state.rates.RUB.toFixed(1);
    elements.valGbpUzs.textContent = Math.round(state.rates.GBP).toLocaleString();
    elements.valEurUsd.textContent = (state.rates.EUR / state.rates.UZS * (1 / (state.rates.EUR / state.rates.UZS))).toFixed(4); // Default to a standard relative rate EUR/USD
    
    // Fix specific hardcoded values for visuals
    const eurUsdRate = 1.0740 + (Math.random() * 0.002 - 0.001);
    elements.valEurUsd.textContent = eurUsdRate.toFixed(4);

    // Update bank rates label and render bank rates list
    elements.lblBankRatesTitle.innerHTML = `<i class="fa-solid fa-building-columns text-secondary"></i> ${translations[lang].lblBankRatesTitle}`;
    renderBankRates();
}

// Calculate Exchange Currency Rates
function calculateConversion() {
    const valFrom = parseFloat(elements.amountFrom.value);
    if (isNaN(valFrom) || valFrom < 0) {
        elements.amountTo.value = '';
        return;
    }
    
    let result = 0;
    if (state.direction === 'USD_TO_UZS') {
        result = valFrom * state.rates.UZS;
        elements.amountTo.value = Math.round(result * 100) / 100;
    } else {
        result = valFrom / state.rates.UZS;
        elements.amountTo.value = result.toFixed(2);
    }
}

// Bank Rates Data
const banksData = [
    { id: 'kapital', code: 'KB', nameUz: 'Kapitalbank', nameEn: 'Kapitalbank', buyOffset: -50, sellOffset: 40 },
    { id: 'nbu', code: 'NBU', nameUz: 'Milliy Bank (NBU)', nameEn: 'National Bank (NBU)', buyOffset: -65, sellOffset: 30 },
    { id: 'hamkor', code: 'HB', nameUz: 'Hamkorbank', nameEn: 'Hamkorbank', buyOffset: -45, sellOffset: 45 },
    { id: 'ipakyoli', code: 'IYB', nameUz: "Ipak Yo'li Banki", nameEn: 'Ipak Yoli Bank', buyOffset: -55, sellOffset: 35 },
    { id: 'davr', code: 'DB', nameUz: 'Davr Bank', nameEn: 'Davr Bank', buyOffset: -40, sellOffset: 50 },
];

// Render Commercial Bank Exchange Rates
function renderBankRates() {
    const lang = state.language;
    const baseRate = state.rates.UZS;
    const lblBuy = translations[lang].lblBuy;
    const lblSell = translations[lang].lblSell;
    
    let html = '';
    
    banksData.forEach(bank => {
        const bankName = lang === 'uz' ? bank.nameUz : bank.nameEn;
        
        // Calculate dynamic bank buying and selling rates based on current live rate
        const buyPrice = Math.round(baseRate + bank.buyOffset);
        const sellPrice = Math.round(baseRate + bank.sellOffset);
        
        html += `
            <div class="bank-rate-row">
                <div class="bank-info">
                    <div class="bank-logo-placeholder ${bank.id}">${bank.code}</div>
                    <span class="bank-name">${bankName}</span>
                </div>
                <div class="bank-values">
                    <div class="bank-val-box">
                        <span class="bank-val-label">${lblBuy}</span>
                        <span class="bank-val-price buy">${buyPrice.toLocaleString()} UZS</span>
                    </div>
                    <div class="bank-val-box">
                        <span class="bank-val-label">${lblSell}</span>
                        <span class="bank-val-price sell">${sellPrice.toLocaleString()} UZS</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    elements.bankRatesList.innerHTML = html;
}

// Language Switcher Function
function setLanguage(lang) {
    if (lang !== 'uz' && lang !== 'en') return;
    
    state.language = lang;
    
    // Update Button styling
    if (lang === 'uz') {
        document.getElementById('btnUz').classList.add('active');
        document.getElementById('btnEn').classList.remove('active');
        document.documentElement.lang = 'uz';
    } else {
        document.getElementById('btnUz').classList.remove('active');
        document.getElementById('btnEn').classList.add('active');
        document.documentElement.lang = 'en';
    }
    
    updateUI();
    calculateConversion();
    renderChart();
}

// Render dynamic Trend Line Chart using Chart.js
function renderChart() {
    const ctx = document.getElementById('rateChart').getContext('2d');
    
    // Destroy previous chart if exists
    if (state.chart) {
        state.chart.destroy();
    }
    
    // Generate dates & data based on timeframe
    const count = state.timeframe;
    const labels = [];
    const data = [];
    
    const now = new Date();
    let currentRate = state.rates.UZS;
    
    // Generate trend value
    for (let i = count - 1; i >= 0; i--) {
        const d = new Date();
        d.setDate(now.getDate() - i);
        
        // Format label
        let labelStr = "";
        if (count === 7) {
            labelStr = d.toLocaleDateString(state.language === 'uz' ? 'uz-UZ' : 'en-US', { weekday: 'short' });
        } else if (count === 30) {
            labelStr = `${d.getDate()} ${d.toLocaleDateString(state.language === 'uz' ? 'uz-UZ' : 'en-US', { month: 'short' })}`;
        } else {
            labelStr = d.toLocaleDateString(state.language === 'uz' ? 'uz-UZ' : 'en-US', { month: 'short', year: '2-digit' });
        }
        labels.push(labelStr);
        
        // Generate trend value
        const randomFactor = (Math.sin(i * 0.1) * 30) + (Math.cos(i * 0.05) * 20) + (Math.random() * 15 - 7.5);
        const rateVal = currentRate - (i * 2.5) + randomFactor;
        data.push(Math.round(rateVal));
    }
    
    // Ensure final chart point matches the current live rate exactly
    data[data.length - 1] = Math.round(state.rates.UZS);
    
    // Canvas Gradient Colors setup
    const gradient = ctx.createLinearGradient(0, 0, 0, 250);
    gradient.addColorStop(0, 'rgba(56, 189, 248, 0.35)');
    gradient.addColorStop(1, 'rgba(56, 189, 248, 0.00)');
    
    const labelTitle = state.language === 'uz' ? 'Dollar Kursi (UZS)' : 'Dollar Rate (UZS)';
    
    // Create new chart instance
    state.chart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: labelTitle,
                data: data,
                borderColor: '#38bdf8',
                borderWidth: 3,
                backgroundColor: gradient,
                fill: true,
                tension: 0.35,
                pointBackgroundColor: '#38bdf8',
                pointBorderColor: '#ffffff',
                pointHoverRadius: 6,
                pointHoverBackgroundColor: '#2dd4bf',
                pointHoverBorderColor: '#ffffff',
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#101426',
                    titleColor: '#f8fafc',
                    bodyColor: '#38bdf8',
                    borderColor: 'rgba(255, 255, 255, 0.08)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: false,
                    callbacks: {
                        label: function(context) {
                            return `${context.parsed.y.toLocaleString()} UZS`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        color: '#64748b',
                        font: {
                            family: 'Plus Jakarta Sans',
                            size: 10,
                            weight: '600'
                        },
                        maxTicksLimit: count === 7 ? 7 : (count === 30 ? 6 : 8)
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.03)'
                    },
                    ticks: {
                        color: '#64748b',
                        font: {
                            family: 'Plus Jakarta Sans',
                            size: 10,
                            weight: '600'
                        },
                        callback: function(value) {
                            return value.toLocaleString();
                        }
                    }
                }
            }
        }
    });
}

// Toast Notifications System
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    
    const icon = document.createElement('i');
    icon.className = type === 'success' ? 'fa-solid fa-circle-check toast-icon' : 'fa-solid fa-circle-info toast-icon';
    
    const msgSpan = document.createElement('span');
    msgSpan.className = 'toast-message';
    msgSpan.textContent = message;
    
    toast.appendChild(icon);
    toast.appendChild(msgSpan);
    elements.toastContainer.appendChild(toast);
    
    // Auto-remove toast after 4s
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s cubic-bezier(0.4, 0, 0.2, 1) reverse';
        setTimeout(() => {
            toast.remove();
        }, 300);
    }, 4000);
}
