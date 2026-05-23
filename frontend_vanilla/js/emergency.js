document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const emergencyActions = [
        { id: 'police', label: 'Call Police', icon: 'shield-alert', color: 'bg-blue-600', text: 'I need police assistance immediately.' },
        { id: 'doctor', label: 'Need Doctor', icon: 'stethoscope', color: 'bg-red-600', text: 'I need a doctor or medical help urgently.' },
        { id: 'water', label: 'Need Water', icon: 'droplets', color: 'bg-cyan-600', text: 'I need water please.' },
        { id: 'help', label: 'General Help', icon: 'alert-circle', color: 'bg-orange-600', text: 'Please help me, it is an emergency.' }
    ];

    const emergencyGrid = document.getElementById('emergencyGrid');
    let activeAlertId = null;
    let synth = window.speechSynthesis;

    function renderGrid() {
        emergencyGrid.innerHTML = '';

        emergencyActions.forEach(action => {
            const btn = document.createElement('button');
            const isActive = activeAlertId === action.id;

            btn.className = `relative overflow-hidden rounded-3xl flex flex-col items-center justify-center gap-6 transition-all duration-300 border-2 ${isActive
                    ? `${action.color} border-white shadow-[0_0_50px_rgba(255,255,255,0.5)] scale-[1.02]`
                    : 'bg-dark-800/60 border-white/10 hover:border-white/30 hover:scale-[1.02]'
                } active:scale-95`;

            btn.onclick = () => triggerAlert(action);

            let innerHtml = '';

            if (isActive) {
                innerHtml += `<div class="absolute inset-0 bg-white/20 animate-pulse pointer-events-none"></div>`;
            }

            innerHtml += `
                <div class="w-24 h-24 rounded-full flex items-center justify-center ${isActive ? 'bg-white text-black' : `${action.color} text-white`}">
                    <i data-lucide="${action.icon}" class="w-12 h-12"></i>
                </div>
                <span class="text-2xl font-bold ${isActive ? 'text-white' : 'text-text-main'}">
                    ${action.label}
                </span>
            `;

            btn.innerHTML = innerHtml;
            emergencyGrid.appendChild(btn);
        });

        lucide.createIcons();
    }

    function triggerAlert(action) {
        activeAlertId = action.id;
        renderGrid();

        // Play loud TTS instantly
        if (synth) {
            synth.cancel(); // cancel any ongoing speech
            const utterance = new SpeechSynthesisUtterance(action.text);
            utterance.volume = 1; // max volume
            utterance.rate = 1.2;
            utterance.pitch = 1.5;
            synth.speak(utterance);
        }

        // Vibrate intensely if supported
        if ('vibrate' in navigator) {
            navigator.vibrate([200, 100, 200, 100, 500]);
        }

        setTimeout(() => {
            activeAlertId = null;
            renderGrid();
        }, 3000);
    }

    // Initial render
    renderGrid();
});
