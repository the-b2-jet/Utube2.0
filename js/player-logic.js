document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const videoId = params.get('id');
    const video = videoDatabase.find(v => v.id === videoId);

    if (video) {
        document.getElementById('watch-title').innerText = video.title;
        document.getElementById('watch-views').innerText = video.views;
        document.getElementById('watch-channel').innerText = video.channelName;
        document.getElementById('player-slot').innerHTML = `<h1>Playing: ${video.id}</h1>`;
        
        renderSuggestions();
    }
});

function renderSuggestions() {
    const list = document.getElementById('suggested-list');
    videoDatabase.forEach(v => {
        const div = document.createElement('div');
        div.className = 'suggested-card';
        div.innerHTML = `
            <img src="${v.thumbnail}" class="thumb">
            <div class="info">
                <h3>${v.title}</h3>
                <p style="font-size:12px; color:gray;">${v.channelName}</p>
            </div>
        `;
        div.onclick = () => window.location.href = `watch.html?id=${v.id}`;
        list.appendChild(div);
    });
}