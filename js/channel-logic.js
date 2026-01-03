document.addEventListener('DOMContentLoaded', () => {
    const params = new URLSearchParams(window.location.search);
    const channelName = params.get('name');

    const channelVideos = videoDatabase.filter(v => v.channelName === channelName);

    if (channelVideos.length > 0) {
        const firstVid = channelVideos[0];
        
        document.title = `${channelName} - Utube`;
        document.getElementById('chan-name').innerText = channelName;
        document.getElementById('chan-logo').src = firstVid.channel_avatar;
        
        document.getElementById('channel-banner').style.backgroundImage = `url('https://via.placeholder.com/1500x300?text=${channelName}')`;

        renderChannelFeed(channelVideos);
    }
});

function renderChannelFeed(videos) {
    const grid = document.getElementById('channel-video-grid');
    grid.innerHTML = '';

    videos.forEach(video => {
        const card = document.createElement('div');
        card.className = 'video-card';
        card.innerHTML = `
            <div class="thumbnail-container">
                <img src="${video.thumbnail}">
                <div class="duration-badge">${video.duration}</div>
            </div>
            <div class="video-info">
                <div class="details">
                    <h3>${video.title}</h3>
                    <p>${video.views} • ${video.postedAt}</p>
                </div>
            </div>
        `;
        card.onclick = () => window.location.href = `watch.html?id=${video.id}`;
        grid.appendChild(card);
    });
}