// js/views/recoveryPlan.js
import { store } from '../store.js';
import { createGlassCard, showToast } from '../ui.js';

export default function RecoveryView() {
    const { habits } = store.data;

    let daySelected = store.data.currentDay || 1; // Basic tracking
    
    return `
        <div class="animate-enter pb-10 max-w-5xl mx-auto">
            <div class="mb-8">
                <h1 class="text-3xl font-bold tracking-tight mb-2">7-Day Recovery Plan</h1>
                <p class="text-gray-400">Personalized daily habits generated based on your body and mind analysis.</p>
            </div>

            <!-- Weekly Nav -->
            <div class="flex overflow-x-auto gap-3 mb-8 no-scrollbar pb-2">
                ${[1,2,3,4,5,6,7].map(day => `
                    <button class="day-select flex flex-col items-center justify-center w-16 h-20 shrink-0 rounded-2xl border transition-all ${day === daySelected ? 'bg-gradient-to-br from-softCyan to-purpleAccent border-transparent text-deepBlue shadow-[0_0_20px_rgba(34,211,238,0.4)]' : 'bg-black/20 border-glassBorder text-gray-400 hover:bg-white/5 hover:border-white/20'}" data-day="${day}">
                        <span class="text-xs font-bold uppercase tracking-wider mb-1">Day</span>
                        <span class="text-2xl font-black">${day}</span>
                    </button>
                `).join('')}
            </div>

            <!-- Checklist -->
            <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div class="lg:col-span-2">
                    ${createGlassCard(`
                        <div class="flex items-center justify-between border-b border-glassBorder pb-4 mb-6">
                            <h2 class="text-xl font-bold text-white flex items-center gap-2">
                                <i data-lucide="check-square" class="text-softCyan"></i> Daily Tasks
                            </h2>
                            <span class="text-sm px-3 py-1 bg-white/10 rounded-full font-medium" id="completion-status">
                                ${habits.filter(h => h.completed).length}/${habits.length} Done
                            </span>
                        </div>
                        
                        <div class="space-y-4" id="habits-list">
                            ${habits.map(habit => `
                                <div class="habit-item flex items-center justify-between p-4 rounded-xl border border-glassBorder transition-all cursor-pointer ${habit.completed ? 'bg-green-500/10 border-green-500/30' : 'bg-black/20 hover:bg-white/5 hover:border-white/20'}" data-id="${habit.id}">
                                    <div class="flex items-center gap-4">
                                        <div class="w-6 h-6 rounded border flex items-center justify-center transition-colors ${habit.completed ? 'bg-green-400 border-green-400 text-deepBlue' : 'border-gray-500 text-transparent'}">
                                            <i data-lucide="check" class="w-4 h-4 text-deepBlue ${habit.completed ? 'opacity-100' : 'opacity-0'}"></i>
                                        </div>
                                        <span class="font-medium ${habit.completed ? 'text-green-200 line-through opacity-70' : 'text-gray-200'}">${habit.title}</span>
                                    </div>
                                    <span class="text-xs px-2 py-1 rounded bg-black/40 border border-glassBorder uppercase tracking-wider font-bold ${habit.category === 'body' ? 'text-blue-400' : 'text-purple-400'}">${habit.category}</span>
                                </div>
                            `).join('')}
                        </div>
                    `, 'border-softCyan/20 shadow-lg')}
                </div>
                
                <!-- Tips -->
                <div class="space-y-6">
                    ${createGlassCard(`
                        <h3 class="font-bold flex items-center gap-2 mb-4 text-purple-300">
                            <i data-lucide="award" class="w-5 h-5"></i> Consistency
                        </h3>
                        <p class="text-sm text-gray-400 leading-relaxed mb-4">You build resilience not by being perfect every day, but by consistently showing up. Focus on progress over perfection.</p>
                        <div class="w-full bg-white/10 h-2 rounded-full overflow-hidden">
                            <div class="bg-gradient-to-r from-softCyan to-purpleAccent h-full transition-all duration-1000" style="width: ${(habits.filter(h => h.completed).length / habits.length) * 100}%"></div>
                        </div>
                    `, 'bg-gradient-to-br from-purpleAccent/[0.05] to-transparent')}
                    
                    ${createGlassCard(`
                        <h3 class="font-bold flex items-center gap-2 mb-4 text-cyan-300">
                            <i data-lucide="zap" class="w-5 h-5"></i> Smart Tips
                        </h3>
                        <ul class="text-sm text-gray-400 space-y-3">
                            <li class="flex gap-2 items-start"><i data-lucide="target" class="w-4 h-4 text-cyan-500 mt-1 shrink-0"></i> Track water visually by keeping a large bottle at your desk.</li>
                            <li class="flex gap-2 items-start"><i data-lucide="target" class="w-4 h-4 text-cyan-500 mt-1 shrink-0"></i> Do deep breathing right before getting into bed.</li>
                        </ul>
                    `, 'bg-gradient-to-br from-softCyan/[0.05] to-transparent')}
                </div>
            </div>
        </div>
    `;
}

RecoveryView.mounted = () => {
    // Add click listeners to habits
    document.querySelectorAll('.habit-item').forEach(el => {
        el.addEventListener('click', (e) => {
            const id = parseInt(e.currentTarget.dataset.id);
            store.toggleHabit(id);
            
            // Re-render to update UI directly without full reload
            window.app.render();
            
            // Check if all completed
            const { habits } = store.data;
            if(habits.every(h => h.completed)) {
                showToast("Amazing! You've completed all habits for today.", "success");
            }
        });
    });

    // Dummy day selection for UI purposes
    document.querySelectorAll('.day-select').forEach(el => {
        el.addEventListener('click', (e) => {
            document.querySelectorAll('.day-select').forEach(b => {
                b.className = "day-select flex flex-col items-center justify-center w-16 h-20 shrink-0 rounded-2xl border transition-all bg-black/20 border-glassBorder text-gray-400 hover:bg-white/5 hover:border-white/20";
            });
            e.currentTarget.className = "day-select flex flex-col items-center justify-center w-16 h-20 shrink-0 rounded-2xl border transition-all bg-gradient-to-br from-softCyan to-purpleAccent border-transparent text-deepBlue shadow-[0_0_20px_rgba(34,211,238,0.4)]";
            store.data.currentDay = parseInt(e.currentTarget.dataset.day);
            store.save();
        });
    });
};
