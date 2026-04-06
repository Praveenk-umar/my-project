// js/app.js
import { store } from './store.js';
import { replaceIcons } from './ui.js';
import { setupSidebarListeners, renderSidebar } from './views/shared.js';
import LandingView from './views/landing.js';
import OnboardingView from './views/onboarding.js';
import DashboardView from './views/dashboard.js';
import BodyAnalyzerView from './views/bodyAnalyzer.js';
import MindAnalyzerView from './views/mindAnalyzer.js';
import ReportView from './views/report.js';
import RiskView from './views/riskPredictor.js';
import RecoveryView from './views/recoveryPlan.js';
import TrackerView from './views/tracker.js';
import AboutView from './views/about.js';

class App {
    constructor() {
        this.root = document.getElementById('app');
        this.currentRoute = '';
        this.init();
    }

    init() {
        // Simple Hash Router
        window.addEventListener('hashchange', () => this.navigate(window.location.hash));
        
        // Check if there's no hash, go to #landing
        if (!window.location.hash) {
            this.navigate('#landing');
        } else {
            this.navigate(window.location.hash);
        }
    }

    navigate(hash) {
        this.currentRoute = hash.replace('#', '') || 'landing';
        this.render();
    }

    render() {
        // Define routes
        const routes = {
            'landing': LandingView,
            'onboarding': OnboardingView,
            'dashboard': DashboardView,
            'body': BodyAnalyzerView,
            'mind': MindAnalyzerView,
            'report': ReportView,
            'risk': RiskView,
            'recovery': RecoveryView,
            'tracker': TrackerView,
            'about': AboutView
        };

        const view = routes[this.currentRoute] || LandingView;

        // If it's landing or onboarding, don't show the dashboard shell
        if (this.currentRoute === 'landing' || this.currentRoute === 'onboarding') {
            this.root.innerHTML = view();
        } else {
            // Check if profile exists; if not, redirect to onboarding
            if (!store.data.profile.role) {
                window.location.hash = '#onboarding';
                return;
            }

            // Render Dashboard Layout wrapper
            this.root.innerHTML = `
                <div class="flex h-screen overflow-hidden animate-enter">
                    ${renderSidebar(this.currentRoute)}
                    <div class="flex-1 flex flex-col h-full overflow-y-auto w-full">
                        <header class="h-16 border-b border-glassBorder glass-panel flex items-center justify-between px-6 shrink-0 z-10 w-full relative">
                            <h2 class="text-xl font-medium tracking-tight">MindSync Dashboard</h2>
                            <div class="flex items-center gap-4">
                                <span class="bg-purpleAccent/20 text-purple-300 font-medium px-4 py-1.5 rounded-full text-sm flex items-center gap-2">
                                    <i data-lucide="user"></i> ${store.data.profile.role}
                                </span>
                            </div>
                        </header>
                        <main class="flex-1 overflow-x-hidden overflow-y-auto p-4 md:p-8 w-full select-text max-w-7xl mx-auto">
                            ${view()}
                        </main>
                    </div>
                </div>
            `;
            setupSidebarListeners();
        }

        // Fire any mounted logic on components
        if (view.mounted) {
            setTimeout(view.mounted, 0); // push to next tick to ensure DOM is ready
        }

        // Replace Lucide icons
        replaceIcons(this.root);
    }
}

// Start app
const app = new App();
window.app = app; // For easy debugging
