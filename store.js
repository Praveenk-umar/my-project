// js/store.js
export const store = {
    data: {
        profile: {
            role: null, // 'Student', 'Working Professional', 'General User'
        },
        body: null, // Result of body analysis
        mind: null, // Result of mind analysis
        checkIns: [], // Array of daily check-ins
        habits: [] // Array of active habits from the 7-day plan
    },
    
    init() {
        const saved = localStorage.getItem('mindsync_data');
        if (saved) {
            try {
                this.data = { ...this.data, ...JSON.parse(saved) };
            } catch(e) { console.error("Could not parse store"); }
        }
    },

    save() {
        localStorage.setItem('mindsync_data', JSON.stringify(this.data));
    },

    updateProfile(role) {
        this.data.profile.role = role;
        this.save();
    },

    setBodyResult(result) {
        this.data.body = result;
        // Generate recovery plan habits based on new body/mind results
        this.generateHabits();
        this.save();
    },

    setMindResult(result) {
        this.data.mind = result;
        // Generate recovery plan habits based on new body/mind results
        this.generateHabits();
        this.save();
    },
    
    addCheckIn(checkIn) {
        this.data.checkIns.push({ ...checkIn, date: new Date().toISOString() });
        this.save();
    },
    
    toggleHabit(id) {
        const habit = this.data.habits.find(h => h.id === id);
        if (habit) {
            habit.completed = !habit.completed;
            this.save();
        }
    },
    
    generateHabits() {
        const habits = [
            { id: 1, title: 'Drink 2.5L water', completed: false, category: 'body' },
            { id: 2, title: 'Sleep before 11 PM', completed: false, category: 'body' },
            { id: 3, title: 'Walk 20 minutes', completed: false, category: 'body' },
            { id: 4, title: 'Avoid phone 30 mins before bed', completed: false, category: 'mind' },
            { id: 5, title: '5 minutes deep breathing', completed: false, category: 'mind' }
        ];
        
        // Customize based on store.data.body and store.data.mind
        if (this.data.body && this.data.body.hydrationStatus === 'Low') {
            habits.push({ id: 6, title: 'Drink a glass of water upon waking', completed: false, category: 'body' });
        }
        if (this.data.mind && this.data.mind.stressLevel === 'High') {
            habits.push({ id: 7, title: '10 min mindfulness meditation', completed: false, category: 'mind' });
        }
        
        this.data.habits = habits;
    },
    
    clear() {
        localStorage.removeItem('mindsync_data');
        this.data = { profile: { role: null }, body: null, mind: null, checkIns: [], habits: [] };
    }
};

store.init();
