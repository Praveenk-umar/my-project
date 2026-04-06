// js/views/riskPredictor.js
import { store } from '../store.js';
import { createGlassCard } from '../ui.js';

export default function RiskView() {
    const { body, mind } = store.data;

    if (!body || !mind) {
        return `
            <div class="animate-enter max-w-4xl mx-auto text-center py-20">
                <div class="glass-panel p-10 rounded-2xl border-dashed inline-block border-2 border-gray-600">
                    <i data-lucide="trending-down" class="w-16 h-16 mx-auto mb-4 text-gray-500"></i>
                    <h2 class="text-2xl font-bold mb-2">Predictor Locked</h2>
                    <p class="text-gray-400 mb-6 max-w-sm">Complete both analyzers to unlock your 3-6 month health prediction.</p>
                </div>
            </div>
        `;
    }

    const risks = predictRisks(body, mind);

    return `
        <div class="animate-enter pb-10 max-w-5xl mx-auto">
            <div class="mb-10 text-center">
                <div class="inline-flex items-center justify-center p-3 bg-purpleAccent/20 text-purple-400 rounded-full mb-4 ring-4 ring-purpleAccent/10">
                    <i data-lucide="crystal-ball" class="w-8 h-8"></i>
                </div>
                <h1 class="text-3xl font-bold tracking-tight mb-2">Future Health Risk Predictor</h1>
                <p class="text-gray-400 max-w-lg mx-auto">Based on your current habits, here is a habit-based wellness prediction if nothing changes for the next 3–6 months.</p>
                <div class="inline-block px-3 py-1 mt-3 bg-red-500/10 text-red-400 border border-red-500/20 rounded text-xs font-bold uppercase tracking-wider">Not a medical diagnosis</div>
            </div>

            <!-- Timeline style layout -->
            <div class="relative w-full max-w-3xl mx-auto">
                <div class="absolute inset-y-0 left-1/2 w-0.5 bg-gradient-to-b from-softCyan via-purpleAccent to-transparent -translate-x-1/2 rounded-full hidden md:block"></div>
                <div class="space-y-8">
                    ${risks.map((risk, idx) => `
                        <div class="relative flex md:justify-between items-center w-full group">
                            <!-- Mobile line -->
                            <div class="absolute left-6 inset-y-0 w-0.5 bg-glassBorder md:hidden"></div>
                            
                            <!-- Dot -->
                            <div class="absolute left-6 md:left-1/2 w-4 h-4 rounded-full bg-black border-2 border-${risk.color}-400 shadow-[0_0_15px_rgba(var(--${risk.color}-500),0.6)] -translate-x-1/2 transition-transform group-hover:scale-150 z-10 hidden md:block"></div>
                            
                            <div class="w-full md:w-[45%] ${idx % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:ml-auto md:pl-8 text-left'} relative">
                                <!-- Mobile Dot -->
                                <div class="absolute left-6 top-1/2 w-3 h-3 rounded-full bg-${risk.color}-400 -translate-x-1/2 -translate-y-1/2 z-10 md:hidden"></div>
                                
                                ${createGlassCard(`
                                    <div class="md:hidden flex items-center gap-3 mb-2 ml-8 text-${risk.color}-400">
                                        <i data-lucide="${risk.icon}" class="w-5 h-5"></i>
                                        <span class="font-bold text-sm tracking-wide uppercase">${risk.timeframe}</span>
                                    </div>
                                    <h3 class="text-xl font-bold mb-2 flex items-center ${idx % 2 === 0 ? 'md:justify-end' : ''} gap-2 text-white">
                                        <span class="hidden md:inline text-${risk.color}-400 font-bold text-sm tracking-wide uppercase">${risk.timeframe}</span>
                                        <span class="hidden md:inline text-gray-600 px-2">•</span>
                                        ${risk.title} 
                                        <i data-lucide="${risk.icon}" class="w-5 h-5 text-${risk.color}-400 hidden md:block"></i>
                                    </h3>
                                    <p class="text-gray-400 text-sm leading-relaxed ${idx % 2 === 0 ? 'md:ml-auto' : ''} max-w-md ml-8 md:ml-0 md:pl-0">${risk.desc}</p>
                                `, `border-${risk.color}-500/30 hover:shadow-[0_0_30px_rgba(var(--${risk.color}-500),0.2)] ml-14 md:ml-0`)}
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
            
            <div class="text-center mt-16 pt-8 border-t border-glassBorder max-w-2xl mx-auto">
                <h3 class="text-xl font-bold mb-4 text-gray-200">Ready to change the outcome?</h3>
                <a href="#recovery" class="bg-gradient-to-r from-softCyan to-purpleAccent text-deepBlue font-bold py-3 px-8 rounded-full shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_40px_rgba(168,85,247,0.6)] transition-all inline-flex items-center gap-2">
                    Start Recovery Plan <i data-lucide="arrow-right" class="w-5 h-5"></i>
                </a>
            </div>
        </div>
    `;
}

function predictRisks(body, mind) {
    let risks = [];
    
    // Evaluate sleep
    if (body.sleep < 7) {
        risks.push({
            timeframe: 'Next 3 Months',
            title: 'Chronic Fatigue',
            desc: 'Consistently sleeping less than 7 hours will lead to accumulated sleep debt, impacting daily energy and focus.',
            color: 'blue',
            icon: 'moon'
        });
    }

    // Evaluate water
    if (body.water < 2) {
        risks.push({
            timeframe: 'Next 3 Months',
            title: 'Reduced Organ Function',
            desc: 'Low hydration over sustained periods affects kidney function, causes dry skin, and leads to frequent minor headaches.',
            color: 'cyan',
            icon: 'droplet'
        });
    }

    // Evaluate exercise + BMI
    if (body.exercise < 2 && (body.bmi >= 25 || body.bmiCategory !== 'Normal')) {
        risks.push({
            timeframe: 'Next 4-6 Months',
            title: 'Weight Mismanagement',
            desc: 'The lack of regular cardiovascular activity paired with current physical metrics severely increases the chance of unmanaged weight gain.',
            color: 'orange',
            icon: 'trending-up'
        });
    }

    // Evaluate stress
    if (mind.stressLevel === 'High') {
        risks.push({
            timeframe: 'Next 3 Months',
            title: 'Complete Burnout',
            desc: 'Sustaining high stress without intervention significantly raises cortisol levels resulting in total emotional and productivity burnout.',
            color: 'red',
            icon: 'alert-triangle'
        });
    }

    // Evaluate screen time
    if (body.screen > 8) {
        risks.push({
            timeframe: 'Next 6 Months',
            title: 'Severe Eye Strain',
            desc: 'Excessive screen exposure will lead to computer vision syndrome, causing blurred vision and interrupted sleep cadence.',
            color: 'purple',
            icon: 'monitor'
        });
    }

    // Default positive states if user is very healthy
    if (risks.length < 2 && body.score >= 80 && mind.score >= 80) {
        risks.push({
            timeframe: 'Consistent',
            title: 'Peak Lifestyle Balance',
            desc: 'Maintaining current habits practically guarantees excellent long term health and sustained high daily energy levels.',
            color: 'green',
            icon: 'check-square'
        });
    }

    // Ensure we have at least some risks
    if (risks.length === 0) {
        risks.push({
            timeframe: 'Next 4 Months',
            title: 'Energy Stagnation',
            desc: 'While habits are moderate, failing to challenge your physical threshold might lead to plateaus in fitness and focus levels.',
            color: 'yellow',
            icon: 'battery'
        });
    }

    // Sort risks by timeframe sort pseudo
    return risks.slice(0, 4); // Show max 4 Timeline events
}
