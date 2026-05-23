document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const voiceSelect = document.getElementById('voiceSelect');
    const pitchSlider = document.getElementById('pitchSlider');
    const pitchVal = document.getElementById('pitchVal');
    const rateSlider = document.getElementById('rateSlider');
    const rateVal = document.getElementById('rateVal');
    const testInput = document.getElementById('testInput');
    const testBtn = document.getElementById('testBtn');

    let voices = [];

    function populateVoices() {
        voices = window.speechSynthesis.getVoices();
        voiceSelect.innerHTML = '';

        voices.forEach((voice, i) => {
            const option = document.createElement('option');
            option.value = i;
            option.textContent = `${voice.name} (${voice.lang})`;
            voiceSelect.appendChild(option);
        });
    }

    populateVoices();
    if (speechSynthesis.onvoiceschanged !== undefined) {
        speechSynthesis.onvoiceschanged = populateVoices;
    }

    // Update Slider UI Values
    pitchSlider.addEventListener('input', (e) => {
        pitchVal.textContent = parseFloat(e.target.value).toFixed(1);
    });

    rateSlider.addEventListener('input', (e) => {
        rateVal.textContent = parseFloat(e.target.value).toFixed(1);
    });

    // Handle Play
    testBtn.addEventListener('click', () => {
        if (!testInput.value) return;

        const utterance = new SpeechSynthesisUtterance(testInput.value);
        if (voices.length > 0) {
            utterance.voice = voices[voiceSelect.value];
        }
        utterance.pitch = parseFloat(pitchSlider.value);
        utterance.rate = parseFloat(rateSlider.value);

        window.speechSynthesis.speak(utterance);
    });
});
