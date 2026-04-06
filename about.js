// js/views/about.js
import { createGlassCard } from '../ui.js';

export default function AboutView() {
    return `
        <div class="animate-enter pb-10 max-w-4xl mx-auto">
            <div class="mb-10 text-center">
                <div class="inline-flex items-center justify-center p-4 bg-gradient-to-br from-softCyan to-purpleAccent rounded-2xl mb-6 shadow-[0_0_30px_rgba(34,211,238,0.4)]">
                    <i data-lucide="zap" class="w-10 h-10 text-deepBlue"></i>
                </div>
                <h1 class="text-4xl font-bold tracking-tight mb-4 text-transparent bg-clip-text bg-gradient-to-r from-softCyan to-purpleAccent">About MindSync</h1>
                <p class="text-gray-400 text-lg">A modern, AI-powered health and wellness dashboard designed to bring clarity to your physical and mental state.</p>
            </div>

            <div class="space-y-8">
                <!-- Project Overview -->
                ${createGlassCard(`
                    <h2 class="text-2xl font-bold mb-4 flex items-center gap-2 text-white"><i data-lucide="info" class="text-blue-400"></i> Project Overview</h2>
                    <p class="text-gray-300 leading-relaxed font-light">
                        MindSync was built with a vision to combine separate health components—physical tracking and mental wellness—into a unified, premium digital experience. This app serves as a high-fidelity prototype demonstrating how modern web technologies can create compelling, data-driven wellness guidance without feeling clinical or overwhelming.
                    </p>
                `, 'border-blue-500/30')}

                <!-- Features -->
                ${createGlassCard(`
                    <h2 class="text-2xl font-bold mb-6 flex items-center gap-2 text-white"><i data-lucide="star" class="text-yellow-400"></i> Core Features</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div class="bg-black/20 p-4 rounded-xl border border-glassBorder flex items-start gap-4">
                            <i data-lucide="activity" class="text-softCyan mt-1 shrink-0"></i>
                            <div>
                                <h4 class="font-bold text-gray-200">Body Health Engine</h4>
                                <p class="text-sm text-gray-400 mt-1">Calculates BMI, evaluates risks, and scores physical inputs.</p>
                            </div>
                        </div>
                        <div class="bg-black/20 p-4 rounded-xl border border-glassBorder flex items-start gap-4">
                            <i data-lucide="brain" class="text-purpleAccent mt-1 shrink-0"></i>
                            <div>
                                <h4 class="font-bold text-gray-200">Mind Wellness Survey</h4>
                                <p class="text-sm text-gray-400 mt-1">Psychological self-assessment tracking stress, focus, and burnout.</p>
                            </div>
                        </div>
                        <div class="bg-black/20 p-4 rounded-xl border border-glassBorder flex items-start gap-4">
                            <i data-lucide="trending-down" class="text-red-400 mt-1 shrink-0"></i>
                            <div>
                                <h4 class="font-bold text-gray-200">Future Risk Predictor</h4>
                                <p class="text-sm text-gray-400 mt-1">Projects 3-6 month habit trajectories into tangible wellness outomes.</p>
                            </div>
                        </div>
                        <div class="bg-black/20 p-4 rounded-xl border border-glassBorder flex items-start gap-4">
                            <i data-lucide="calendar" class="text-green-400 mt-1 shrink-0"></i>
                            <div>
                                <h4 class="font-bold text-gray-200">7-Day Recovery Checklists</h4>
                                <p class="text-sm text-gray-400 mt-1">Actionable habit tracking tailored specifically to analysis results.</p>
                            </div>
                        </div>
                    </div>
                `, 'border-yellow-500/30')}

                <!-- Future Scope -->
                ${createGlassCard(`
                    <h2 class="text-2xl font-bold mb-4 flex items-center gap-2 text-white"><i data-lucide="rocket" class="text-purple-400"></i> Future Scope</h2>
                    <ul class="space-y-3 text-gray-300">
                        <li class="flex items-center gap-3"><i data-lucide="arrow-right" class="text-purple-400 w-4 h-4"></i> Integration with wearable devices (Apple Health, Fitbit).</li>
                        <li class="flex items-center gap-3"><i data-lucide="arrow-right" class="text-purple-400 w-4 h-4"></i> Real-time AI chat assistant for immediate wellness coaching.</li>
                        <li class="flex items-center gap-3"><i data-lucide="arrow-right" class="text-purple-400 w-4 h-4"></i> Community challenges and leaderboard systems.</li>
                        <li class="flex items-center gap-3"><i data-lucide="arrow-right" class="text-purple-400 w-4 h-4"></i> Full backend data persistence with encrypted cloud sync.</li>
                    </ul>
                `, 'border-purple-500/30 bg-purpleAccent/[0.02]')}
            </div>
            
            <div class="text-center mt-12 text-sm text-gray-500 font-medium tracking-wide">
                DESIGNED FOR EXCELLENCE • NOT A MEDICAL DIAGNOSIS
            </div>
        </div>
    `;
}
