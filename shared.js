// js/views/shared.js
export function renderSidebar(currentRoute) {
    const navItems = [
        { route: 'dashboard', icon: 'home', label: 'Home' },
        { route: 'body', icon: 'activity', label: 'Body Analysis' },
        { route: 'mind', icon: 'brain', label: 'Mind Analysis' },
        { route: 'report', icon: 'file-text', label: 'Wellness Report' },
        { route: 'risk', icon: 'trending-down', label: 'Risk Predictor' },
        { route: 'recovery', icon: 'calendar', label: '7-Day Plan' },
        { route: 'tracker', icon: 'bar-chart-2', label: 'Progress Tracker' },
        { route: 'about', icon: 'info', label: 'About Project' },
    ];

    const navLinks = navItems.map(item => {
        const isActive = currentRoute === item.route;
        return `
            <a href="#${item.route}" class="${isActive ? 'bg-white/10 text-white border-l-4 border-softCyan' : 'text-gray-400 hover:bg-white/5 hover:text-white border-l-4 border-transparent'} flex items-center px-6 py-3 transition-colors group relative">
                <i data-lucide="${item.icon}" class="w-5 h-5 mr-4 ${isActive ? 'text-softCyan' : 'group-hover:text-softCyan'}"></i>
                <span class="font-medium tracking-wide">${item.label}</span>
                ${isActive ? '<div class="absolute inset-0 bg-gradient-to-r from-softCyan/10 to-transparent pointer-events-none"></div>' : ''}
            </a>
        `;
    }).join('');

    return `
        <div class="w-64 glass-panel border-r border-glassBorder flex flex-col shrink-0 z-20 h-full relative">
            <div class="h-16 flex items-center px-6 border-b border-glassBorder shrink-0 bg-black/20">
                <div class="w-8 h-8 rounded-lg bg-gradient-to-br from-softCyan to-purpleAccent flex items-center justify-center mr-3 shadow-lg shadow-softCyan/20">
                    <i data-lucide="zap" class="w-5 h-5 text-deepBlue"></i>
                </div>
                <h1 class="text-xl font-bold font-sans tracking-tight text-white">MindSync.</h1>
            </div>
            
            <nav class="flex-1 overflow-y-auto py-6 space-y-1">
                ${navLinks}
            </nav>
            
            <div class="p-6 border-t border-glassBorder shrink-0 bg-black/10">
                <a href="#landing" class="flex items-center text-gray-400 hover:text-white transition-colors group cursor-pointer" id="logout-btn">
                    <i data-lucide="log-out" class="w-5 h-5 mr-3 group-hover:text-red-400 transition-colors"></i>
                    <span class="font-medium group-hover:text-red-400 transition-colors">Exit App</span>
                </a>
            </div>
        </div>
    `;
}

export function setupSidebarListeners() {
    const logoutBtn = document.getElementById('logout-btn');
    if (logoutBtn) {
        logoutBtn.addEventListener('click', () => {
             // Let the anchor tag do its thing
        });
    }
}
