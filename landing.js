// js/views/landing.js
import { store } from '../store.js';

export default function LandingView() {
    // Check if user already registered, if so directly to dashboard? 
    // Actually letting them be on landing is fine.
    
    return `
        <div class="min-h-screen flex flex-col pt-16 animate-enter">
            <!-- Navigation -->
            <nav class="fixed top-0 w-full glass-panel h-16 sm:h-20 flex items-center justify-between px-8 sm:px-16 z-50">
                <div class="flex items-center gap-3">
                    <div class="w-10 h-10 rounded-xl bg-gradient-to-br from-softCyan to-purpleAccent flex items-center justify-center shadow-[0_0_20px_rgba(34,211,238,0.4)]">
                        <i data-lucide="zap" class="w-6 h-6 text-deepBlue"></i>
                    </div>
                    <span class="text-2xl font-bold font-sans tracking-tight">MindSync.</span>
                </div>
                <div>
                    <a href="#onboarding" class="bg-white/10 hover:bg-white/20 text-white px-6 py-2.5 rounded-full font-medium transition-all mr-4 glass-panel inline-block border border-white/20">Login</a>
                    <a href="#onboarding" class="bg-gradient-to-r from-softCyan to-purpleAccent hover:opacity-90 text-deepBlue px-7 py-2.5 rounded-full font-bold transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)] inline-block">Start Analysis</a>
                </div>
            </nav>

            <!-- Hero Section -->
            <main class="flex-1 flex flex-col items-center justify-center px-4 mt-20 text-center relative max-w-5xl mx-auto w-full">
                <!-- Floating Icons -->
                <div class="absolute inset-0 pointer-events-none opacity-20">
                    <i data-lucide="activity" class="absolute top-[20%] left-[10%] w-12 h-12 text-softCyan animate-pulse-slow"></i>
                    <i data-lucide="brain" class="absolute top-[30%] right-[15%] w-16 h-16 text-purpleAccent animate-pulse-slow" style="animation-delay: 1s;"></i>
                    <i data-lucide="heart" class="absolute bottom-[20%] left-[20%] w-14 h-14 text-pink-400 animate-pulse-slow" style="animation-delay: 0.5s;"></i>
                    <i data-lucide="zap" class="absolute bottom-[30%] right-[10%] w-10 h-10 text-yellow-400 animate-pulse-slow" style="animation-delay: 1.5s;"></i>
                </div>
                
                <span class="px-5 py-2 rounded-full glass-panel border border-softCyan/30 text-softCyan text-sm font-semibold tracking-wide uppercase mb-8 shadow-[0_0_15px_rgba(34,211,238,0.2)] flex items-center gap-2">
                    <span class="w-2 h-2 rounded-full bg-softCyan animate-pulse"></span>
                    AI-Powered Wellness
                </span>

                <h1 class="text-6xl sm:text-7xl lg:text-8xl font-black mb-6 leading-[1.1] tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white via-blue-100 to-purple-200 drop-shadow-lg">
                    Understand Your Mind.<br />
                    <span class="text-transparent bg-clip-text bg-gradient-to-r from-softCyan to-blue-400">Improve Your Body.</span><br />
                    Transform Your Life.
                </h1>

                <p class="text-xl sm:text-2xl text-blue-100/70 max-w-3xl mb-12 font-light leading-relaxed">
                    A smart wellness platform that analyzes your physical health and mental state, providing personalized insights, recovery plans, and future risk predictions.
                </p>

                <div class="flex flex-col sm:flex-row gap-6 w-full sm:w-auto mt-4 z-10">
                    <a href="#onboarding" class="bg-gradient-to-r from-softCyan to-purpleAccent px-10 py-5 rounded-2xl font-bold text-lg text-deepBlue transition-all transform hover:scale-105 shadow-[0_0_40px_rgba(168,85,247,0.5)] flex items-center justify-center gap-3">
                        Start Full Analysis <i data-lucide="arrow-right"></i>
                    </a>
                </div>
            </main>
            
            <footer class="mt-auto py-8 text-center text-gray-500 text-sm glass-panel w-full">
               <p>© 2026 MindSync. A complete wellness ecosystem.</p>
               <p class="mt-2 text-xs">This is a wellness guidance tool, not a medical diagnosis system.</p>
            </footer>
        </div>
    `;
}
