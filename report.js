// js/views/report.js
import { store } from '../store.js';
import { createGlassCard, renderCircularProgress } from '../ui.js';

export default function ReportView() {
    const { body, mind } = store.data;

    if (!body || !mind) {
        return `
            <div class="animate-enter max-w-4xl mx-auto text-center py-20">
                <div class="glass-panel p-10 rounded-2xl border-dashed inline-block border-2 border-gray-600">
                    <i data-lucide="lock" class="w-16 h-16 mx-auto mb-4 text-gray-500"></i>
                    <h2 class="text-2xl font-bold mb-2">Report Locked</h2>
                    <p class="text-gray-400 mb-6 max-w-sm">Complete both Body and Mind analyzers to unlock your comprehensive wellness report.</p>
                    <div class="flex gap-4 justify-center text-sm font-medium">
                        ${!body ? `<a href="#body" class="bg-blue-500/20 text-blue-300 px-6 py-2 rounded-full hover:bg-blue-500/30 transition-colors">Go to Body Analysis</a>` : ''}
                        ${!mind ? `<a href="#mind" class="bg-purple-500/20 text-purple-300 px-6 py-2 rounded-full hover:bg-purple-500/30 transition-colors">Go to Mind Analysis</a>` : ''}
                    </div>
                </div>
            </div>
        `;
    }

    const overallScore = Math.round((body.score + mind.score) / 2);
    
    // Lifestyle Balance Score: factors in sleep(body), water(body), exercise(body), stress(mind), and focus(mind)
    let lsScore = 100;
    if(body.sleepQuality !== 'Good') lsScore -= 10;
    if(body.hydrationStatus !== 'Optimal') lsScore -= 10;
    if(body.inputs.exercise < 3) lsScore -= 15;
    if(mind.stressLevel === 'High') lsScore -= 20;
    else if(mind.stressLevel === 'Moderate') lsScore -= 10;
    if(mind.focusScore < 50) lsScore -= 10;
    
    let wlState = 'Balanced';
    if(overallScore < 50) wlState = 'Needs Attention';
    else if(lsScore < 60) wlState = 'At Risk';
    else if(overallScore > 50 && overallScore < 75) wlState = 'Improving';

    let stateColor = 'text-green-400';
    if(wlState === 'At Risk' || wlState === 'Needs Attention') stateColor = 'text-red-400';
    else if(wlState === 'Improving') stateColor = 'text-yellow-400';

    return `
        <div class="animate-enter pb-10 max-w-5xl mx-auto">
            <div class="flex items-center justify-between mb-8">
                <div>
                    <h1 class="text-3xl font-bold tracking-tight mb-2 text-transparent bg-clip-text bg-gradient-to-r from-softCyan to-purpleAccent">Wellness Report</h1>
                    <p class="text-gray-400">Your combined analysis for body and mind health.</p>
                </div>
            </div>

            <!-- Overall Summary Head -->
            ${createGlassCard(`
                <div class="flex flex-col md:flex-row items-center gap-10">
                    <div class="shrink-0 scale-110">
                        ${renderCircularProgress(overallScore, 180, 'Overall Wellness')}
                    </div>
                    <div class="flex-1 grid grid-cols-2 gap-4 w-full">
                        <div class="p-4 bg-black/20 rounded-xl border border-glassBorder border-blue-500/20 col-span-1">
                            <span class="text-gray-400 text-sm block mb-1">Body Score</span>
                            <span class="text-3xl font-bold text-blue-400">${body.score}</span>
                        </div>
                        <div class="p-4 bg-black/20 rounded-xl border border-glassBorder border-purple-500/20 col-span-1">
                            <span class="text-gray-400 text-sm block mb-1">Mind Score</span>
                            <span class="text-3xl font-bold text-purple-400">${mind.score}</span>
                        </div>
                        <div class="p-4 bg-black/20 rounded-xl border border-glassBorder col-span-1">
                            <span class="text-gray-400 text-sm block mb-1">Lifestyle Balance</span>
                            <span class="text-2xl font-bold text-cyan-300">${lsScore}/100</span>
                        </div>
                        <div class="p-4 bg-black/20 rounded-xl border border-glassBorder col-span-1">
                            <span class="text-gray-400 text-sm block mb-1">Current State</span>
                            <span class="text-xl font-bold ${stateColor}">${wlState}</span>
                        </div>
                    </div>
                </div>
            `, 'mb-8 border-softCyan/40 bg-gradient-to-br from-softCyan/[0.05] to-purpleAccent/[0.05]')}

            <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                <!-- AI Insight Box -->
                ${createGlassCard(`
                    <h3 class="text-lg font-bold mb-4 flex items-center gap-2"><i data-lucide="cpu" class="text-softCyan"></i> AI Wellness Insight</h3>
                    <p class="text-gray-300 leading-relaxed font-light text-lg">
                        ${generateInsight(body, mind)}
                    </p>
                `, 'col-span-1 md:col-span-2 border-t border-t-4 border-t-softCyan')}
            </div>

            <div class="text-center mt-10">
                <a href="#recovery" class="inline-flex items-center gap-3 bg-white text-deepBlue px-8 py-4 rounded-xl font-bold hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-all">
                    Generate 7-Day Plan <i data-lucide="arrow-right"></i>
                </a>
            </div>
        </div>
    `;
}

function generateInsight(body, mind) {
    let parts = [];
    
    // Physical state
    if (body.score > 80) parts.push("Your physical health is excellent.");
    else if (body.score > 60) parts.push("Your physical health is moderate.");
    else parts.push("Your physical health requires immediate attention.");

    // Connect to mind state
    if (mind.stressLevel === 'High') {
        parts.push("However, your mental wellness reveals elevated stress levels.");
    } else if (mind.score < 50) {
        parts.push("But your mental wellness is suffering, showing signs of burnout.");
    } else {
        parts.push("And your mental wellness complements this with a stable, calm state.");
    }

    // Advice string
    let advice = [];
    if (body.sleepQuality !== 'Good') advice.push("improving sleep consistency");
    if (body.inputs.screen > 6) advice.push("reducing excessive screen time");
    if (body.hydrationStatus === 'Low') advice.push("increasing daily hydration");
    if (body.inputs.exercise < 3) advice.push("adding light cardiovascular exercise");
    
    if (advice.length > 0) {
        let adviceStr = "Focusing on " + advice.slice(0, 2).join(" and ");
        parts.push(`${adviceStr} will likely create the most significant positive impact on both your body and mind scores simultaneously.`);
    }

    return parts.join(" ");
}
