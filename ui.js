// js/ui.js
export function createGlassCard(content, extraClasses = '') {
    return `
        <div class="glass-card p-6 ${extraClasses}">
            ${content}
        </div>
    `;
}

export function showToast(message, type = 'info') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    
    // Set styles based on type
    let bgClasses = 'bg-gray-800 border-gray-600';
    let icon = 'info';
    if (type === 'success') { bgClasses = 'bg-green-900 border-green-500'; icon = 'check-circle'; }
    if (type === 'warning') { bgClasses = 'bg-yellow-900 border-yellow-500'; icon = 'alert-triangle'; }
    if (type === 'error') { bgClasses = 'bg-red-900 border-red-500'; icon = 'x-circle'; }

    toast.className = `glass-panel flex items-center p-4 mb-2 rounded-lg border text-white shadow-lg animate-enter ${bgClasses}`;
    toast.innerHTML = `
        <i data-lucide="${icon}" class="w-5 h-5 mr-3"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(toast);
    lucide.createIcons({ root: toast });

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100px)';
        toast.style.transition = 'all 0.4s ease';
        setTimeout(() => toast.remove(), 400);
    }, 3000);
}

export function renderCircularProgress(value, size = 120, label = 'Score') {
    const radius = 45;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;
    
    let colorClass = 'text-green-400';
    if (value < 50) colorClass = 'text-red-400';
    else if (value < 75) colorClass = 'text-yellow-400';

    return `
        <div class="relative flex flex-col items-center justify-center" style="width: ${size}px; height: ${size}px;">
            <svg class="transform -rotate-90 w-full h-full" viewBox="0 0 100 100">
                <circle class="text-gray-700 stroke-current" stroke-width="8" cx="50" cy="50" r="${radius}" fill="transparent"></circle>
                <circle class="${colorClass} stroke-current transition-all duration-1000 ease-out" stroke-width="8" stroke-dasharray="${circumference}" stroke-dashoffset="${offset}" stroke-linecap="round" cx="50" cy="50" r="${radius}" fill="transparent"></circle>
            </svg>
            <div class="absolute flex flex-col items-center justify-center text-center">
                <span class="text-3xl font-bold font-sans ${colorClass}">${Math.round(value)}</span>
                <span class="text-xs text-gray-400 mt-1 uppercase tracking-wider">${label}</span>
            </div>
        </div>
    `;
}

export function replaceIcons(container = document.body) {
    if (window.lucide) {
        window.lucide.createIcons({ root: container });
    }
}
