// js/views/dashboard.js
import { store } from '../store.js';
import { createGlassCard, renderCircularProgress } from '../ui.js';

export default function DashboardView() {
    const { body, mind, profile, habits } = store.data;
    
    // Calculate overall score if both exist
    let overallScore = 0;
    if (body && mind) {
        overallScore = (body.score + mind.score) / 2;
    }

    const greeting = getGreeting();

    return `
        <div class="animate-enter max-w-5xl mx-auto pb-10">
            <!-- Header section -->
            <div class="mb-8">
                <h1 class="text-3xl font-bold tracking-tight mb-2">Good ${greeting}!</h1>
                <p class="text-gray-400">Here's your wellness overview as a <span class="text-softCyan">${profile.role}</span>.</p>
            </div>

            <!-- Main Stats Grid -->
            <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                
                <!-- Overall Score Card -->
                ${createGlassCard(`
                    <div class="flex items-center justify-between mb-4">
                        <h3 class="font-medium text-gray-300">Overall Wellness</h3>
                        <i data-lucide="activity" class="text-softCyan"></i>
                    </div>
                    <div class="flex justify-center my-6">
                        ${overallScore > 0 ? renderCircularProgress(overallScore, 140, 'Total Score') : `
                            <div class="text-center text-gray-500 py-6">
                                <i data-lucide="pie-chart" class="w-12 h-12 mx-auto mb-2 opacity-50"></i>
                                <p class="text-sm">Complete both analysis<br>to see score</p>
                            </div>
                        `}
                    </div>
                `, 'col-span-1 md:col-span-1 border-softCyan/20')}

                <!-- Status Cards -->
                <div class="col-span-1 md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-6">
                    ${createGlassCard(`
                        <div class="flex justify-between items-start mb-2">
                            <div class="p-2 bg-blue-500/20 rounded-lg text-blue-400"><i data-lucide="user"></i></div>
                            ${body ? `<span class="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full font-medium">Analyzed</span>` : `<span class="bg-orange-500/20 text-orange-400 text-xs px-2 py-1 rounded-full font-medium">Pending</span>`}
                        </div>
                        <h3 class="text-xl font-bold mt-4 mb-1">Body Health</h3>
                        <p class="text-sm text-gray-400 mb-6">Physical metrics, hydration, and fitness</p>
                        ${body 
                            ? `<div class="text-3xl font-black text-blue-400">${body.score}<span class="text-lg font-normal text-gray-500">/100</span></div>`
                            : `<a href="#body" class="inline-block text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors text-white mt-auto">Start Body Analysis <i data-lucide="arrow-right" class="inline w-4 h-4"></i></a>`
                        }
                    `)}

                    ${createGlassCard(`
                        <div class="flex justify-between items-start mb-2">
                            <div class="p-2 bg-purple-500/20 rounded-lg text-purple-400"><i data-lucide="brain"></i></div>
                            ${mind ? `<span class="bg-green-500/20 text-green-400 text-xs px-2 py-1 rounded-full font-medium">Analyzed</span>` : `<span class="bg-orange-500/20 text-orange-400 text-xs px-2 py-1 rounded-full font-medium">Pending</span>`}
                        </div>
                        <h3 class="text-xl font-bold mt-4 mb-1">Mind Health</h3>
                        <p class="text-sm text-gray-400 mb-6">Mental focus, stress, and mood tracking</p>
                        ${mind 
                            ? `<div class="text-3xl font-black text-purple-400">${mind.score}<span class="text-lg font-normal text-gray-500">/100</span></div>`
                            : `<a href="#mind" class="inline-block text-sm bg-white/10 hover:bg-white/20 px-4 py-2 rounded-lg transition-colors text-white mt-auto">Start Mind Analysis <i data-lucide="arrow-right" class="inline w-4 h-4"></i></a>`
                        }
                    `)}
                </div>
            </div>

            <!-- Smart Insights -->
            <div class="mb-8">
                <h2 class="text-xl font-bold mb-4 flex items-center gap-2"><i data-lucide="zap" class="text-yellow-400"></i> Smart Insights</h2>
                ${getSmartInsights(body, mind)}
            </div>
            
            <!-- Quick Actions Grid -->
            <h2 class="text-xl font-bold mb-4">Quick Actions</h2>
            <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                <a href="#report" class="glass-panel p-4 rounded-xl hover:bg-white/5 transition-colors text-center group border border-glassBorder">
                    <i data-lucide="file-text" class="w-8 h-8 mx-auto mb-2 text-gray-400 group-hover:text-white transition-colors"></i>
                    <span class="text-sm font-medium">Full Report</span>
                </a>
                <a href="#recovery" class="glass-panel p-4 rounded-xl hover:bg-white/5 transition-colors text-center group border border-glassBorder">
                    <i data-lucide="calendar" class="w-8 h-8 mx-auto mb-2 text-gray-400 group-hover:text-white transition-colors"></i>
                    <span class="text-sm font-medium">7-Day Plan</span>
                </a>
                <a href="#tracker" class="glass-panel p-4 rounded-xl hover:bg-white/5 transition-colors text-center group border border-glassBorder">
                    <i data-lucide="check-circle" class="w-8 h-8 mx-auto mb-2 text-gray-400 group-hover:text-white transition-colors"></i>
                    <span class="text-sm font-medium">Log Check-in</span>
                </a>
                <a href="#risk" class="glass-panel p-4 rounded-xl hover:bg-white/5 transition-colors text-center group border border-glassBorder">
                    <i data-lucide="trending-down" class="w-8 h-8 mx-auto mb-2 text-gray-400 group-hover:text-white transition-colors"></i>
                    <span class="text-sm font-medium">Risk Predictor</span>
                </a>
            </div>
        </div>
    `;
}

function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) return 'Morning';
    if (hour < 18) return 'Afternoon';
    return 'Evening';
}

function getSmartInsights(body, mind) {
    if (!body && !mind) {
        return createGlassCard(`
            <div class="flex items-start gap-4 text-gray-400">
                <i data-lucide="info" class="w-6 h-6 shrink-0 mt-1"></i>
                <p>Complete your body and mind analysis to unlock personalized AI driven insights about your health.</p>
            </div>
        `);
    }

    let insightsHTML = '';

    if (body && body.sleep < 7 && mind && mind.stressLevel === 'High') {
        insightsHTML += `
            <div class="flex items-start gap-4 mb-3 p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                <i data-lucide="alert-circle" class="text-orange-400 w-5 h-5 shrink-0"></i>
                <p class="text-sm text-orange-100">Your low sleep (< 7 hrs) appears strongly connected to your high stress levels. Prioritizing rest is critical for your recovery.</p>
            </div>
        `;
    } else if (body && body.sleep < 7) {
        insightsHTML += `
            <div class="flex items-start gap-4 mb-3 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                <i data-lucide="moon" class="text-blue-400 w-5 h-5 shrink-0"></i>
                <p class="text-sm text-blue-100">You're getting less than the recommended 7 hours of sleep. This can negatively impact your daily energy.</p>
            </div>
        `;
    }

    if (body && body.water < 2) {
        insightsHTML += `
            <div class="flex items-start gap-4 mb-3 p-3 bg-cyan-500/10 border border-cyan-500/20 rounded-lg">
                <i data-lucide="droplet" class="text-cyan-400 w-5 h-5 shrink-0"></i>
                <p class="text-sm text-cyan-100">Your hydration is below the ideal range. Aim to drink at least 2.5L of water today.</p>
            </div>
        `;
    }
    
    if (mind && mind.stressLevel === 'Low' && body && body.score > 70) {
         insightsHTML += `
            <div class="flex items-start gap-4 mb-3 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                <i data-lucide="check-circle" class="text-green-400 w-5 h-5 shrink-0"></i>
                <p class="text-sm text-green-100">Your lifestyle and mental wellness are currently very balanced. Great job maintaining this consistency!</p>
            </div>
        `;
    }

    if (!insightsHTML) {
        insightsHTML = `
            <div class="flex items-start gap-4">
                 <i data-lucide="zap" class="text-yellow-400 w-5 h-5 shrink-0"></i>
                 <p class="text-sm text-gray-300">Small habits create big health changes. Consistency matters more than perfection.</p>
            </div>
        `;
    }

    return createGlassCard(insightsHTML);
}
