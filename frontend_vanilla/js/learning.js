document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();

    const signs = [
        { id: 'water', name: 'Water (W)', description: 'Index, Middle, and Ring fingers are straight up. Thumb holds Pinky down.', difficulty: 'Medium', animationUrl: '../public/signs/w_finger.png' },
        { id: 'hi', name: 'Hi (5 fingers up)', description: 'All 5 fingers are extended straight up.', difficulty: 'Easy', animationUrl: '../public/signs/thumb_only.png' },
        { id: 'how_are_you', name: 'How are you? (Ring finger down)', description: 'Only the ring finger is bent down, all other fingers are straight up.', difficulty: 'Medium', animationUrl: '../public/signs/index_only.png' },
        { id: 'friends', name: 'Let\'s be friends (Pinky & Ring down)', description: 'Pinky finger and ring finger are down, while others are up.', difficulty: 'Hard', animationUrl: '../public/signs/pinky_only.png' },
        { id: 'help', name: 'Help (Fist closed)', description: 'All five fingers are completely bent into a tight fist.', difficulty: 'Easy', animationUrl: '../public/signs/fist.png' },
    ];

    const signListContainer = document.getElementById('signList');
    const emptyState = document.getElementById('emptyState');
    const activeSignState = document.getElementById('activeSignState');

    // Elements to update
    const signImage = document.getElementById('signImage');
    const signTitle = document.getElementById('signTitle');
    const signDesc = document.getElementById('signDesc');

    let activeSignId = null;

    // Render List
    function renderList() {
        signListContainer.innerHTML = '';
        signs.forEach(sign => {
            const btn = document.createElement('button');
            const isActive = activeSignId === sign.id;

            btn.className = `w-full text-left p-4 rounded-xl border transition-all duration-300 ${isActive
                    ? 'bg-brand-blue/20 border-brand-blue shadow-[0_0_15px_rgba(77,159,255,0.2)]'
                    : 'bg-white/5 border-transparent hover:bg-white/10'
                }`;

            btn.onclick = () => selectSign(sign);

            const diffColor = sign.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' : 'bg-orange-500/20 text-orange-400';

            btn.innerHTML = `
                <div class="flex justify-between items-center">
                    <span class="font-bold text-lg">${sign.name}</span>
                    <span class="text-xs px-2 py-1 rounded-full ${diffColor}">
                        ${sign.difficulty}
                    </span>
                </div>
            `;

            signListContainer.appendChild(btn);
        });
    }

    function selectSign(sign) {
        activeSignId = sign.id;
        renderList(); // re-render selection highlights

        // Switch Views
        emptyState.style.display = 'none';
        activeSignState.style.display = 'block';

        // Update Content
        // Handle images relative path since they were in public/ signs folder
        signImage.src = sign.animationUrl.replace('../public/', '../');
        signImage.alt = sign.name;
        signTitle.textContent = sign.name;
        signDesc.textContent = sign.description;
    }

    // Initial render
    renderList();
});
