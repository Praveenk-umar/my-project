// js/views/bodyAnalyzer.js
import { store } from '../store.js';
import { createGlassCard, renderCircularProgress, showToast } from '../ui.js';

export default function BodyAnalyzerView() {
    return `
        <div class="animate-enter pb-10">
            <div class="mb-8">
                <h1 class="text-3xl font-bold tracking-tight mb-2">Body Health Analyzer</h1>
                <p class="text-gray-400">Enter your physical metrics and daily habits to generate your body wellness score.</p>
            </div>

            <div class="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <!-- Input Form -->
                ${createGlassCard(`
                    <h2 class="text-xl font-bold mb-6 flex items-center gap-2"><i data-lucide="activity" class="text-softCyan"></i> Physical Inputs</h2>
                    <form id="body-form" class="space-y-5">
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Age</label>
                                <input type="number" id="b-age" class="glass-input" required min="10" max="100" placeholder="e.g. 25">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Gender</label>
                                <select id="b-gender" class="glass-input" required>
                                    <option value="Male" class="bg-deepBlue">Male</option>
                                    <option value="Female" class="bg-deepBlue">Female</option>
                                    <option value="Other" class="bg-deepBlue">Other</option>
                                </select>
                            </div>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Height (cm)</label>
                                <input type="number" id="b-height" class="glass-input" required min="100" max="250" placeholder="e.g. 175">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Weight (kg)</label>
                                <input type="number" id="b-weight" class="glass-input" required min="30" max="250" placeholder="e.g. 70">
                            </div>
                        </div>

                        <h3 class="text-lg font-bold mt-6 mb-4 text-gray-300 border-b border-glassBorder pb-2">Daily Habits</h3>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Sleep (hours)</label>
                                <input type="number" id="b-sleep" class="glass-input" required min="1" max="24" step="0.5" placeholder="e.g. 7.5">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Water (liters)</label>
                                <input type="number" id="b-water" class="glass-input" required min="0" max="10" step="0.1" placeholder="e.g. 2.5">
                            </div>
                        </div>

                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Exercise (days/wk)</label>
                                <input type="number" id="b-exercise" class="glass-input" required min="0" max="7" placeholder="e.g. 3">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-400 mb-1">Screen Time (hrs)</label>
                                <input type="number" id="b-screen" class="glass-input" required min="0" max="24" placeholder="e.g. 8">
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-2">Diet Quality</label>
                            <div class="flex gap-4">
                                <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="b-diet" value="Healthy" class="custom-radio" checked> <span class="text-sm">Healthy</span></label>
                                <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="b-diet" value="Mixed" class="custom-radio"> <span class="text-sm">Mixed</span></label>
                                <label class="flex items-center gap-2 cursor-pointer"><input type="radio" name="b-diet" value="Junk-heavy" class="custom-radio"> <span class="text-sm">Junk-Heavy</span></label>
                            </div>
                        </div>

                        <div>
                            <label class="block text-sm font-medium text-gray-400 mb-1">Primary Goal</label>
                            <select id="b-goal" class="glass-input" required>
                                <option value="Weight Loss" class="bg-deepBlue">Weight Loss</option>
                                <option value="Maintain Fitness" class="bg-deepBlue" selected>Maintain Fitness</option>
                                <option value="Weight Gain" class="bg-deepBlue">Weight Gain</option>
                                <option value="Better Lifestyle" class="bg-deepBlue">Better Lifestyle</option>
                            </select>
                        </div>

                        <button type="submit" class="w-full bg-gradient-to-r from-softCyan to-blue-500 hover:opacity-90 text-deepBlue font-bold py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(34,211,238,0.3)] mt-6">
                            Calculate Health Score
                        </button>
                    </form>
                `)}

                <!-- Results Panel -->
                <div id="body-results-container">
                    ${renderResults(store.data.body)}
                </div>
            </div>
        </div>
    `;
}

BodyAnalyzerView.mounted = () => {
    const form = document.getElementById('body-form');
    // Pre-fill if data exists
    if (store.data.body) {
        const d = store.data.body.inputs;
        if(d) {
            document.getElementById('b-age').value = d.age;
            document.getElementById('b-gender').value = d.gender;
            document.getElementById('b-height').value = d.height;
            document.getElementById('b-weight').value = d.weight;
            document.getElementById('b-sleep').value = d.sleep;
            document.getElementById('b-water').value = d.water;
            document.getElementById('b-exercise').value = d.exercise;
            document.getElementById('b-screen').value = d.screen;
            document.getElementById('b-goal').value = d.goal;
            document.querySelector(`input[name="b-diet"][value="${d.diet}"]`).checked = true;
        }
    }

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const inputs = {
            age: parseInt(document.getElementById('b-age').value),
            gender: document.getElementById('b-gender').value,
            height: parseFloat(document.getElementById('b-height').value),
            weight: parseFloat(document.getElementById('b-weight').value),
            sleep: parseFloat(document.getElementById('b-sleep').value),
            water: parseFloat(document.getElementById('b-water').value),
            exercise: parseInt(document.getElementById('b-exercise').value),
            screen: parseFloat(document.getElementById('b-screen').value),
            diet: document.querySelector('input[name="b-diet"]:checked').value,
            goal: document.getElementById('b-goal').value
        };

        const result = calculateBodyHealth(inputs);
        store.setBodyResult(result);
        
        document.getElementById('body-results-container').innerHTML = renderResults(result);
        window.app.render(); // Re-render to ensure icons work and state syncs
        showToast('Body health analysis generated!', 'success');
        
        // Scroll to top
        document.querySelector('.flex-1').scrollTo({ top: 0, behavior: 'smooth' });
    });
};

function calculateBodyHealth(inputs) {
    const heightM = inputs.height / 100;
    const bmi = (inputs.weight / (heightM * heightM)).toFixed(1);
    
    let bmiCategory = 'Normal';
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi >= 25 && bmi < 29.9) bmiCategory = 'Overweight';
    else if (bmi >= 30) bmiCategory = 'Obese';

    // Base score 100
    let score = 100;
    let deduct = 0;

    // BMI deduction
    if (bmiCategory === 'Underweight' || bmiCategory === 'Overweight') deduct += 10;
    else if (bmiCategory === 'Obese') deduct += 20;

    // Sleep
    let sleepQual = 'Good';
    if (inputs.sleep < 6) { deduct += 15; sleepQual = 'Poor'; }
    else if (inputs.sleep < 7) { deduct += 5; sleepQual = 'Fair'; }

    // Hydration
    let hydQual = 'Optimal';
    if (inputs.water < 1.5) { deduct += 10; hydQual = 'Low'; }
    else if (inputs.water < 2) { deduct += 5; hydQual = 'Fair'; }

    // Exercise
    if (inputs.exercise === 0) deduct += 15;
    else if (inputs.exercise < 3) deduct += 5;

    // Diet
    if (inputs.diet === 'Junk-heavy') deduct += 15;
    else if (inputs.diet === 'Mixed') deduct += 5;

    // Screen time
    if (inputs.screen > 8) deduct += 10;

    score = Math.max(0, score - deduct);
    
    let riskLevel = 'Low';
    if (score < 50) riskLevel = 'High';
    else if (score < 75) riskLevel = 'Moderate';

    return {
        inputs,
        bmi,
        bmiCategory,
        score,
        sleepQuality: sleepQual,
        hydrationStatus: hydQual,
        riskLevel
    };
}

function renderResults(result) {
    if (!result) {
        return createGlassCard(`
            <div class="h-full flex flex-col items-center justify-center text-center py-20 text-gray-500 opacity-60">
                <i data-lucide="clipboard-list" class="w-16 h-16 mb-4"></i>
                <p>Fill out the form to see your<br>body health analysis</p>
            </div>
        `, 'h-full border-dashed');
    }

    const generateRecommendations = () => {
        let html = '<ul class="space-y-3 mt-4">';
        if (result.hydrationStatus !== 'Optimal') html += `<li class="flex items-start gap-2 text-sm text-cyan-200"><i data-lucide="droplet" class="w-4 h-4 shrink-0 mt-0.5"></i> Increase your daily water intake to at least 2.5L.</li>`;
        if (result.sleepQuality !== 'Good') html += `<li class="flex items-start gap-2 text-sm text-blue-200"><i class="w-4 h-4 shrink-0 mt-0.5" data-lucide="moon"></i> Aim for 7-8 hours of uninterrupted sleep.</li>`;
        if (result.inputs.exercise < 3) html += `<li class="flex items-start gap-2 text-sm text-green-200"><i class="w-4 h-4 shrink-0 mt-0.5" data-lucide="activity"></i> Try to walk or do light cardio at least 3-4 days a week.</li>`;
        if (result.inputs.diet === 'Junk-heavy') html += `<li class="flex items-start gap-2 text-sm text-yellow-200"><i class="w-4 h-4 shrink-0 mt-0.5" data-lucide="coffee"></i> Switch junk food snacks to fruits, nuts, or healthy homemade Indian meals.</li>`;
        if (result.inputs.screen > 6) html += `<li class="flex items-start gap-2 text-sm text-purple-200"><i class="w-4 h-4 shrink-0 mt-0.5" data-lucide="monitor"></i> Implement a 20-20-20 rule to reduce screen time strain.</li>`;
        
        if(html === '<ul class="space-y-3 mt-4">') html += `<li class="text-sm text-green-300">Great job! You have amazing physical habits. Keep it up!</li>`;
        return html + '</ul>';
    }

    let riskColor = 'text-green-400';
    if(result.riskLevel === 'Moderate') riskColor = 'text-yellow-400';
    if(result.riskLevel === 'High') riskColor = 'text-red-400';

    return `
        <div class="space-y-6 block">
            ${createGlassCard(`
                <h3 class="font-bold text-gray-300 mb-6 flex items-center justify-between">
                    <span>Analysis Results</span>
                    <span class="text-xs font-normal px-3 py-1 bg-white/10 rounded-full border border-white/20">Goal: ${result.inputs.goal}</span>
                </h3>
                <div class="flex flex-col md:flex-row items-center gap-8 mb-6 pb-6 border-b border-glassBorder">
                    ${renderCircularProgress(result.score, 120, 'Health Score')}
                    <div class="flex-1 w-full grid grid-cols-2 gap-4">
                        <div class="bg-black/20 p-3 rounded-xl border border-glassBorder">
                            <span class="text-xs text-gray-400 uppercase tracking-wider block mb-1">BMI</span>
                            <span class="text-xl font-bold flex items-center justify-between">
                                ${result.bmi} 
                                <span class="text-xs px-2 py-0.5 rounded-full ${result.bmiCategory === 'Normal' ? 'bg-green-500/20 text-green-300' : 'bg-orange-500/20 text-orange-300'}">${result.bmiCategory}</span>
                            </span>
                        </div>
                        <div class="bg-black/20 p-3 rounded-xl border border-glassBorder">
                            <span class="text-xs text-gray-400 uppercase tracking-wider block mb-1">Risk Level</span>
                            <span class="text-xl font-bold flex items-center ${riskColor}">
                                ${result.riskLevel}
                            </span>
                        </div>
                        <div class="bg-black/20 p-3 rounded-xl border border-glassBorder">
                            <span class="text-xs text-gray-400 uppercase tracking-wider block mb-1">Hydration</span>
                            <span class="text-sm font-medium text-cyan-300">${result.hydrationStatus}</span>
                        </div>
                        <div class="bg-black/20 p-3 rounded-xl border border-glassBorder">
                            <span class="text-xs text-gray-400 uppercase tracking-wider block mb-1">Sleep Quality</span>
                            <span class="text-sm font-medium text-blue-300">${result.sleepQuality}</span>
                        </div>
                    </div>
                </div>

                <div>
                    <h4 class="font-bold text-sm uppercase tracking-wider text-gray-400">Personalized Insights</h4>
                    ${generateRecommendations()}
                </div>
            `, 'h-full flex flex-col min-h-[500px] border-softCyan/30 bg-softCyan/[0.02]')}
        </div>
    `;
}
