// Persistent database manager utilizing LocalStorage to save results and calculate statistics.

class TypingDatabase {
    constructor() {
        this.STORAGE_KEY = 'typing_practice_history_v1';
        this.history = this.loadHistory();
    }

    loadHistory() {
        try {
            const data = localStorage.getItem(this.STORAGE_KEY);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error('Failed to load typing practice history:', e);
            return [];
        }
    }

    saveHistory() {
        try {
            localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.history));
        } catch (e) {
            console.error('Failed to save typing practice history:', e);
        }
    }

    addRecord(record) {
        // Record structure:
        // {
        //   id: String (timestamp),
        //   timestamp: Number,
        //   wpm: Number,
        //   rawWpm: Number,
        //   accuracy: Number,
        //   time: Number, // duration of test in seconds
        //   mode: String, // 'time', 'words', 'custom'
        //   modeValue: String/Number, // e.g. 30 (seconds) or 50 (words)
        //   category: String, // 'code', 'standard', 'quotes'
        //   errors: Object, // { 'a': 3, 's': 1 }
        //   correct: Object // { 'a': 20, 's': 15 }
        // }
        
        const newRecord = {
            id: Date.now().toString(),
            timestamp: Date.now(),
            ...record
        };
        this.history.push(newRecord);
        this.saveHistory();
        return newRecord;
    }

    getHistory() {
        return this.history;
    }

    clearHistory() {
        this.history = [];
        this.saveHistory();
    }

    getStats() {
        if (this.history.length === 0) {
            return {
                totalTests: 0,
                avgWpm: 0,
                bestWpm: 0,
                bestWpmByMode: { time: 0, words: 0, haryana: 0, custom: 0 },
                avgAccuracy: 0,
                totalTime: 0,
                weakKeys: [],
                recentTrend: []
            };
        }

        let totalWpm = 0;
        let bestWpm = 0;
        let totalAccuracy = 0;
        let totalTime = 0;
        const errorCounts = {};
        const pressCounts = {};
        const substitutions = {};
        const bestWpmByMode = {
            time: 0,
            words: 0,
            haryana: 0,
            custom: 0
        };

        this.history.forEach(item => {
            totalWpm += item.wpm;
            totalAccuracy += item.accuracy;
            totalTime += item.time;
            if (item.wpm > bestWpm) {
                bestWpm = item.wpm;
            }

            const itemMode = item.mode || 'time';
            if (bestWpmByMode[itemMode] === undefined || item.wpm > bestWpmByMode[itemMode]) {
                bestWpmByMode[itemMode] = item.wpm;
            }

            // Aggregate error counts
            if (item.errors) {
                Object.keys(item.errors).forEach(key => {
                    errorCounts[key] = (errorCounts[key] || 0) + item.errors[key];
                });
            }

            // Aggregate correct / total counts to find ratio
            if (item.correct) {
                Object.keys(item.correct).forEach(key => {
                    pressCounts[key] = (pressCounts[key] || 0) + item.correct[key];
                });
            }
            if (item.errors) {
                Object.keys(item.errors).forEach(key => {
                    pressCounts[key] = (pressCounts[key] || 0) + item.errors[key];
                });
            }

            // Aggregate substitutions
            if (item.substitutions) {
                Object.keys(item.substitutions).forEach(expected => {
                    substitutions[expected] = substitutions[expected] || {};
                    Object.keys(item.substitutions[expected]).forEach(typed => {
                        substitutions[expected][typed] = (substitutions[expected][typed] || 0) + item.substitutions[expected][typed];
                    });
                });
            }
        });

        // Calculate key weakness score: errors / total presses (only for keys pressed at least 3 times in total)
        const weakKeys = Object.keys(pressCounts)
            .filter(key => pressCounts[key] >= 3 && key.length === 1 && /^[a-zA-Z0-9]$/.test(key))
            .map(key => {
                const errors = errorCounts[key] || 0;
                const total = pressCounts[key] || 1;
                const rate = errors / total;
                
                // Find most common substitution
                let commonSub = null;
                let maxSubCount = 0;
                const subs = substitutions[key];
                if (subs) {
                    Object.keys(subs).forEach(typed => {
                        if (subs[typed] > maxSubCount) {
                            maxSubCount = subs[typed];
                            commonSub = typed;
                        }
                    });
                }
                
                return { key, rate, errors, total, commonSub, maxSubCount };
            })
            .filter(item => item.errors > 0)
            .sort((a, b) => b.rate - a.rate || b.errors - a.errors)
            .slice(0, 5); // top 5 weakest keys

        // Get recent trend (last 10 tests)
        const recentTrend = this.history.slice(-10).map(item => ({
            wpm: Math.round(item.wpm),
            accuracy: Math.round(item.accuracy),
            date: new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }));

        return {
            totalTests: this.history.length,
            avgWpm: Math.round(totalWpm / this.history.length),
            bestWpm: Math.round(bestWpm),
            bestWpmByMode: {
                time: Math.round(bestWpmByMode.time),
                words: Math.round(bestWpmByMode.words),
                haryana: Math.round(bestWpmByMode.haryana),
                custom: Math.round(bestWpmByMode.custom)
            },
            avgAccuracy: Math.round(totalAccuracy / this.history.length),
            totalTime: Math.round(totalTime), // in seconds
            weakKeys,
            recentTrend
        };
    }
}

// Export database class globally
window.typingDb = new TypingDatabase();
