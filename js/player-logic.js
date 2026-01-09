document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const videoId = params.get('id');
    
    const video = videoDatabase.find(v => v.id === videoId);

    if (video) {
        document.title = video.title;
        
        const titleEl = document.getElementById('watch-title');
        const viewsEl = document.getElementById('watch-views');
        const chanEl = document.getElementById('watch-channel');
        const playerEl = document.getElementById('player-slot');

        if (titleEl) titleEl.innerText = video.title;
        if (viewsEl) viewsEl.innerText = `${video.views} • ${video.postedAt}`;
        if (chanEl) chanEl.innerHTML = `<p style="font-size: 20px; font-style: bold;" class="chan-link" onclick="event.stopPropagation(); window.location.href='channel.html?name=${encodeURIComponent(video.channelName)}'">${video.channelName}</p>`;
        if (playerEl) {
    playerEl.innerHTML = `
        <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/${video.yt_id}?autoplay=1" 
            title="YouTube video player" 
            frameborder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" 
            allowfullscreen
            style="border-radius: 12px;">
        </iframe>
    `;

    const avatarEl = document.getElementById('watch-avatar');

    if (avatarEl && video.channel_avatar) {
        avatarEl.innerHTML = `<img src="${video.channel_avatar}" style="width:100%; height:100%; object-fit:cover;">`;
    } else if (avatarEl) {
        avatarEl.style.backgroundColor = "#5c6bc0";
    }
}
        setupInteractions(video.id, video.channelName);
        renderSuggestions();
    } else {
        console.error("Video not found in database!");
    }
});

function setupInteractions(vidId, channelName) {
    const interactionBar = document.querySelector('.interaction-bar');
    if (!interactionBar) return;

    interactionBar.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn) return;

        if (btn.id === 'like-btn') {
            const isNowActive = btn.classList.toggle('active');
            localStorage.setItem(`liked_${vidId}`, isNowActive);
            
            if (isNowActive) {
                const dislikeBtn = document.getElementById('dislike-btn');
                if (dislikeBtn) dislikeBtn.classList.remove('active');
                localStorage.setItem(`disliked_${vidId}`, false);
            }
        }

        if (btn.id === 'dislike-btn') {
            const isNowDisliked = btn.classList.toggle('active');
            localStorage.setItem(`disliked_${vidId}`, isNowDisliked);
            
            if (isNowDisliked) {
                const likeBtn = document.getElementById('like-btn');
                if (likeBtn) likeBtn.classList.remove('active');
                localStorage.setItem(`liked_${vidId}`, false);
            }
        }

        if (btn.id === 'sub-btn') {
            const isSubbed = btn.classList.toggle('subscribed');
            btn.innerText = isSubbed ? 'Subscribed' : 'Subscribe';
            localStorage.setItem(`sub_${channelName}`, isSubbed);
        }
    });

    const likeBtn = document.getElementById('like-btn');
    const dislikeBtn = document.getElementById('dislike-btn');
    const subBtn = document.getElementById('sub-btn');

    if (likeBtn && localStorage.getItem(`liked_${vidId}`) === 'true') {
        likeBtn.classList.add('active');
    }
    
    if (dislikeBtn && localStorage.getItem(`disliked_${vidId}`) === 'true') {
        dislikeBtn.classList.add('active');
    }

    if (subBtn && localStorage.getItem(`sub_${channelName}`) === 'true') {
        subBtn.innerText = 'Subscribed';
        subBtn.classList.add('subscribed');
    }
}

function renderSuggestions() {
    const list = document.getElementById('suggested-list');
    if (!list) return;

    list.innerHTML = '';
    
    videoDatabase.forEach(v => {
        const card = document.createElement('div');
        card.className = 'suggested-card';
        card.innerHTML = `
            <div class="thumbnail-container" style="width: 168px; height: 94px; flex-shrink: 0;">
                <img src="${v.thumbnail}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
                <div class="duration-badge" style="font-size:10px;">${v.duration}</div>
            </div>
            <div class="info">
                <h3 style="font-size: 14px; margin: 0; color: var(--text-color);">${v.title}</h3>
                <p style="font-size: 12px; color: gray; margin: 4px 0 0 0;">${v.channelName}</p>
                <p style="font-size: 12px; color: gray;">${v.views}</p>
            </div>
        `;
        card.onclick = () => window.location.href = `watch.html?id=${v.id}`;
        list.appendChild(card);
    });
}