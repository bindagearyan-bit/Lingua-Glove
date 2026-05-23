document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // DOM Elements
    const toggleHardwareBtn = document.getElementById('toggleHardwareBtn');
    const sensorActiveState = document.getElementById('sensorActiveState');
    const sensorInactiveState = document.getElementById('sensorInactiveState');
    const activityIcon = document.getElementById('activityIcon');

    const muteBtn = document.getElementById('muteBtn');
    const volumeIcon = document.getElementById('volumeIcon');

    const transcriptionLog = document.getElementById('transcriptionLog');
    const emptyLog = document.getElementById('emptyLog');

    // State
    let sensorActive = false;
    let isTTSMuted = false;
    let intervalId = null;
    const synth = window.speechSynthesis;

    // Toggle Hardware Connection (Simulation for now)
    toggleHardwareBtn.addEventListener('click', () => {
        sensorActive = !sensorActive;

        if (sensorActive) {
            // UI Updates for Active State
            toggleHardwareBtn.textContent = "Stop Receiving";
            toggleHardwareBtn.className = "mt-6 w-full py-4 rounded-xl font-bold transition-all bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30";

            sensorActiveState.style.display = 'flex';
            sensorInactiveState.style.display = 'none';

            activityIcon.classList.replace('text-text-muted', 'text-green-500');

            // Start Mock Interval (simulating Socket.io / Hardware)
            intervalId = setInterval(() => {
                const signs = ["Hello", "How are you", "I need water", "Thank you", "Emergency"];
                const randomSign = signs[Math.floor(Math.random() * signs.length)];
                handleNewSign(randomSign);
            }, 5000);

        } else {
            // UI Updates for Inactive State
            toggleHardwareBtn.textContent = "Connect Hardware Simulator";
            toggleHardwareBtn.className = "btn-primary mt-6 w-full py-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2";

            sensorActiveState.style.display = 'none';
            sensorInactiveState.style.display = 'flex';

            activityIcon.classList.replace('text-green-500', 'text-text-muted');

            // Clear Mock Interval
            if (intervalId) clearInterval(intervalId);
        }
    });

    // Mute / Unmute TTS
    muteBtn.addEventListener('click', () => {
        isTTSMuted = !isTTSMuted;

        if (isTTSMuted) {
            volumeIcon.setAttribute('data-lucide', 'volume-x');
            muteBtn.classList.replace('text-brand-orange', 'text-text-muted');
        } else {
            volumeIcon.setAttribute('data-lucide', 'volume-2');
            muteBtn.classList.replace('text-text-muted', 'text-brand-orange');
        }

        // Re-render icon
        lucide.createIcons();
    });

    // Process New Sign
    function handleNewSign(text) {
        // 1. Hide empty log message
        if (emptyLog) emptyLog.style.display = 'none';

        // 2. Create Message Element
        const timeString = new Date().toLocaleTimeString();
        const isEmergency = text === "Emergency";

        const msgDiv = document.createElement('div');
        msgDiv.className = `p-4 rounded-xl border animate-fade-in-up ${isEmergency
                ? "bg-red-500/10 border-red-500 text-red-500 shadow-[0_0_15px_rgba(239,68,68,0.3)]"
                : "bg-white/5 border-white/10"
            }`;

        // Build inner HTML
        let innerHtml = `
            <div class="flex justify-between items-start mb-1">
                <span class="text-xs opacity-50">${timeString}</span>
        `;

        if (isEmergency) {
            innerHtml += `<i data-lucide="alert-triangle" class="w-4 h-4"></i>`;
        }

        innerHtml += `
            </div>
            <p class="text-lg">${text}</p>
        `;

        msgDiv.innerHTML = innerHtml;
        transcriptionLog.appendChild(msgDiv);

        // Scroll to bottom
        transcriptionLog.scrollTop = transcriptionLog.scrollHeight;

        // Re-render icons if needed
        if (isEmergency) lucide.createIcons();

        // 3. TTS Playback
        if (!isTTSMuted && 'speechSynthesis' in window) {
            const utterThis = new SpeechSynthesisUtterance(text);
            if (isEmergency) {
                utterThis.volume = 1;
                utterThis.rate = 1.2;
                utterThis.pitch = 1.5;
            }
            synth.speak(utterThis);
        }

        // 4. Haptic Feedback
        if ("vibrate" in navigator) {
            navigator.vibrate(50);
        }
    }
});
