// js/views/tracker.js
import { store } from '../store.js';
import { createGlassCard, showToast } from '../ui.js';

let progressChartInstance = null;

export default function TrackerView() {
    const { checkIns } = store.data;

    return `
        <div class="animate-enter pb-10 max-w-5xl mx-auto">
            <div class="mb-8 flex justify-between items-end">
                <div>
                    <h1 class="text-3xl font-bold tracking-tight mb-2">Progress Tracker</h1>
                    <p class="text-gray-400">Log daily check-ins and visualize your consistency.</p>
                </div>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
                <!-- Check-in Form -->
                ${createGlassCard(`
                    <h2 class="text-xl font-bold mb-6 flex items-center gap-2">
                        <i data-lucide="check-circle" class="text-green-400"></i> Daily Check-in
                    </h2>
                    
                    <form id="checkin-form" class="space-y-4">
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Today's Mood</label>
                            <select id="c-mood" class="glass-input required">
                                <option value="Happy" class="bg-deepBlue">😁 Happy & Energetic</option>
                                <option value="Calm" class="bg-deepBlue">😌 Calm & Focused</option>
                                <option value="Stressed" class="bg-deepBlue">😥 Stressed & Tense</option>
                                <option value="Tired" class="bg-deepBlue">😴 Tired & Low</option>
                            </select>
                        </div>
                        
                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Water Intake (L)</label>
                            <input type="number" id="c-water" class="glass-input" required min="0" max="10" step="0.5" placeholder="e.g. 2.5">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Sleep (hrs)</label>
                            <input type="number" id="c-sleep" class="glass-input" required min="1" max="24" step="0.5" placeholder="e.g. 7.5">
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Did you exercise?</label>
                            <div class="flex gap-4">
                                <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="c-ex" value="Yes" class="custom-radio"> <span class="text-sm">Yes</span></label>
                                <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="c-ex" value="No" class="custom-radio" checked> <span class="text-sm">No</span></label>
                            </div>
                        </div>

                        <button type="submit" class="w-full bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_15px_rgba(255,255,255,0.1)] mt-4">
                            Log Today
                        </button>
                    </form>
                `, 'col-span-1 border-green-500/20')}

                <!-- Chart Container -->
                ${createGlassCard(`
                    <h2 class="text-xl font-bold mb-2 flex items-center gap-2">
                        <i data-lucide="trending-up" class="text-blue-400"></i> Weekly Trends
                    </h2>
                    <p class="text-xs text-gray-500 mb-6">Visual tracking of your sleep and hydration</p>
                    
                    <div class="w-full h-64 relative">
                        <canvas id="progressChart"></canvas>
                    </div>
                `, 'col-span-1 lg:col-span-2 border-blue-500/20 flex flex-col')}
            </div>
            
            <!-- Streak/Logs -->
            <h2 class="text-xl font-bold mb-4">Recent Logs</h2>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                ${checkIns.length === 0 ? `
                    <p class="text-gray-500 text-sm col-span-4 text-center py-6 border border-dashed border-glassBorder rounded-xl bg-black/20">
                        No logs yet. Complete your daily check-in above.
                    </p>
                ` : ''}
                ${[...checkIns].reverse().slice(0, 4).map(log => `
                    <div class="glass-panel p-4 rounded-xl border border-glassBorder hover:border-softCyan/30 transition-all group">
                        <div class="flex justify-between items-center mb-3">
                            <span class="text-xs text-gray-400 font-bold uppercase tracking-wider">${new Date(log.date).toLocaleDateString('en-US', {weekday: 'short', month:'short', day: 'numeric'})}</span>
                            <span class="text-xl group-hover:scale-125 transition-transform origin-right">${getMoodEmoji(log.mood)}</span>
                        </div>
                        <div class="space-y-1">
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-500 flex items-center gap-1.5"><i data-lucide="droplet" class="w-3 h-3 text-cyan-400"></i>Water</span>
                                <span class="text-gray-200 font-medium">${log.water}L</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-500 flex items-center gap-1.5"><i data-lucide="moon" class="w-3 h-3 text-blue-400"></i>Sleep</span>
                                <span class="text-gray-200 font-medium">${log.sleep}h</span>
                            </div>
                            <div class="flex justify-between text-sm">
                                <span class="text-gray-500 flex items-center gap-1.5"><i data-lucide="activity" class="w-3 h-3 text-green-400"></i>Exercise</span>
                                <span class="text-gray-200 font-medium ${log.exercise === 'Yes' ? 'text-green-300' : ''}">${log.exercise}</span>
                            </div>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function getMoodEmoji(mood) {
    if(mood === 'Happy') return '😁';
    if(mood === 'Calm') return '😌';
    if(mood === 'Stressed') return '😥';
    if(mood === 'Tired') return '😴';
    return '😐';
}

TrackerView.mounted = () => {
    // Render Chart
    initChart();

    document.getElementById('checkin-form').addEventListener('submit', (e) => {
        e.preventDefault();
        
        const log = {
            mood: document.getElementById('c-mood').value,
            water: parseFloat(document.getElementById('c-water').value),
            sleep: parseFloat(document.getElementById('c-sleep').value),
            exercise: document.querySelector('input[name="c-ex"]:checked').value
        };

        store.addCheckIn(log);
        showToast('Daily check-in logged successfully!', 'success');
        
        // Render view again to show new log and update chart
        window.app.render();
    });
};

function initChart() {
    const ctx = document.getElementById('progressChart');
    if (!ctx) return;

    if (progressChartInstance) {
        progressChartInstance.destroy();
    }

    const { checkIns } = store.data;
    
    // Generate dummy data if few check-ins
    let labels = [];
    let waterData = [];
    let sleepData = [];
    
    if (checkIns.length < 5) {
        // Mock data mixed with real
        labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
        waterData = [1.5, 2.0, 1.8, 2.5, 2.1];
        sleepData = [6.5, 7.0, 6.0, 8.0, 7.5];
        
        // Override with any real checkins from end
        const realCount = checkIns.length;
        for(let i=0; i<realCount; i++) {
            const idx = 4 - i; // replace from end
            waterData[idx] = checkIns[checkIns.length - 1 - i].water;
            sleepData[idx] = checkIns[checkIns.length - 1 - i].sleep;
            labels[idx] = 'Today';
        }
    } else {
        // Use real past 7
        const last7 = checkIns.slice(-7);
        labels = last7.map(r => new Date(r.date).toLocaleDateString('en-US', {weekday:'short'}));
        waterData = last7.map(r => r.water);
        sleepData = last7.map(r => r.sleep);
    }
    
    // Check if Chart is available globally
    if (window.Chart) {
        Chart.defaults.color = 'rgba(255, 255, 255, 0.5)';
        Chart.defaults.font.family = "'Outfit', sans-serif";

        progressChartInstance = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [
                    {
                        label: 'Sleep (hrs)',
                        data: sleepData,
                        borderColor: '#22D3EE', // softCyan
                        backgroundColor: 'rgba(34, 211, 238, 0.1)',
                        borderWidth: 3,
                        pointBackgroundColor: '#0F172A',
                        pointBorderColor: '#22D3EE',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Water (L)',
                        data: waterData,
                        borderColor: '#3b82f6', // blue
                        borderWidth: 3,
                        borderDash: [5, 5],
                        pointBackgroundColor: '#0F172A',
                        pointBorderColor: '#3b82f6',
                        pointBorderWidth: 2,
                        pointRadius: 4,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'top',
                        labels: { boxWidth: 12, usePointStyle: true }
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        padding: 10,
                        cornerRadius: 8,
                        titleColor: '#fff',
                        bodyColor: '#cbd5e1'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        border: { display: false }
                    },
                    x: {
                        grid: { display: false },
                        border: { display: false }
                    }
                }
            }
        });
    }
}
