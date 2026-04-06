// js/views/onboarding.js
import { store } from '../store.js';

export default function OnboardingView() {
    return `
        <div class="min-h-screen flex items-center justify-center p-4 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCI+PGNpcmNsZSBjeD0iMjAiIGN5PSIyMCIgcj0iMSIgZmlsbD0icmdiYSgyNTUsIDI1NSwgMjU1LCAwLjA1KSIvPjwvc3ZnPg==')] animate-enter">
            <div class="max-w-4xl w-full glass-card p-10 md:p-16 relative overflow-hidden group hover:shadow-[0_0_80px_rgba(34,211,238,0.15)] transition-all">
                <div class="absolute -top-[50%] -right-[50%] w-full h-full bg-softCyan opacity-10 blur-[120px] rounded-full mix-blend-screen pointer-events-none"></div>
                <div class="absolute -bottom-[50%] -left-[50%] w-full h-full bg-purpleAccent opacity-10 blur-[120px] rounded-full mix-blend-screen pointer-events-none"></div>

                <div class="text-center mb-12 relative z-10">
                    <h2 class="text-4xl md:text-5xl font-bold mb-4 tracking-tight drop-shadow-md pb-2">Welcome to MindSync</h2>
                    <p class="text-lg text-blue-200/80 max-w-lg mx-auto font-light">
                        Select your current profile to begin a personalized wellness journey tailor-made for your lifestyle.
                    </p>
                </div>

                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                    <!-- Student -->
                    <button class="role-select flex flex-col items-center p-8 glass-panel border border-glassBorder rounded-2xl hover:bg-white/10 hover:border-softCyan/50 transition-all duration-300 transform hover:-translate-y-2 group shadow-xl h-full outline-none focus:ring-2 focus:ring-softCyan" data-role="Student">
                        <div class="w-20 h-20 rounded-full bg-gradient-to-br from-blue-500/20 to-cyan-400/20 flex items-center justify-center mb-6 border border-cyan-400/30 group-hover:shadow-[0_0_30px_rgba(34,211,238,0.4)] transition-all">
                            <i data-lucide="book-open" class="w-10 h-10 text-cyan-300"></i>
                        </div>
                        <h3 class="text-2xl font-bold mb-3 tracking-wide">Student</h3>
                        <p class="text-sm text-gray-400 font-light flex-grow">Focus on academic stress, screen time, study habits, and sleep recovery.</p>
                        <i data-lucide="arrow-right" class="mt-6 w-5 h-5 text-gray-500 group-hover:text-cyan-300 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300"></i>
                    </button>

                    <!-- Professional -->
                    <button class="role-select flex flex-col items-center p-8 glass-panel border border-glassBorder rounded-2xl hover:bg-white/10 hover:border-purpleAccent/50 transition-all duration-300 transform hover:-translate-y-2 group shadow-xl h-full outline-none focus:ring-2 focus:ring-purpleAccent" data-role="Working Professional">
                        <div class="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500/20 to-pink-500/20 flex items-center justify-center mb-6 border border-purple-400/30 group-hover:shadow-[0_0_30px_rgba(168,85,247,0.4)] transition-all">
                            <i data-lucide="briefcase" class="w-10 h-10 text-purple-300"></i>
                        </div>
                        <h3 class="text-2xl font-bold mb-3 tracking-wide">Professional</h3>
                        <p class="text-sm text-gray-400 font-light flex-grow">Analyze burnout, sedentary lifestyle risks, eye strain, and work-life balance.</p>
                        <i data-lucide="arrow-right" class="mt-6 w-5 h-5 text-gray-500 group-hover:text-purple-300 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300"></i>
                    </button>

                    <!-- General -->
                    <button class="role-select flex flex-col items-center p-8 glass-panel border border-glassBorder rounded-2xl hover:bg-white/10 hover:border-green-400/50 transition-all duration-300 transform hover:-translate-y-2 group shadow-xl h-full outline-none focus:ring-2 focus:ring-green-400" data-role="General User">
                        <div class="w-20 h-20 rounded-full bg-gradient-to-br from-green-500/20 to-emerald-400/20 flex items-center justify-center mb-6 border border-green-400/30 group-hover:shadow-[0_0_30px_rgba(52,211,153,0.4)] transition-all">
                            <i data-lucide="user" class="w-10 h-10 text-emerald-300"></i>
                        </div>
                        <h3 class="text-2xl font-bold mb-3 tracking-wide">General</h3>
                        <p class="text-sm text-gray-400 font-light flex-grow">Overall health, daily habits, weight management, and mental wellness tracking.</p>
                        <i data-lucide="arrow-right" class="mt-6 w-5 h-5 text-gray-500 group-hover:text-emerald-300 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all duration-300"></i>
                    </button>
                </div>
            </div>
        </div>
    `;
}

// Attach event listeners after render
OnboardingView.mounted = () => {
    document.querySelectorAll('.role-select').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const role = e.currentTarget.dataset.role;
            store.updateProfile(role);
            window.location.hash = '#dashboard';
        });
    });
};
