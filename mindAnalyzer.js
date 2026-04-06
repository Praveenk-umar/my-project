// js/views/mindAnalyzer.js
import { store } from '../store.js';
import { createGlassCard, renderCircularProgress, showToast } from '../ui.js';

export default function MindAnalyzerView() {
    return `
        <div class="animate-enter pb-10">
            <div class="mb-8">
                <h1 class="text-3xl font-bold tracking-tight mb-2">Mind Health Analyzer</h1>
                <p class="text-gray-400">Complete this self-assessment to evaluate your mental wellness, focus, and emotional balance.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Questionnaire -->
                ${createGlassCard(`
                    <h2 class="text-xl font-bold mb-6 flex items-center gap-2"><i data-lucide="brain" class="text-purpleAccent"></i> Psychological Assessment</h2>
                    <form id="mind-form" class="space-y-6">
                        
                        ${renderSlider('q1', 'Do you feel stressed often?')}
                        ${renderSlider('q2', 'Do you overthink frequently?')}
                        ${renderSlider('q3', 'Do you feel distracted while studying/working?')}
                        ${renderSlider('q4', 'Do you feel mentally tired often?')}
                        ${renderSlider('q5', 'Do you sleep peacefully? (High = Peaceful)')}
                        ${renderSlider('q6', 'Do you feel anxious in daily life?')}
                        ${renderSlider('q7', 'Do you get irritated quickly?')}
                        ${renderSlider('q8', 'Do you feel low motivation?')}
                        ${renderSlider('q9', 'Do you struggle to focus?')}
                        ${renderSlider('q10', 'Do you enjoy your daily activities? (High = Enjoyment)')}

                        <h3 class="text-lg font-bold mt-8 mb-4 border-b border-glassBorder pb-2">Today's Mood Check-in</h3>
                        
                        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
                            <div>
                                <label class="block text-xs font-medium text-gray-400 mb-1">Energy (1-10)</label>
                                <input type="number" id="m-energy" class="glass-input" required min="1" max="10" placeholder="e.g. 7">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-400 mb-1">Calmness (1-10)</label>
                                <input type="number" id="m-calm" class="glass-input" required min="1" max="10" placeholder="e.g. 6">
                            </div>
                            <div>
                                <label class="block text-xs font-medium text-gray-400 mb-1">Motivation (1-10)</label>
                                <input type="number" id="m-motivate" class="glass-input" required min="1" max="10" placeholder="e.g. 8">
                            </div>
                        </div>

                        <button type="submit" class="w-full bg-gradient-to-r from-purpleAccent to-pink-500 hover:opacity-90 text-white font-bold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] mt-6">
                            Analyze Mind State
                        </button>
                    </form>
                `)}

                <!-- Results Panel -->
                <div id="mind-results-container" class="sticky top-6 h-fit">
                    ${renderMindResults(store.data.mind)}
                </div>
            </div>
        </div>
    `;
}

function renderSlider(id, label) {
    return `
        <div class="space-y-2">
            <div class="flex justify-between items-center text-sm">
                <label class="font-medium text-gray-300 w-3/4">${label}</label>
                <div class="bg-black/40 px-3 py-1 rounded-lg border border-glassBorder shrink-0 text-center w-12"><span id="${id}-val" class="font-bold text-purple-300">1</span></div>
            </div>
            <input type="range" id="${id}" min="1" max="5" value="1" class="w-full accent-purpleAccent bg-white/10 h-2 rounded-lg appearance-none cursor-pointer outline-none slider-thumb">
            <div class="flex justify-between text-xs text-gray-500 font-medium px-1">
                <span>Rarely</span>
                <span>Often</span>
            </div>
        </div>
    `;
}

MindAnalyzerView.mounted = () => {
    const form = document.getElementById('mind-form');
    
    // Setup slider listeners
    for(let i=1; i<=10; i++) {
        const slider = document.getElementById(`q${i}`);
        const valSpan = document.getElementById(`q${i}-val`);
        if(slider && valSpan) {
            slider.addEventListener('input', (e) => {
                valSpan.textContent = e.target.value;
            });
        }
    }

    if(store.data.mind) {
        const r = store.data.mind.raw;
        for(let i=1; i<=10; i++) {
            const slider = document.getElementById(`q${i}`);
            const valSpan = document.getElementById(`q${i}-val`);
            if(slider && r[`q${i}`]) {
                slider.value = r[`q${i}`];
                valSpan.textContent = r[`q${i}`];
            }
        }
        document.getElementById('m-energy').value = r.energy;
        document.getElementById('m-calm').value = r.calm;
        document.getElementById('m-motivate').value = r.motivate;
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const raw = {
            energy: parseInt(document.getElementById('m-energy').value),
            calm: parseInt(document.getElementById('m-calm').value),
            motivate: parseInt(document.getElementById('m-motivate').value)
        };
        for(let i=1; i<=10; i++) {
            raw[`q${i}`] = parseInt(document.getElementById(`q${i}`).value);
        }

        const result = calculateMindHealth(raw);
        store.setMindResult(result);
        
        document.getElementById('mind-results-container').innerHTML = renderMindResults(result);
        window.app.render(); // Ensure icons and state are refreshed
        showToast('Mental wellness analyzed!', 'success');
        
        // Scroll to results on mobile
        if(window.innerWidth < 1024) {
             document.getElementById('mind-results-container').scrollIntoView({behavior: 'smooth'});
        }
    });
};

function calculateMindHealth(raw) {
    // Negative questions (high score = bad)
    // q1 (stress), q2(overthink), q3(distracted), q4(tired), q6(anxious), q7(irritated), q8(low motivation), q9(struggle focus)
    const negSum = raw.q1 + raw.q2 + raw.q3 + raw.q4 + raw.q6 + raw.q7 + raw.q8 + raw.q9; // Max 40
    
    // Positive questions (high score = good)
    // q5(sleep peacefully), q10(enjoy activities)
    const posSum = raw.q5 + raw.q10; // Max 10

    // Reverse the negative scores for overall score calculation (1=5, 2=4, 3=3, 4=2, 5=1)
    const revNegSum = (48 - negSum); // 8 questions * max 6 (wait, 8*5 = 40. Reversed: (6-val)*8)
    
    let totalScore = 0;
    for(let i of [1,2,3,4,6,7,8,9]) { totalScore += (6 - raw[`q${i}`]); }
    totalScore += posSum;

    // totalScore is out of 50. Convert to 100
    let score = (totalScore / 50) * 100;
    
    // Adjust logic
    let stressLvl = 'Low';
    if(raw.q1 + raw.q6 + raw.q2 >= 12) stressLvl = 'High';
    else if(raw.q1 + raw.q6 + raw.q2 >= 8) stressLvl = 'Moderate';

    let focusScore = (raw.q5 + raw.q10 + (6-raw.q3) + (6-raw.q9)) / 4 * 20; // roughly out of 100

    let zone = 'Productive Zone';
    if(score < 40) zone = 'Burnout Zone';
    else if(stressLvl === 'High') zone = 'Stress Zone';
    else if(raw.calm > 7 && score > 70) zone = 'Calm Zone';

    return {
        raw,
        score: Math.round(score),
        stressLevel: stressLvl,
        focusScore: Math.round(focusScore),
        moodState: zone,
        needsHelp: (score < 30 || stressLvl === 'High')
    };
}

function renderMindResults(result) {
    if (!result) {
        return createGlassCard(`
            <div class="h-full flex flex-col items-center justify-center text-center py-20 text-gray-500 opacity-60">
                <i data-lucide="brain-circuit" class="w-16 h-16 mb-4"></i>
                <p>Complete the assessment to reveal<br>your mental wellness insights.</p>
            </div>
        `, 'h-full border-dashed');
    }

    let stressColor = 'text-green-400 bg-green-500/10 border-green-500/20';
    if(result.stressLevel === 'Moderate') stressColor = 'text-yellow-400 bg-yellow-500/10 border-yellow-500/20';
    if(result.stressLevel === 'High') stressColor = 'text-red-400 bg-red-500/10 border-red-500/20';

    const redFlagHTML = result.needsHelp ? `
        <div class="mt-6 p-4 bg-red-900/30 border-l-4 border-red-500 rounded-r-lg flex gap-3 text-red-200">
            <i data-lucide="alert-triangle" class="w-6 h-6 shrink-0 text-red-400"></i>
            <p class="text-sm font-medium leading-relaxed">
                Your responses suggest elevated stress or emotional strain. If this continues, consider talking to a trusted person, counselor, or mental health professional.
            </p>
        </div>
    ` : '';

    return `
        <div class="space-y-6 block">
            ${createGlassCard(`
                <h3 class="font-bold text-gray-300 mb-6 flex items-center justify-between">
                    <span>Mind Analysis Results</span>
                    <span class="text-xs font-normal px-3 py-1 bg-white/10 rounded-full border border-white/20">State: ${result.moodState}</span>
                </h3>
                
                <div class="flex flex-col md:flex-row items-center gap-8 mb-6 pb-6 border-b border-glassBorder">
                    ${renderCircularProgress(result.score, 120, 'Mind Score')}
                    
                    <div class="flex-1 w-full grid grid-cols-2 gap-4">
                        <div class="bg-black/20 p-3 rounded-xl border ${stressColor.split(' ')[2]}">
                            <span class="text-xs text-gray-400 uppercase tracking-wider block mb-1">Stress Level</span>
                            <span class="text-lg font-bold flex items-center ${stressColor.split(' ')[0]}">
                                ${result.stressLevel}
                            </span>
                        </div>
                        <div class="bg-black/20 p-3 rounded-xl border border-glassBorder">
                            <span class="text-xs text-gray-400 uppercase tracking-wider block mb-1">Focus Score</span>
                            <div class="w-full bg-white/10 rounded-full h-2 mt-2 mb-1">
                                <div class="bg-purpleAccent h-2 rounded-full" style="width: ${result.focusScore}%"></div>
                            </div>
                            <span class="text-sm font-bold text-gray-200">${result.focusScore}/100</span>
                        </div>
                        <div class="bg-black/20 p-3 rounded-xl border border-glassBorder col-span-2 flex justify-between items-center text-sm">
                            <span class="text-gray-400 uppercase tracking-wider text-xs">Primary Zone</span>
                            <span class="font-medium text-pink-300 bg-pink-500/10 px-3 py-0.5 rounded border border-pink-500/20">${result.moodState}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 class="font-bold text-sm uppercase tracking-wider text-gray-400 mb-3">Recovery Suggestions</h4>
                    <ul class="space-y-3">
                        ${result.stressLevel === 'High' ? `<li class="flex items-start gap-3 bg-white/5 p-2 rounded-lg text-sm"><div class="p-1.5 bg-purple-500/20 text-purple-300 rounded"><i data-lucide="wind" class="w-4 h-4"></i></div><span class="mt-1">Practice 4-7-8 deep breathing for 5 minutes twice daily.</span></li>` : ''}
                        ${result.score < 60 ? `<li class="flex items-start gap-3 bg-white/5 p-2 rounded-lg text-sm"><div class="p-1.5 bg-blue-500/20 text-blue-300 rounded"><i data-lucide="book" class="w-4 h-4"></i></div><span class="mt-1">Start daily cognitive journaling to clear mental clutter before bed.</span></li>` : ''}
                        <li class="flex items-start gap-3 bg-white/5 p-2 rounded-lg text-sm"><div class="p-1.5 bg-green-500/20 text-green-300 rounded"><i data-lucide="sun" class="w-4 h-4"></i></div><span class="mt-1">Take a 10-minute mindful break away from screens during work/study hours.</span></li>
                    </ul>
                </div>

                ${redFlagHTML}
            `, 'h-full border-purpleAccent/30 bg-purpleAccent/[0.02]')}
        </div>
    `;
}
