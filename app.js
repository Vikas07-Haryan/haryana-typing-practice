// Core Typing Practice Game Engine

// Word Databases
const WORD_BANKS = {
    english: [
        "the", "be", "to", "of", "and", "a", "in", "that", "have", "it", "for", "not", "on", "with", 
        "he", "as", "you", "do", "at", "this", "but", "his", "by", "from", "they", "we", "say", "her", 
        "she", "or", "an", "will", "my", "one", "all", "would", "there", "their", "what", "so", "up", 
        "out", "if", "about", "who", "get", "which", "go", "me", "when", "make", "can", "like", "time", 
        "no", "just", "him", "know", "take", "people", "into", "year", "your", "good", "some", "could", 
        "them", "see", "other", "than", "then", "now", "look", "only", "come", "its", "over", "think", 
        "also", "back", "after", "use", "two", "how", "our", "work", "first", "well", "way", "even", 
        "new", "want", "because", "any", "these", "give", "day", "most", "us", "are", "was", "were"
    ],
    tech: [
        "software", "hardware", "network", "server", "database", "frontend", "backend", "cloud", 
        "security", "encryption", "compiler", "algorithm", "protocol", "interface", "developer", 
        "computer", "technology", "processor", "memory", "storage", "internet", "firewall", "router", 
        "framework", "library", "component", "application", "terminal", "console", "deployment", 
        "responsive", "variable", "function", "parameter", "object", "recursion", "asynchronous", 
        "debugging", "repository", "version", "commit", "deployment", "virtualization", "container", 
        "kubernetes", "docker", "microservices", "authentication", "authorization", "middleware"
    ],
    code: [
        "const", "let", "function", "return", "import", "export", "class", "extends", "async", 
        "await", "try", "catch", "finally", "throw", "new", "this", "super", "typeof", "instanceof",
        "console.log", "document.getElementById", "addEventListener", "setTimeout", "setInterval",
        "Promise.resolve", "JSON.stringify", "JSON.parse", "localStorage.setItem", "localStorage.getItem",
        "window.addEventListener", "document.querySelector", "Array.prototype.map", "Array.prototype.filter",
        "Object.keys", "Math.random", "Math.floor", "document.createElement", "innerHTML", "style.display"
    ]
};

const HARYANA_LEGAL = [
    "The appellant has filed this criminal appeal against the judgment and final order passed by the High Court of Punjab and Haryana at Chandigarh. The respondent was accused of committing offences punishable under Sections 302 and 34 of the Indian Penal Code, 1860. The prosecution case is primarily based on the eye-witness account of the complainant. Having heard the learned counsel for the parties and having perused the records of the courts below, we find no merit in this appeal and proceed to dismiss the same accordingly.",
    "The question of law that arises for consideration in this civil appeal is whether the High Court was justified in setting aside the concurrent findings of fact recorded by the trial court and the first appellate court. The plaintiff filed a suit for declaration of title and permanent injunction. The defendant contested the suit on the ground of adverse possession. It is settled law that a second appeal can be entertained by the High Court under Section 100 of the Code of Civil Procedure, 1908, only on a substantial question of law.",
    "In a criminal trial, the burden of proving the guilt of the accused beyond reasonable doubt is always on the prosecution. The presumption of innocence is a fundamental human right. The Court must examine the evidence on record with care and caution. The testimony of an injured witness carries great weight and cannot be brushed aside unless there are material contradictions in the deposition. The prosecution must establish a complete chain of circumstances pointing to the guilt of the accused.",
    "The present writ petition under Article 226 of the Constitution of India has been filed seeking a writ of mandamus directing the respondents to release the retirement benefits of the petitioner. The petitioner retired from service after serving for thirty years. The respondents have withheld the gratuity on the ground of pending departmental inquiry. It is settled law that retirement benefits are not a bounty but are hard-earned rights of an employee, and they cannot be withheld without authority of law.",
    "This appeal arises out of a claim petition filed under Section 166 of the Motor Vehicles Act, 1988, seeking compensation for the death of the deceased in a road traffic accident. The Tribunal awarded a sum of five lakh rupees with interest at six percent per annum. The appellants seek enhancement of compensation on the ground that the Tribunal failed to consider future prospects of the deceased. We find that the Tribunal erred in calculating the dependency and therefore enhance the compensation.",
    "The High Court has held that the testimony of the doctor who conducted the post-mortem examination cannot be disregarded merely because the report was not signed by a second medical officer. The medical evidence corroborates the oral testimony of the eye-witnesses. In such circumstances, the minor discrepancies in the statements of the prosecution witnesses do not affect the core of the prosecution case, and the conviction of the accused is upheld.",
    "This civil appeal is directed against the judgment of the High Court wherein the Court allowed the partition suit filed by the respondent. The property in question was ancestral property, and under the Hindu Succession Act, 1956, as amended in 2005, the daughters have equal coparcenary rights in the ancestral property. The appellant's contention that the partition deed was executed prior to the amendment is not supported by any cogent evidence on record.",
    "In this matter, the petition under Section 482 of the Code of Criminal Procedure, 1973, was filed seeking quashing of the first information report registered for the offences of cheating and criminal breach of trust. It is well settled that the power under Section 482 should be exercised sparingly and with circumspection. We find that the dispute between the parties is purely civil in nature, and criminal proceedings have been initiated to pressure the petitioner. The first information report is hereby quashed.",
    "The issue before us is whether the termination of the services of the workman was in violation of Section 25F of the Industrial Disputes Act, 1947. The workman has worked continuously for more than two hundred and forty days in the preceding twelve months. The management failed to prove that a notice was served or retrenchment compensation was paid to the workman. The order of reinstatement with fifty percent back wages passed by the Labour Court is therefore justified and requires no interference.",
    "The appellant has challenged the order of the High Court dismissing the petition under Section 34 of the Arbitration and Conciliation Act, 1996. It is settled law that a court cannot re-appreciate evidence in an appeal against an arbitral award. An arbitral award can be set aside only if it is patently illegal or against the public policy of India. We find that the Arbitral Tribunal has given a reasoned award, and no ground for interference has been made out by the appellant."
];

const HARYANA_GENERAL = [
    "The role of technology in modern judicial systems cannot be understated. From electronic filing to virtual hearings, digital tools have transformed how courts function across the country. Video conferencing has enabled litigants and advocates to participate in proceedings from remote locations, saving time and resources. However, we must address the challenges of the digital divide to ensure that technology becomes an instrument of inclusion rather than exclusion in our justice system.",
    "India is a land of rich cultural heritage and diversity. For centuries, various traditions, languages, and religions have coexisted in harmony. The Constitution of India protects this diversity through fundamental rights that guarantee freedom of conscience and the right to conserve language, script, and culture. Promoting social unity while preserving local traditions is crucial for the country's progress and strength.",
    "Environmental protection has emerged as one of the most critical challenges of our time. Rapid industrialization and urbanization have led to pollution of air and water, deforestation, and climate change. The judiciary in India has played a proactive role in environmental jurisprudence by recognizing the right to a clean environment as part of the right to life under Article 21 of the Constitution. Sustainable development must balance economic growth with ecological preservation.",
    "Education is the cornerstone of a progressive society. The Right of Children to Free and Compulsory Education Act, 2009, represents a historic milestone in India's efforts to ensure that every child receives quality primary education. However, infrastructure deficits, teacher absenteeism, and quality concerns remain significant hurdles. Active participation of community members and local bodies is necessary to achieve the goal of universal education.",
    "The transition toward renewable energy sources is accelerating globally. Wind and solar power installations have reached record levels as countries strive to meet carbon emission targets. However, the intermittent nature of these energy sources requires advanced battery storage technology and grid modernization. Public and private investments in clean energy research are critical to ensuring a stable, sustainable power supply for future generations.",
    "Healthy ecosystems are essential for maintaining life on Earth. Forests, wetlands, and oceans act as carbon sinks, absorbing greenhouse gases and helping to regulate the global climate. Deforestation and habitat destruction, however, threaten biodiversity and disrupt ecosystem services. Conservation efforts must combine local community engagement with international policy frameworks to effectively protect natural habitats from further degradation.",
    "The rise of remote work has fundamentally changed the corporate landscape. Many organizations have adopted hybrid models that allow employees to split their time between the office and home. This shift has reduced commuting times, lowered office overhead costs, and increased worker flexibility. At the same time, companies face challenges in maintaining organizational culture, securing sensitive data, and preventing employee burnout in virtual environments.",
    "Urban planning is facing new challenges in the twenty-first century. As cities continue to grow rapidly, developers must prioritize green infrastructure, public transit networks, and affordable housing. Smart cities leverage data analytics and Internet of Things devices to manage traffic congestion, reduce energy consumption, and improve municipal services. Sustainable urban design is crucial for enhancing the quality of life in densely populated areas.",
    "Space exploration has entered a new era driven by private sector collaboration and international partnerships. Missions to the Moon and Mars are no longer distant dreams but active project timelines. Developing technologies for long-duration space travel, such as life support systems and lunar resource utilization, will yield innovations that benefit life on Earth. International treaties must govern outer space activities to promote peaceful scientific cooperation."
];


class TypingApp {
    constructor() {
        // UI Elements
        this.configBar = document.getElementById('config-bar');
        this.arenaCard = document.getElementById('arena-card');
        this.resultsCard = document.getElementById('results-card');
        this.wordsContainer = document.getElementById('words-container');
        this.wordsWrapper = document.getElementById('words-wrapper');
        this.caret = document.getElementById('caret');
        this.inputField = document.getElementById('keyboard-receiver');
        this.focusOverlay = document.getElementById('focus-overlay');
        this.focusBtn = document.getElementById('focus-btn');
        
        // HUD Live metrics
        this.liveTimer = document.getElementById('live-timer');
        this.liveWpm = document.getElementById('live-wpm');
        this.liveAcc = document.getElementById('live-acc');
        
        // Selectors
        this.modeSelector = document.getElementById('mode-selector');
        this.subModeContainer = document.getElementById('sub-mode-container');
        this.subModeSelector = document.getElementById('sub-mode-selector');
        this.subModeLabel = document.getElementById('sub-mode-label');
        this.categorySelector = document.getElementById('category-selector');
        this.switchSelector = document.getElementById('switch-selector');
        this.muteBtn = document.getElementById('mute-btn');
        this.volumeIcon = document.getElementById('volume-icon');
        this.volumeSlider = document.getElementById('volume-slider');
        
        // Results Elements
        this.resWpm = document.getElementById('res-wpm');
        this.resAcc = document.getElementById('res-acc');
        this.resRaw = document.getElementById('res-raw');
        this.resErrors = document.getElementById('res-errors');
        this.btnRestart = document.getElementById('btn-restart');
        this.chartContainer = document.getElementById('chart-container');
        this.weakKeysList = document.getElementById('weak-keys-list');
        
        // Footer controls
        this.resetDbLink = document.getElementById('reset-db-link');
        this.themeToggleLink = document.getElementById('theme-toggle-link');
        this.headerBestWpm = document.getElementById('header-best-wpm');

        // Custom Text Elements & States
        this.customTextModal = document.getElementById('custom-text-modal');
        this.customTextInput = document.getElementById('custom-text-input');
        this.customTextCancel = document.getElementById('custom-text-cancel');
        this.customTextSave = document.getElementById('custom-text-save');
        this.customBackspaceToggle = document.getElementById('custom-backspace-toggle');
        this.customPassage = "";
        this.disableBackspaceInCustom = false;
        this.usedLegalIndices = [];
        this.usedGeneralIndices = [];
        this.isDemoMode = false;

        // State variables
        this.mode = 'time'; // 'time', 'words', 'custom'
        this.modeValue = 300; // duration or count
        this.category = 'english';
        this.switchType = 'blue';
        this.isMuted = false;
        
        // Typing tracking
        this.words = [];
        this.currentWordIdx = 0;
        this.currentLetterIdx = 0;
        this.timer = null;
        this.timeLeft = 300;
        this.elapsedSeconds = 0;
        this.isActive = false;
        this.isFinished = false;
        
        // Stats accumulators
        this.correctChars = 0;
        this.wrongChars = 0;
        this.totalKeystrokes = 0;
        this.keyErrors = {}; // key -> errors count
        this.keyPresses = {}; // key -> press count
        
        // Real-time tracking for graph
        this.wpmOverTime = []; // [{sec: 1, wpm: 45, raw: 50}]
        this.errorsOverTime = []; // [{sec: 1, count: 2}]
        
        this.init();
    }

    init() {
        // Mobile device blocker check
        const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth < 1024;
        if (isMobile) {
            const blocker = document.getElementById('mobile-blocker');
            if (blocker) blocker.classList.remove('hidden');
            return;
        }

        this.setupEventListeners();
        this.loadDbStats();
        this.resetTest();
        this.caret.style.display = 'block';
        this.setupPasswordGate();
    }

    loadDbStats() {
        const stats = window.typingDb.getStats();
        // Load the best WPM for the currently active mode
        const currentModeBest = stats.bestWpmByMode ? (stats.bestWpmByMode[this.mode] || 0) : 0;
        this.headerBestWpm.textContent = currentModeBest;
        
        // Update header label dynamically based on selected mode
        const label = document.getElementById('header-best-wpm-label');
        if (label) {
            let modeName = "Time";
            if (this.mode === 'words') modeName = "Words";
            else if (this.mode === 'haryana') modeName = "Haryana";
            else if (this.mode === 'custom') modeName = "Custom";
            label.textContent = `Best WPM (${modeName})`;
        }
    }

    setupEventListeners() {
        // Input focus
        this.arenaCard.addEventListener('click', () => this.focusInput());
        this.focusBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            this.focusInput();
        });
        
        this.inputField.addEventListener('focus', () => {
            this.focusOverlay.classList.add('hidden');
        });
        
        this.inputField.addEventListener('blur', () => {
            if (!this.isFinished) {
                this.focusOverlay.classList.remove('hidden');
            }
        });

        // Typing inputs
        this.inputField.addEventListener('keydown', (e) => this.handleKeyDown(e));
        this.inputField.addEventListener('input', (e) => this.handleInput(e));

        // Window resize caret adjustment
        window.addEventListener('resize', () => {
            if (!this.isFinished) {
                this.positionCaret();
            }
        });

        // Mode selectors
        this.modeSelector.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            
            this.modeSelector.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            this.mode = btn.dataset.mode;
            this.updateSubModeSelector();
            this.resetTest();
        });

        this.subModeSelector.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            
            this.subModeSelector.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            this.modeValue = parseInt(btn.dataset.val, 10);
            this.resetTest();
        });

        // Category selectors
        this.categorySelector.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            
            if (btn.id === 'btn-edit-custom-text') {
                this.showCustomTextModal();
                return;
            }
            
            this.categorySelector.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            this.category = btn.dataset.cat;
            this.resetTest();
        });

        // Custom Text Modal Listeners
        this.customTextCancel.addEventListener('click', () => {
            this.hideCustomTextModal();
            if (!this.customPassage) {
                // Revert to time mode if they cancel and have no text loaded
                const timeBtn = this.modeSelector.querySelector('button[data-mode="time"]');
                if (timeBtn) timeBtn.click();
            }
        });

        this.customTextSave.addEventListener('click', () => {
            const val = this.customTextInput.value.trim();
            if (!val) {
                alert("Please enter some text to practice or cancel.");
                return;
            }
            this.customPassage = val;
            this.disableBackspaceInCustom = this.customBackspaceToggle.checked;
            this.hideCustomTextModal();
            this.resetTest();
            this.focusInput();
        });

        // Sound switch selectors
        this.switchSelector.addEventListener('click', (e) => {
            const btn = e.target.closest('button');
            if (!btn) return;
            
            this.switchSelector.querySelectorAll('button').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            this.switchType = btn.dataset.switch;
            window.keyboardAudio.setSwitchType(this.switchType);
            window.keyboardAudio.playClick();
        });

        // Audio controls
        this.muteBtn.addEventListener('click', () => {
            this.isMuted = !this.isMuted;
            window.keyboardAudio.setEnabled(!this.isMuted);
            
            if (this.isMuted) {
                this.muteBtn.classList.add('active');
                this.volumeIcon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5z"></path><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line>';
                this.muteBtn.setAttribute('data-tooltip', 'Unmute Sound');
            } else {
                this.muteBtn.classList.remove('active');
                this.volumeIcon.innerHTML = '<path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path>';
                this.muteBtn.setAttribute('data-tooltip', 'Mute Sound');
            }
        });

        this.volumeSlider.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            window.keyboardAudio.setVolume(val);
            if (val === 0 && !this.isMuted) {
                this.muteBtn.click();
            } else if (val > 0 && this.isMuted) {
                this.muteBtn.click();
            }
        });

        // Reset Db Link
        this.resetDbLink.addEventListener('click', (e) => {
            e.preventDefault();
            if (confirm("Are you sure you want to clear all typing stats history?")) {
                window.typingDb.clearHistory();
                this.loadDbStats();
                this.resetTest();
            }
        });

        // Theme glow toggle
        this.themeToggleLink.addEventListener('click', (e) => {
            e.preventDefault();
            const root = document.documentElement;
            if (root.style.getPropertyValue('--border-color-active') === 'none') {
                root.style.setProperty('--border-color-active', 'rgba(0, 242, 254, 0.35)');
                root.style.setProperty('--shadow-neon', '0 0 15px rgba(0, 242, 254, 0.2)');
            } else {
                root.style.setProperty('--border-color-active', 'none');
                root.style.setProperty('--shadow-neon', 'none');
            }
        });

        // Restart button
        this.btnRestart.addEventListener('click', () => {
            if (sessionStorage.getItem('arena_unlocked') !== 'true') {
                const savedId = localStorage.getItem('registered_identifier');
                const savedKey = localStorage.getItem('registered_key');
                const isCurrentlyUnlocked = savedId && savedKey && (this.generateAccessKey(savedId) === savedKey);
                if (!isCurrentlyUnlocked) {
                    const passwordGate = document.getElementById('password-gate');
                    if (passwordGate) {
                        passwordGate.classList.remove('hidden');
                        this.updateDemoButtonState();
                    }
                }
            }
            this.resultsCard.classList.add('hidden');
            this.arenaCard.classList.remove('hidden');
            this.resetTest();
            this.focusInput();
        });

        // Practice Weak Keys button
        const btnPracticeWeak = document.getElementById('btn-practice-weak');
        if (btnPracticeWeak) {
            btnPracticeWeak.addEventListener('click', () => this.practiceWeakKeys());
        }

        // Tab + Enter global restart key combination
        let tabPressed = false;
        window.addEventListener('keydown', (e) => {
            if (e.key === 'Tab') {
                tabPressed = true;
                e.preventDefault(); // prevent shifting focus to other browser panels
            }
            if (e.key === 'Enter' && tabPressed) {
                e.preventDefault();
                if (!this.resultsCard.classList.contains('hidden')) {
                    this.btnRestart.click();
                } else {
                    this.resetTest();
                }
            }
        });
        window.addEventListener('keyup', (e) => {
            if (e.key === 'Tab') {
                tabPressed = false;
            }
        });
    }

    updateSubModeSelector() {
        if (this.mode === 'time') {
            this.subModeLabel.textContent = "Duration";
            this.subModeSelector.innerHTML = `
                <button class="pill-btn active" data-val="300">5 Min</button>
                <button class="pill-btn" data-val="600">10 Min</button>
                <button class="pill-btn" data-val="900">15 Min</button>
            `;
            this.modeValue = 300;
            // Restore standard categories
            this.categorySelector.innerHTML = `
                <button class="pill-btn active" data-cat="english">English</button>
                <button class="pill-btn" data-cat="tech">Tech Terms</button>
                <button class="pill-btn" data-cat="code">JavaScript</button>
            `;
            this.category = 'english';
            document.getElementById('hud-instructions').innerHTML = `
                Press <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Tab</kbd> + <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Enter</kbd> to restart
            `;
        } else if (this.mode === 'words') {
            this.subModeLabel.textContent = "Words";
            this.subModeSelector.innerHTML = `
                <button class="pill-btn" data-val="10">10</button>
                <button class="pill-btn active" data-val="25">25</button>
                <button class="pill-btn" data-val="50">50</button>
                <button class="pill-btn" data-val="100">100</button>
            `;
            this.modeValue = 25;
            // Restore standard categories
            this.categorySelector.innerHTML = `
                <button class="pill-btn active" data-cat="english">English</button>
                <button class="pill-btn" data-cat="tech">Tech Terms</button>
                <button class="pill-btn" data-cat="code">JavaScript</button>
            `;
            this.category = 'english';
            document.getElementById('hud-instructions').innerHTML = `
                Press <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Tab</kbd> + <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Enter</kbd> to restart
            `;
        } else if (this.mode === 'haryana') {
            this.subModeLabel.textContent = "Duration";
            this.subModeSelector.innerHTML = `
                <button class="pill-btn" data-val="300">5 Min</button>
                <button class="pill-btn active" data-val="600">10 Min</button>
                <button class="pill-btn" data-val="900">15 Min</button>
            `;
            this.modeValue = 600; // 10 minutes default
            // Set Haryana categories
            this.categorySelector.innerHTML = `
                <button class="pill-btn active" data-cat="legal">Legal Judgment</button>
                <button class="pill-btn" data-cat="general">General Topic</button>
            `;
            this.category = 'legal';
            // Set alert instructions in HUD
            document.getElementById('hud-instructions').innerHTML = `
                Press <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Tab</kbd> + <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Enter</kbd> to restart | <span style="color: var(--text-wrong); font-weight: bold; text-shadow: 0 0 5px rgba(239, 68, 68, 0.4);">Backspace is DISABLED</span>
            `;
        } else {
            this.subModeLabel.textContent = "Duration";
            this.subModeSelector.innerHTML = `
                <button class="pill-btn active" data-val="300">5 Min</button>
                <button class="pill-btn" data-val="600">10 Min</button>
                <button class="pill-btn" data-val="900">15 Min</button>
            `;
            this.modeValue = 300; // default custom duration
            
            // Show Custom Text edit button in category selector
            this.categorySelector.innerHTML = `
                <button class="pill-btn active" id="btn-edit-custom-text">Edit Custom Text</button>
            `;
            this.category = 'custom';
            document.getElementById('hud-instructions').innerHTML = `
                Press <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Tab</kbd> + <kbd style="background: rgba(255,255,255,0.08); padding: 2px 5px; border-radius: 3px; font-family: var(--font-mono);">Enter</kbd> to restart | Custom Passage Mode
            `;
            
            // Open custom text modal automatically if no text loaded yet
            if (!this.customPassage) {
                this.showCustomTextModal();
            }
        }
    }

    focusInput() {
        if (sessionStorage.getItem('arena_unlocked') !== 'true') return;
        if (!this.isFinished) {
            this.inputField.focus();
        }
    }

    setupPasswordGate() {
        const passwordGate = document.getElementById('password-gate');
        const authIdentifier = document.getElementById('auth-identifier');
        const authKey = document.getElementById('auth-key');
        const passwordBtn = document.getElementById('password-btn');
        const passwordError = document.getElementById('password-error');
        const btnFreeDemo = document.getElementById('btn-free-demo');
        
        const tabUnlock = document.getElementById('tab-unlock');
        const tabPurchase = document.getElementById('tab-purchase');
        const panelUnlock = document.getElementById('panel-unlock');
        const panelPurchase = document.getElementById('panel-purchase');
        
        // Populate UPI QR code image
        const qrUrl = "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=" + encodeURIComponent("upi://pay?pa=saini22ashish-1@oksbi&pn=Vikas");
        const upiQrImg = document.getElementById('upi-qr');
        if (upiQrImg) upiQrImg.src = qrUrl;

        // Check active unlock status (using storage)
        const savedId = localStorage.getItem('registered_identifier');
        const savedKey = localStorage.getItem('registered_key');
        const isCurrentlyUnlocked = savedId && savedKey && (this.generateAccessKey(savedId) === savedKey);

        if (isCurrentlyUnlocked || sessionStorage.getItem('arena_unlocked') === 'true') {
            if (passwordGate) passwordGate.classList.add('hidden');
        } else {
            if (passwordGate) passwordGate.classList.remove('hidden');
        }

        // Tab Switching Event Listeners
        if (tabUnlock && tabPurchase && panelUnlock && panelPurchase) {
            tabUnlock.addEventListener('click', () => {
                tabUnlock.classList.add('active');
                tabPurchase.classList.remove('active');
                panelUnlock.classList.remove('hidden');
                panelPurchase.classList.add('hidden');
            });
            tabPurchase.addEventListener('click', () => {
                tabPurchase.classList.add('active');
                tabUnlock.classList.remove('active');
                panelPurchase.classList.remove('hidden');
                panelUnlock.classList.add('hidden');
            });
        }

        // Update Demo Button text on load
        this.updateDemoButtonState();

        // Unlock Action
        if (passwordBtn && authIdentifier && authKey && passwordGate) {
            const checkPassword = () => {
                const identifier = authIdentifier.value.trim();
                const enteredKey = authKey.value.trim();
                
                if (identifier && enteredKey && this.generateAccessKey(identifier) === enteredKey) {
                    // Save to local storage for persistent access
                    localStorage.setItem('registered_identifier', identifier);
                    localStorage.setItem('registered_key', enteredKey);
                    sessionStorage.setItem('arena_unlocked', 'true');
                    
                    passwordGate.style.opacity = '0';
                    setTimeout(() => {
                        passwordGate.classList.add('hidden');
                        passwordGate.style.opacity = '1';
                    }, 500);
                    
                    // Focus input receiver
                    setTimeout(() => {
                        if (!this.isFinished) {
                            this.inputField.focus();
                        }
                    }, 600);
                } else {
                    if (passwordError) passwordError.classList.remove('hidden');
                    authKey.classList.add('wrong-key');
                    setTimeout(() => authKey.classList.remove('wrong-key'), 150);
                }
            };

            passwordBtn.addEventListener('click', checkPassword);
            authKey.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    checkPassword();
                }
            });
            authIdentifier.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    authKey.focus();
                }
            });
        }

        // Free Demo Trigger
        if (btnFreeDemo) {
            btnFreeDemo.addEventListener('click', () => {
                const usedDemos = parseInt(localStorage.getItem('demo_runs_v1') || '0');
                if (usedDemos < 2) {
                    this.isDemoMode = true;
                    if (passwordGate) {
                        passwordGate.style.opacity = '0';
                        setTimeout(() => {
                            passwordGate.classList.add('hidden');
                            passwordGate.style.opacity = '1';
                        }, 500);
                    }
                    setTimeout(() => {
                        this.inputField.focus();
                    }, 600);
                }
            });
        }
        
        // Admin Key Generator Panel Check
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('admin') === 'vikas') {
            this.setupAdminPanel();
        }
    }

    generateAccessKey(input) {
        let hash = 0;
        const cleanInput = input.trim().toLowerCase().replace(/[^a-z0-9@.]/g, ''); // strip spaces/symbols
        if (!cleanInput) return "";
        
        // String hashing function
        for (let i = 0; i < cleanInput.length; i++) {
            hash = (hash * 33 + cleanInput.charCodeAt(i)) & 0xFFFFFFFF;
        }
        
        const salt = 78891; // Vikas seed
        const finalVal = Math.abs(hash ^ salt) % 90000 + 10000; // 5 digit key [10000, 99999]
        return finalVal.toString();
    }

    updateDemoButtonState() {
        const btnFreeDemo = document.getElementById('btn-free-demo');
        if (btnFreeDemo) {
            const usedDemos = parseInt(localStorage.getItem('demo_runs_v1') || '0');
            const remaining = Math.max(0, 2 - usedDemos);
            btnFreeDemo.textContent = `Try Free Demo (${remaining} Left)`;
            if (remaining <= 0) {
                btnFreeDemo.disabled = true;
                btnFreeDemo.classList.add('disabled');
                btnFreeDemo.style.opacity = '0.5';
                btnFreeDemo.style.cursor = 'not-allowed';
                btnFreeDemo.textContent = `Demo Limit Reached (0 Left)`;
            }
        }
    }

    setupAdminPanel() {
        // Create Admin Panel Element if it doesn't exist
        if (document.getElementById('admin-panel')) return;
        
        const adminOverlay = document.createElement('div');
        adminOverlay.id = 'admin-panel';
        adminOverlay.className = 'admin-overlay';
        adminOverlay.innerHTML = `
            <div class="admin-card animate-scaleUp">
                <h2>Vikas's Key Generator</h2>
                <p>Enter the client's registered Gmail address or Mobile Number to generate their unique 5-digit Access Key.</p>
                <input type="text" id="admin-input" placeholder="e.g. client@gmail.com or 7988917294" autocomplete="off" style="text-align: center; width: 100%; box-sizing: border-box;">
                <button id="admin-gen-btn" style="margin-top: 15px; width: 100%;">Generate Access Key</button>
                
                <div id="admin-result" class="admin-result-box hidden">
                    <div style="color: var(--text-secondary); font-size: 0.85rem;">Client Access Key:</div>
                    <div class="generated-key" id="generated-key">00000</div>
                    <p class="copy-hint">Copy and send this 5-digit key to the customer.</p>
                </div>
                
                <button id="admin-close-btn" class="close-btn" style="margin-top: 20px; width: 100%;">Close Generator</button>
            </div>
        `;
        document.body.appendChild(adminOverlay);
        
        const adminInput = document.getElementById('admin-input');
        const adminGenBtn = document.getElementById('admin-gen-btn');
        const adminResult = document.getElementById('admin-result');
        const generatedKey = document.getElementById('generated-key');
        const adminCloseBtn = document.getElementById('admin-close-btn');
        
        adminGenBtn.addEventListener('click', () => {
            const val = adminInput.value.trim();
            if (val) {
                const key = this.generateAccessKey(val);
                generatedKey.textContent = key;
                adminResult.classList.remove('hidden');
            }
        });
        
        adminInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                adminGenBtn.click();
            }
        });
        
        adminCloseBtn.addEventListener('click', () => {
            adminOverlay.remove();
            // Clean up admin query parameter from URL
            const url = new URL(window.location);
            url.searchParams.delete('admin');
            window.history.replaceState({}, document.title, url);
        });
    }

    generateWords() {
        if (this.mode === 'custom') {
            const passage = this.customPassage || "Paste your custom passage using the Edit Custom Text button to begin practicing.";
            return passage.split(/\s+/);
        }
        if (this.mode === 'haryana') {
            const isGeneral = this.category === 'general';
            const pool = isGeneral ? HARYANA_GENERAL : HARYANA_LEGAL;
            let usedIndices = isGeneral ? this.usedGeneralIndices : this.usedLegalIndices;
            
            // Generate a long passage based on target duration
            const count = this.modeValue >= 600 ? 5 : 3;
            const selected = [];
            const selectedThisTest = [];
            
            for (let i = 0; i < count; i++) {
                // Find indices that haven't been used in history AND haven't been selected in this test
                let availableIndices = pool.map((_, idx) => idx).filter(idx => !usedIndices.includes(idx) && !selectedThisTest.includes(idx));
                
                // If we ran out of historical unused indices, we reset historical used tracking
                // except the ones currently selected in this test
                if (availableIndices.length === 0) {
                    usedIndices = usedIndices.filter(idx => selectedThisTest.includes(idx));
                    availableIndices = pool.map((_, idx) => idx).filter(idx => !selectedThisTest.includes(idx));
                }
                
                // Fallbacks in case count exceeds pool.length
                if (availableIndices.length === 0) {
                    availableIndices = pool.map((_, idx) => idx).filter(idx => !selectedThisTest.includes(idx));
                }
                if (availableIndices.length === 0) {
                    availableIndices = pool.map((_, idx) => idx);
                }
                
                // Select a random index from available indices
                const chosenIdx = availableIndices[Math.floor(Math.random() * availableIndices.length)];
                usedIndices.push(chosenIdx);
                selectedThisTest.push(chosenIdx);
                selected.push(pool[chosenIdx]);
            }
            
            // Save updated trackers back
            if (isGeneral) {
                this.usedGeneralIndices = usedIndices;
            } else {
                this.usedLegalIndices = usedIndices;
            }
            
            const passage = selected.join(" ");
            return passage.split(/\s+/);
        }
        const wordPool = WORD_BANKS[this.category] || WORD_BANKS.english;
        const count = this.mode === 'words' ? this.modeValue + 10 : 80; // pre-generate plenty
        const words = [];
        for (let i = 0; i < count; i++) {
            const randWord = wordPool[Math.floor(Math.random() * wordPool.length)];
            words.push(randWord);
        }
        return words;
    }

    renderWords() {
        // Re-inject caret first so it remains inside the wrapper without getting wiped
        this.wordsWrapper.innerHTML = '<div class="caret" id="caret" style="display: block;"></div>';
        this.caret = document.getElementById('caret');
        
        this.words.forEach((word, wordIdx) => {
            const wordEl = document.createElement('div');
            wordEl.className = 'word';
            wordEl.id = `word-${wordIdx}`;
            
            // Build letter spans
            for (let i = 0; i < word.length; i++) {
                const letterEl = document.createElement('span');
                letterEl.className = 'letter';
                letterEl.textContent = word[i];
                wordEl.appendChild(letterEl);
            }
            
            this.wordsWrapper.appendChild(wordEl);
        });
        
        // Reset scroll position of wrapper
        this.wordsWrapper.style.transform = 'translateY(0px)';
        
        // Highlight active letter
        this.updateActiveLetterHighlight();
    }

    resetTest() {
        // Clear timer
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = null;
        }

        this.inputField.value = '';
        this.isActive = false;
        this.isFinished = false;
        
        // Reset counters
        this.currentWordIdx = 0;
        this.currentLetterIdx = 0;
        this.correctChars = 0;
        this.wrongChars = 0;
        this.totalKeystrokes = 0;
        this.elapsedSeconds = 0;
        this.keyErrors = {};
        this.keyPresses = {};
        this.keySubstitutions = {};
        this.wpmOverTime = [];
        this.errorsOverTime = [];
        
        // Set limits
        if (this.mode === 'time' || this.mode === 'haryana' || this.mode === 'custom') {
            this.timeLeft = this.modeValue;
            this.liveTimer.textContent = this.formatTime(this.timeLeft);
        } else {
            this.timeLeft = 0;
            this.liveTimer.textContent = '00:00';
        }
        
        this.liveWpm.textContent = '0';
        this.liveAcc.textContent = '100';
        
        this.loadDbStats();
        
        // Generate and render text
        this.words = this.generateWords();
        this.renderWords();
        
        // Setup initial caret
        setTimeout(() => this.positionCaret(), 10);
        
        // Show arena, hide results
        this.resultsCard.classList.add('hidden');
        this.arenaCard.classList.remove('hidden');
        this.configBar.classList.remove('hidden');
        this.focusOverlay.classList.remove('hidden');
    }

    startTest() {
        this.isActive = true;
        this.elapsedSeconds = 0;
        this.wpmOverTime = [{ sec: 0, wpm: 0, raw: 0 }];
        this.errorsOverTime = [];
        
        this.timer = setInterval(() => {
            this.elapsedSeconds++;
            
            if (this.mode === 'time' || this.mode === 'haryana' || this.mode === 'custom') {
                this.timeLeft--;
                this.liveTimer.textContent = this.formatTime(this.timeLeft);
                
                if (this.timeLeft <= 0) {
                    this.endTest();
                    return;
                }
            } else {
                this.liveTimer.textContent = this.formatTime(this.elapsedSeconds);
            }
            
            // Track live second statistics
            let liveWpm, liveRaw;
            if (this.mode === 'haryana') {
                const mistakes = this.getHaryanaMistakes();
                const speeds = this.calculateHaryanaWpm(this.totalKeystrokes, mistakes, this.elapsedSeconds);
                liveWpm = speeds.net;
                liveRaw = speeds.gross;
            } else {
                liveWpm = this.calculateWpm(this.correctChars, this.elapsedSeconds);
                liveRaw = this.calculateWpm(this.correctChars + this.wrongChars, this.elapsedSeconds);
            }
            this.wpmOverTime.push({
                sec: this.elapsedSeconds,
                wpm: liveWpm,
                raw: liveRaw
            });
            
            this.liveWpm.textContent = liveWpm;
        }, 1000);
    }

    endTest() {
        this.isFinished = true;
        this.isActive = false;
        if (this.timer) {
            clearInterval(this.timer);
        }
        
        // Hide caret and focus overlays
        this.caret.style.display = 'none';
        this.focusOverlay.classList.add('hidden');
        this.inputField.blur();
        
        // Calculate final stats
        const finalTime = Math.max(1, this.elapsedSeconds);
        let finalWpm, finalRaw;
        if (this.mode === 'haryana') {
            const mistakes = this.getHaryanaMistakes();
            // Haryana Court exam formula divides by the designated test duration (this.modeValue)
            const speeds = this.calculateHaryanaWpm(this.totalKeystrokes, mistakes, this.modeValue);
            finalWpm = speeds.net;
            finalRaw = speeds.gross;
        } else {
            finalWpm = this.calculateWpm(this.correctChars, finalTime);
            finalRaw = this.calculateWpm(this.correctChars + this.wrongChars, finalTime);
        }
        const finalAcc = this.totalKeystrokes > 0 ? Math.round((this.correctChars / this.totalKeystrokes) * 100) : 100;
        
        // Update metric labels and legend based on mode
        const wpmLabel = document.getElementById('res-wpm-label');
        const rawLabel = document.getElementById('res-raw-label');
        const legendNetLabel = document.getElementById('legend-net-label');
        const legendGrossLabel = document.getElementById('legend-gross-label');
        if (this.mode === 'haryana') {
            if (wpmLabel) wpmLabel.textContent = 'Net WPM';
            if (rawLabel) rawLabel.textContent = 'Gross WPM';
            if (legendNetLabel) legendNetLabel.textContent = 'Net WPM';
            if (legendGrossLabel) legendGrossLabel.textContent = 'Gross WPM';
        } else {
            if (wpmLabel) wpmLabel.textContent = 'WPM';
            if (rawLabel) rawLabel.textContent = 'Raw WPM';
            if (legendNetLabel) legendNetLabel.textContent = 'WPM';
            if (legendGrossLabel) legendGrossLabel.textContent = 'Raw WPM';
        }
        
        // Inject values
        this.resWpm.textContent = finalWpm;
        this.resAcc.innerHTML = `${finalAcc}<span class="metric-unit">%</span>`;
        this.resRaw.textContent = finalRaw;
        const resErrorsLabel = document.getElementById('res-errors-label');
        if (this.mode === 'haryana') {
            const mistakes = this.getHaryanaMistakes();
            this.resErrors.textContent = mistakes;
            if (resErrorsLabel) {
                resErrorsLabel.textContent = 'Mistakes';
            }
        } else {
            this.resErrors.textContent = Object.values(this.keyErrors).reduce((a, b) => a + b, 0);
            if (resErrorsLabel) {
                resErrorsLabel.textContent = 'Errors';
            }
        }
        
        // Populate subtitle details
        const resSubtitle = document.getElementById('res-subtitle');
        if (resSubtitle) {
            let modeName = "Standard Time";
            if (this.mode === 'words') modeName = "Word Count";
            else if (this.mode === 'haryana') modeName = "Haryana Court Exam";
            else if (this.mode === 'custom') modeName = "Custom Passage";

            let details = `Mode: <strong>${modeName}</strong>`;
            
            if (this.mode === 'words') {
                details += ` | Limit: <strong>${this.modeValue} words</strong>`;
            } else {
                details += ` | Duration: <strong>${this.formatTime(this.modeValue)}</strong>`;
            }

            if (this.mode === 'custom') {
                const backspaceStatus = this.disableBackspaceInCustom ? "Disabled" : "Enabled";
                details += ` | Backspace: <strong>${backspaceStatus}</strong>`;
            } else if (this.mode === 'haryana') {
                details += ` | Backspace: <strong>Disabled</strong>`;
                const catName = this.category === 'general' ? "General Topic" : "Legal Judgment";
                details += ` | Category: <strong>${catName}</strong>`;
            } else {
                let catName = "English";
                if (this.category === 'tech') catName = "Tech Terms";
                else if (this.category === 'code') catName = "JavaScript";
                details += ` | Category: <strong>${catName}</strong>`;
            }
            resSubtitle.innerHTML = details;
        }

        // Add database record
        window.typingDb.addRecord({
            wpm: finalWpm,
            rawWpm: finalRaw,
            accuracy: finalAcc,
            time: finalTime,
            mode: this.mode,
            modeValue: this.modeValue,
            category: this.category,
            errors: this.keyErrors,
            correct: this.keyPresses,
            substitutions: this.keySubstitutions
        });
        
        // Reload highscore in header
        this.loadDbStats();
        
        // Toggle view cards (DO THIS BEFORE DRAWING THE CHART)
        this.arenaCard.classList.add('hidden');
        this.configBar.classList.add('hidden');
        this.resultsCard.classList.remove('hidden');
        
        // Handle Demo Mode Runs Tracking
        if (this.isDemoMode) {
            let runs = parseInt(localStorage.getItem('demo_runs_v1') || '0');
            runs++;
            localStorage.setItem('demo_runs_v1', runs.toString());
            this.isDemoMode = false;
            
            // Add a visual alert notification on the results page about demo status
            const banner = document.createElement('div');
            banner.id = 'demo-alert-banner';
            banner.style.cssText = "background: rgba(239, 68, 68, 0.15); border: 1px solid var(--text-wrong); border-radius: 10px; padding: 15px; margin-bottom: 20px; color: var(--text-main); font-weight: 500; text-align: center;";
            banner.innerHTML = `⚠️ Demo Test ${runs} of 2 Completed. Purchase a unique Access Key to practice unlimited times, save records, and get full analytics.`;
            
            const resultsCard = this.resultsCard;
            const existingBanner = document.getElementById('demo-alert-banner');
            if (existingBanner) existingBanner.remove();
            resultsCard.insertBefore(banner, resultsCard.firstChild);
            
            // Force block session storage so the password gate overlay pops back up on reload/restart
            sessionStorage.setItem('arena_unlocked', 'false');
            this.updateDemoButtonState();
        } else {
            // Remove demo banner if it exists from previous demo runs
            const existingBanner = document.getElementById('demo-alert-banner');
            if (existingBanner) existingBanner.remove();
        }

        // Render detailed analytics
        this.renderWeaknesses();
        this.drawChart();
    }

    getHaryanaMistakes() {
        let mistakes = 0;
        for (let i = 0; i <= this.currentWordIdx; i++) {
            const wordEl = document.getElementById(`word-${i}`);
            if (!wordEl) continue;
            
            const hasWrong = wordEl.querySelector('.wrong') !== null;
            const isErrorWord = wordEl.classList.contains('error-word');
            
            if (hasWrong || isErrorWord) {
                mistakes++;
            } else if (i === this.currentWordIdx) {
                // Current word is checked for incompleteness only when the test is finished
                if (this.isFinished && this.currentLetterIdx > 0 && this.currentLetterIdx < this.words[i].length) {
                    mistakes++;
                }
            }
        }
        return mistakes;
    }

    calculateHaryanaWpm(keystrokes, mistakes, seconds) {
        if (seconds <= 0) return { net: 0, gross: 0 };
        const gross = Math.round((keystrokes / 5) / (seconds / 60));
        const net = Math.round(Math.max(0, (keystrokes / 5 - mistakes) / (seconds / 60)));
        return { net, gross };
    }

    calculateWpm(charsCount, seconds) {
        if (seconds <= 0) return 0;
        // Standard definition: 1 Word = 5 characters.
        return Math.round((charsCount / 5) / (seconds / 60));
    }

    formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    }

    handleKeyDown(e) {
        if (this.isFinished) return;
        
        // Focus tracking / Auto start
        if (!this.isActive && e.key !== 'Tab') {
            this.startTest();
        }

        const keyName = e.key.toLowerCase();
        
        // Highlight virtual keycap
        let virtualKeyId = `key-${keyName}`;
        if (e.key === ' ') virtualKeyId = 'key- ';
        else if (e.key === 'Control') virtualKeyId = e.location === 1 ? 'key-control' : 'key-control-right';
        else if (e.key === 'Alt') virtualKeyId = e.location === 1 ? 'key-alt' : 'key-alt-right';
        else if (e.key === 'Shift') virtualKeyId = e.location === 1 ? 'key-shift' : 'key-shift-right';
        else if (e.key === 'Meta') virtualKeyId = 'key-meta';
        
        const keyEl = document.getElementById(virtualKeyId);
        if (keyEl) {
            keyEl.classList.add('active');
            
            // Remove active style keycap on keyup
            const removeActive = () => {
                keyEl.classList.remove('active');
                window.removeEventListener('keyup', removeActive);
            };
            window.addEventListener('keyup', removeActive);
        }

        // Handle Backspace
        if (e.key === 'Backspace') {
            e.preventDefault();
            if (this.mode === 'haryana' || (this.mode === 'custom' && this.disableBackspaceInCustom)) {
                // Flash backspace key red to show it is disabled
                const backspaceKey = document.getElementById('key-backspace');
                if (backspaceKey) {
                    backspaceKey.classList.add('wrong-key');
                    setTimeout(() => backspaceKey.classList.remove('wrong-key'), 150);
                }
                return;
            }
            this.handleBackspace();
            return;
        }

        // Prevent default action on Enter to avoid browser viewport scrolling/jumping
        if (e.key === 'Enter') {
            e.preventDefault();
            window.keyboardAudio.playClick();
            return;
        }

        // Disable scrolling on space and trigger word change
        if (e.key === ' ') {
            e.preventDefault();
            this.handleSpace();
            this.inputField.value = '';
            window.keyboardAudio.playClick();
            return;
        }
    }

    handleInput(e) {
        if (this.isFinished) return;

        const typedText = this.inputField.value;
        const currentWord = this.words[this.currentWordIdx];
        if (!currentWord) {
            this.endTest();
            return;
        }
        const lastChar = typedText[typedText.length - 1];
        
        // Prevent trigger on empty input
        if (typedText.length === 0) return;

        // Reset input field value to keep tracker length matched
        const targetLen = this.currentLetterIdx;

        this.totalKeystrokes++;
        const expectedChar = currentWord[this.currentLetterIdx];
        const wordEl = document.getElementById(`word-${this.currentWordIdx}`);
        
        if (lastChar === expectedChar) {
            // Correct Letter hit
            const letterEl = wordEl.children[this.currentLetterIdx];
            if (letterEl) {
                letterEl.classList.remove('wrong');
                letterEl.classList.add('correct');
            }
            this.correctChars++;
            this.keyPresses[expectedChar] = (this.keyPresses[expectedChar] || 0) + 1;
            this.currentLetterIdx++;
            
            // Live click audio feedback
            window.keyboardAudio.playClick();
        } else {
            // Wrong Letter hit
            const letterEl = wordEl.children[this.currentLetterIdx];
            if (letterEl) {
                letterEl.classList.remove('correct');
                letterEl.classList.add('wrong');
            }
            this.wrongChars++;
            this.keyErrors[expectedChar] = (this.keyErrors[expectedChar] || 0) + 1;
            
            // Track substitution: expectedChar -> lastChar
            if (expectedChar && lastChar) {
                this.keySubstitutions[expectedChar] = this.keySubstitutions[expectedChar] || {};
                this.keySubstitutions[expectedChar][lastChar] = (this.keySubstitutions[expectedChar][lastChar] || 0) + 1;
            }
            
            // Shake virtual key for physical validation feedback
            const keyEl = document.getElementById(`key-${expectedChar.toLowerCase()}`);
            if (keyEl) {
                keyEl.classList.add('wrong-key');
                setTimeout(() => keyEl.classList.remove('wrong-key'), 150);
            }
            
            this.currentLetterIdx++;
            
            // Different audio sound feedback for mistakes
            window.keyboardAudio.playClick();
        }

        // Live stats update
        const acc = this.totalKeystrokes > 0 ? Math.round((this.correctChars / this.totalKeystrokes) * 100) : 100;
        this.liveAcc.textContent = acc;

        this.positionCaret();

        // Check Word Completion for Word Mode
        if (this.mode === 'words' && this.currentWordIdx >= this.modeValue - 1 && this.currentLetterIdx >= currentWord.length) {
            this.endTest();
        }
    }

    handleBackspace() {
        if (this.currentLetterIdx === 0) return; // limit backspace to current word start
        
        this.currentLetterIdx--;
        const wordEl = document.getElementById(`word-${this.currentWordIdx}`);
        const letterEl = wordEl.children[this.currentLetterIdx];
        
        if (letterEl) {
            if (letterEl.classList.contains('correct')) {
                this.correctChars = Math.max(0, this.correctChars - 1);
            } else if (letterEl.classList.contains('wrong')) {
                this.wrongChars = Math.max(0, this.wrongChars - 1);
            }
            letterEl.classList.remove('correct', 'wrong');
        }
        
        this.inputField.value = this.inputField.value.slice(0, -1);
        this.positionCaret();
    }

    handleSpace() {
        if (this.isFinished) return;
        
        this.totalKeystrokes++;
        
        const currentWord = this.words[this.currentWordIdx];
        if (!currentWord) {
            this.endTest();
            return;
        }
        
        const wordEl = document.getElementById(`word-${this.currentWordIdx}`);
        let wordHasError = false;
        
        if (wordEl) {
            wordHasError = wordEl.querySelector('.wrong') !== null;
            
            // Highlight word as incorrect if not fully typed
            if (this.currentLetterIdx < currentWord.length) {
                wordHasError = true;
                this.wrongChars += (currentWord.length - this.currentLetterIdx);
                
                // Fill rest of untyped letters as wrong
                for (let i = this.currentLetterIdx; i < currentWord.length; i++) {
                    wordEl.children[i].classList.add('wrong');
                }
                wordEl.classList.add('error-word');
            }
        }
        
        if (!wordHasError) {
            this.correctChars++;
        } else {
            this.wrongChars++;
        }
        
        this.currentWordIdx++;
        this.currentLetterIdx = 0;
        
        if (this.currentWordIdx >= this.words.length) {
            this.endTest();
            return;
        }
        
        // Highlight active letter
        this.updateActiveLetterHighlight();
        
        // Auto scroll words area (Monkeytype style wrapping container shift)
        this.scrollWordsContainer();
        this.positionCaret();
    }

    scrollWordsContainer() {
        const activeWord = document.getElementById(`word-${this.currentWordIdx}`);
        if (!activeWord) return;

        const containerHeight = this.wordsContainer.offsetHeight;
        const wrapperTop = this.wordsWrapper.offsetTop;
        const wordTop = activeWord.offsetTop;
        const wordHeight = activeWord.offsetHeight;
        
        // If the current word's top is beyond the threshold, shift wrapper up
        if (wordTop > 45) {
            const shiftY = -(wordTop - 12);
            this.wordsWrapper.style.transform = `translateY(${shiftY}px)`;
        }
    }

    positionCaret() {
        const currentWord = document.getElementById(`word-${this.currentWordIdx}`);
        if (!currentWord) return;

        const wrapperRect = this.wordsWrapper.getBoundingClientRect();
        let left = 0;
        let top = 0;
        let width = 10;
        const height = 3; // 3px horizontal underline thickness

        if (this.currentLetterIdx < currentWord.children.length) {
            const letter = currentWord.children[this.currentLetterIdx];
            const letterRect = letter.getBoundingClientRect();
            left = letterRect.left - wrapperRect.left;
            top = (letterRect.top - wrapperRect.top) + letterRect.height - 2;
            width = letterRect.width;
        } else {
            // Sits at the end of the word (representing space)
            const lastLetter = currentWord.children[currentWord.children.length - 1];
            if (lastLetter) {
                const letterRect = lastLetter.getBoundingClientRect();
                left = letterRect.right - wrapperRect.left;
                top = (letterRect.top - wrapperRect.top) + letterRect.height - 2;
                width = 12; // width of space cursor
            } else {
                const wordRect = currentWord.getBoundingClientRect();
                left = wordRect.left - wrapperRect.left;
                top = (wordRect.top - wrapperRect.top) + wordRect.height - 2;
                width = 12;
            }
        }

        // Adjust position dynamically
        this.caret.style.left = `${left}px`;
        this.caret.style.top = `${top}px`;
        this.caret.style.width = `${width}px`;
        this.caret.style.height = `${height}px`;
        
        // Highlight active letter on caret positioning
        this.updateActiveLetterHighlight();
    }

    updateActiveLetterHighlight() {
        this.wordsWrapper.querySelectorAll('.letter').forEach(l => l.classList.remove('active-letter'));
        const activeWord = document.getElementById(`word-${this.currentWordIdx}`);
        if (activeWord && this.currentLetterIdx < activeWord.children.length) {
            const activeLetter = activeWord.children[this.currentLetterIdx];
            if (activeLetter) {
                activeLetter.classList.add('active-letter');
            }
        }
    }

    showCustomTextModal() {
        if (this.customTextModal) {
            this.customTextModal.classList.remove('hidden');
            if (this.customPassage) {
                this.customTextInput.value = this.customPassage;
            }
            this.customBackspaceToggle.checked = this.disableBackspaceInCustom;
            setTimeout(() => this.customTextInput.focus(), 50);
        }
    }

    hideCustomTextModal() {
        if (this.customTextModal) {
            this.customTextModal.classList.add('hidden');
        }
    }

    renderWeaknesses() {
        this.weakKeysList.innerHTML = '';
        const stats = window.typingDb.getStats();
        
        if (stats.weakKeys.length === 0) {
            this.weakKeysList.innerHTML = '<div class="no-data">No weak keys detected yet</div>';
            return;
        }
        
        stats.weakKeys.forEach(item => {
            const percentage = Math.round(item.rate * 100);
            
            const row = document.createElement('div');
            row.className = 'weak-key-row';
            row.style.flexDirection = 'column';
            row.style.alignItems = 'flex-start';
            row.style.gap = '0.25rem';
            row.style.padding = '0.6rem 0.8rem';
            
            let substitutionInfo = '';
            if (item.commonSub) {
                const subChar = item.commonSub === ' ' ? 'Space' : item.commonSub.toUpperCase();
                substitutionInfo = `<div style="font-size: 0.7rem; color: var(--text-secondary); margin-top: 0.15rem;">Commonly miskeyed as: <strong style="color: var(--accent-teal); font-family: var(--font-mono);">${subChar}</strong> (${item.maxSubCount}x)</div>`;
            }
            
            row.innerHTML = `
                <div style="display: flex; justify-content: space-between; width: 100%; align-items: center;">
                    <span class="weak-key-badge">${item.key.toUpperCase()}</span>
                    <div class="weak-key-stats">
                        Error rate: <span class="weak-key-percentage">${percentage}%</span> (${item.errors}/${item.total})
                    </div>
                </div>
                ${substitutionInfo}
            `;
            this.weakKeysList.appendChild(row);
        });
    }

    drawChart() {
        this.chartContainer.innerHTML = '';
        const data = this.wpmOverTime;
        
        if (data.length < 2) {
            this.chartContainer.innerHTML = '<div class="no-data">No history recorded during test</div>';
            return;
        }

        // Use client width/height if available, otherwise fallback to standard default values
        const width = this.chartContainer.clientWidth || 600;
        const height = this.chartContainer.clientHeight || 200;
        const padding = { top: 15, right: 15, bottom: 25, left: 30 };

        // Find max values
        const maxWpm = Math.max(...data.map(d => Math.max(d.wpm, d.raw)), 60); // minimum scale WPM 60
        const minWpm = 0;

        // Calculate plotting scales based on actual recorded seconds
        const totalSecs = data.length;
        const maxSec = data[data.length - 1].sec || 1;
        const getX = (sec) => padding.left + (sec / maxSec) * (width - padding.left - padding.right);
        const getY = (wpm) => height - padding.bottom - ((wpm / maxWpm) * (height - padding.top - padding.bottom));

        // SVG Container elements
        let svg = `<svg class="svg-chart" width="100%" height="100%" viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <linearGradient id="chartGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stop-color="var(--accent-teal)" stop-opacity="0.3"/>
                    <stop offset="100%" stop-color="var(--accent-teal)" stop-opacity="0.0"/>
                </linearGradient>
            </defs>
        `;

        // Draw horizontal grid lines
        const linesCount = 4;
        for (let i = 0; i <= linesCount; i++) {
            const wpmVal = Math.round((maxWpm / linesCount) * i);
            const y = getY(wpmVal);
            svg += `<line x1="${padding.left}" y1="${y}" x2="${width - padding.right}" y2="${y}" stroke="rgba(255, 255, 255, 0.05)" stroke-width="1"/>`;
            svg += `<text x="${padding.left - 8}" y="${y + 4}" fill="var(--text-muted)" font-size="9" text-anchor="end" font-family="var(--font-mono)">${wpmVal}</text>`;
        }

        // Draw timeline X markers
        const xMarkers = 5;
        for (let i = 0; i < xMarkers; i++) {
            const index = Math.min(totalSecs - 1, Math.round(((totalSecs - 1) / (xMarkers - 1)) * i));
            const sec = data[index].sec;
            const x = getX(sec);
            svg += `<text x="${x}" y="${height - 8}" fill="var(--text-muted)" font-size="9" text-anchor="middle" font-family="var(--font-mono)">${sec}s</text>`;
        }

        // Generate coordinates paths
        let wpmPath = '';
        let rawPath = '';
        let fillPath = `M ${getX(data[0].sec)} ${height - padding.bottom}`;

        data.forEach((d, idx) => {
            const x = getX(d.sec);
            const yWpm = getY(d.wpm);
            const yRaw = getY(d.raw);

            if (idx === 0) {
                wpmPath += `M ${x} ${yWpm}`;
                rawPath += `M ${x} ${yRaw}`;
            } else {
                wpmPath += ` L ${x} ${yWpm}`;
                rawPath += ` L ${x} ${yRaw}`;
            }
            fillPath += ` L ${x} ${yWpm}`;
        });

        fillPath += ` L ${getX(data[data.length - 1].sec)} ${height - padding.bottom} Z`;

        // Render filled gradient chart curve
        svg += `<path d="${fillPath}" fill="url(#chartGlow)"/>`;

        // Render Raw WPM Line (Dashed, purple/blue)
        svg += `<path d="${rawPath}" fill="none" stroke="rgba(155, 81, 224, 0.5)" stroke-width="1.5" stroke-dasharray="3,3"/>`;

        // Render Net WPM Line (Solid, Teal/cyan)
        svg += `<path d="${wpmPath}" fill="none" stroke="var(--accent-teal)" stroke-width="2.5"/>`;

        // Draw scatter dots representing keystrokes
        data.forEach(d => {
            const x = getX(d.sec);
            const y = getY(d.wpm);
            svg += `<circle cx="${x}" cy="${y}" r="3" fill="var(--accent-teal)" stroke="var(--bg-main)" stroke-width="1"/>`;
        });

        svg += `</svg>`;
        this.chartContainer.innerHTML = svg;
    }

    practiceWeakKeys() {
        if (sessionStorage.getItem('arena_unlocked') !== 'true') {
            const savedId = localStorage.getItem('registered_identifier');
            const savedKey = localStorage.getItem('registered_key');
            const isCurrentlyUnlocked = savedId && savedKey && (this.generateAccessKey(savedId) === savedKey);
            if (!isCurrentlyUnlocked) {
                const passwordGate = document.getElementById('password-gate');
                if (passwordGate) {
                    passwordGate.classList.remove('hidden');
                    this.updateDemoButtonState();
                }
                return;
            }
        }
        // Gather weak keys from current test errors and history stats
        const currentErrors = Object.keys(this.keyErrors);
        const stats = window.typingDb.getStats();
        const historicalErrors = stats.weakKeys.map(k => k.key);
        
        // Combine and de-duplicate
        const allWeakKeys = Array.from(new Set([...currentErrors, ...historicalErrors]))
            .filter(k => k && k.length === 1 && /^[a-zA-Z0-9]$/.test(k))
            .map(k => k.toLowerCase());

        if (allWeakKeys.length === 0) {
            alert("No weak keys detected yet! Type some more to generate a practice passage.");
            return;
        }

        // Search word pools for words containing these letters
        const allWords = [
            ...WORD_BANKS.english,
            ...WORD_BANKS.tech,
            ...WORD_BANKS.code.map(w => w.replace(/[^\w]/g, '')) // clean code words
        ];

        // Filter words that contain at least one of the weak keys
        let matchedWords = allWords.filter(word => {
            const cleanWord = word.toLowerCase();
            return allWeakKeys.some(key => cleanWord.includes(key));
        });

        // De-duplicate matched words
        matchedWords = Array.from(new Set(matchedWords));

        // If we don't have enough words, fallback to some letter drills
        if (matchedWords.length < 5) {
            matchedWords = [];
            allWeakKeys.forEach(key => {
                matchedWords.push(`${key}${key}${key}${key}`);
                matchedWords.push(`${key}a${key}a`);
                matchedWords.push(`${key}s${key}s`);
            });
        }

        // Shuffle and take a set of words to make a practice passage of 30 words
        const count = 30;
        const practiceList = [];
        for (let i = 0; i < count; i++) {
            const randWord = matchedWords[Math.floor(Math.random() * matchedWords.length)];
            practiceList.push(randWord);
        }

        const customText = practiceList.join(" ");
        
        // Switch to Custom mode
        this.mode = 'custom';
        this.customPassage = customText;
        this.disableBackspaceInCustom = false; // default to enabled for practice

        // Update UI selector buttons to show Custom is active
        this.modeSelector.querySelectorAll('button').forEach(b => b.classList.remove('active'));
        const customBtn = this.modeSelector.querySelector('button[data-mode="custom"]');
        if (customBtn) customBtn.classList.add('active');

        this.updateSubModeSelector();
        
        // Hide results card, show arena, and reset test
        this.resultsCard.classList.add('hidden');
        this.arenaCard.classList.remove('hidden');
        
        this.resetTest();
        this.focusInput();
        
        // Render a small notification in HUD
        const hudInstructions = document.getElementById('hud-instructions');
        if (hudInstructions) {
            hudInstructions.innerHTML = `<span style="color: var(--accent-teal); font-weight: bold;">Practicing weak keys: ${allWeakKeys.join(', ').toUpperCase()}</span>`;
        }
    }
}

// Initialise App globally on page load
window.addEventListener('DOMContentLoaded', () => {
    window.typingApp = new TypingApp();
});
