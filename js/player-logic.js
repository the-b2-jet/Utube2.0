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
        const avatarEl = document.getElementById('watch-avatar');

        if (titleEl) titleEl.innerText = video.title;
        if (viewsEl) viewsEl.innerText = `${video.views} • ${video.postedAt}`;
        if (chanEl) chanEl.innerHTML = `<p style="font-size: 20px; font-style: bold;" class="chan-link" onclick="event.stopPropagation(); window.location.href='channel.html?name=${encodeURIComponent(video.channelName)}'">${video.channelName}</p>`;
        if (playerEl) {
            playerEl.innerHTML = `
                <iframe width="100%" height="100%" 
                    src="https://www.youtube.com/embed/${video.yt_id}?autoplay=1" 
                    frameborder="0" allowfullscreen style="border-radius: 12px;">
                </iframe>
            `;
        }

        if (avatarEl) {
            if (video.channel_avatar) {
                avatarEl.innerHTML = `<img src="${video.channel_avatar}" style="width:100%; height:100%; object-fit:cover; border-radius:50%;">`;
            } else {
                avatarEl.style.backgroundColor = "#5c6bc0";
            }
        }
        
        setupInteractions(video.id, video.channelName, video.yt_id);
        renderSuggestions();
    }
});

function setupInteractions(vidId, channelName, ytId) {
    const interactionBar = document.querySelector('.interaction-bar');
    const shareBtn = document.getElementById('share-btn');
    if (!interactionBar) return;

    if (shareBtn) {
        shareBtn.onclick = (e) => {
            e.stopPropagation();
            const ytLink = "https://www.youtube.com/watch?v=" + ytId;
            navigator.clipboard.writeText(ytLink).then(() => {
                const originalHTML = shareBtn.innerHTML;
                shareBtn.innerHTML = "<span>✅</span> Copied Link!";
                shareBtn.classList.add('active');
                setTimeout(() => {
                    shareBtn.innerHTML = originalHTML;
                    shareBtn.classList.remove('active');
                }, 2000);
            });
        };
    }

    interactionBar.addEventListener('click', (e) => {
        const btn = e.target.closest('button');
        if (!btn || btn.id === 'share-btn') return;

        if (btn.id === 'like-btn') {
            const active = btn.classList.toggle('active');
            localStorage.setItem(`liked_${vidId}`, active);
            if (active) {
                document.getElementById('dislike-btn')?.classList.remove('active');
                localStorage.setItem(`disliked_${vidId}`, false);
            }
        }

        if (btn.id === 'dislike-btn') {
            const active = btn.classList.toggle('active');
            localStorage.setItem(`disliked_${vidId}`, active);
            if (active) {
                document.getElementById('like-btn')?.classList.remove('active');
                localStorage.setItem(`liked_${vidId}`, false);
            }
        }

        if (btn.id === 'sub-btn') {
            const subbed = btn.classList.toggle('subscribed');
            btn.innerText = subbed ? 'Subscribed' : 'Subscribe';
            localStorage.setItem(`sub_${channelName}`, subbed);
        }
    });

    const l = document.getElementById('like-btn');
    const d = document.getElementById('dislike-btn');
    const s = document.getElementById('sub-btn');

    if (l && localStorage.getItem(`liked_${vidId}`) === 'true') l.classList.add('active');
    if (d && localStorage.getItem(`disliked_${vidId}`) === 'true') d.classList.add('active');
    if (s && localStorage.getItem(`sub_${channelName}`) === 'true') {
        s.innerText = 'Subscribed';
        s.classList.add('subscribed');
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
            <div class="thumbnail-container" style="width: 168px; height: 94px; flex-shrink: 0; position: relative;">
                <img src="${v.thumbnail}" style="width:100%; height:100%; object-fit:cover; border-radius:8px;">
                <div class="duration-badge" style="font-size:10px; position: absolute; bottom: 4px; right: 4px; background: rgba(0,0,0,0.8); color: #fff; padding: 2px 4px; border-radius: 4px;">${v.duration}</div>
            </div>
            <div class="info">
                <h3 style="font-size: 14px; margin: 0; color: var(--text-color); display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden;">${v.title}</h3>
                <p style="font-size: 12px; color: var(--meta-color); margin: 4px 0 0 0;">${v.channelName}</p>
                <p style="font-size: 12px; color: var(--meta-color);">${v.views}</p>
            </div>
        `;
        card.onclick = () => window.location.href = `watch.html?id=${v.id}`;
        list.appendChild(card);
    });
}