document.addEventListener('DOMContentLoaded', () => {
    const videoGrid = document.getElementById('video-grid');
    if (videoGrid) {
        renderVideos();
    }
});

function renderVideos() {
    const videoGrid = document.getElementById('video-grid');
    videoGrid.innerHTML = ''; 

    videoDatabase.forEach(video => {
        const card = document.createElement('div');
        card.className = 'video-card';
        
        const thumb = video.thumbnail || 'https://via.placeholder.com/320x180?text=No+Thumbnail';
        
        card.innerHTML = `
            <div class="thumbnail-container">
                <img src="${thumb}" alt="${video.title}">
                <div class="duration-badge">${video.duration}</div>
            </div>
            <div class="video-info">
                <div class="channel-icon" style="background-color: #ccc;"></div>
                <div class="details">
                    <h3>${video.title}</h3>
                    <p class="chan-link" onclick="event.stopPropagation(); window.location.href='channel.html?name=${encodeURIComponent(video.channelName)}'">${video.channelName}</p>
                    <p>${video.views} • ${video.postedAt}</p>

                </div>
            </div>`;

        card.addEventListener('click', () => {
            window.location.href = `watch.html?id=${video.id}`;
        });

        videoGrid.appendChild(card);
    });
}