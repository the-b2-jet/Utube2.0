document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('video-grid')) {
        renderVideos(videoDatabase); 
    }
});

function renderVideos(videosToRender) {
    const videoGrid = document.getElementById('video-grid');
    if (!videoGrid) return;

    videoGrid.innerHTML = ''; 

    videosToRender.forEach(video => {
        const card = document.createElement('div');
        card.className = 'video-card';
        
        const thumb = video.thumbnail || 'https://via.placeholder.com/320x180?text=No+Thumbnail';
        const avatar = video.channel_avatar || 'https://via.placeholder.com/36';
        
        card.innerHTML = `
            <div class="thumbnail-container">
                <img src="${thumb}" alt="thumbnail">
                <div class="duration-badge">${video.duration}</div>
            </div>
            <div class="video-info">
                <div class="channel-icon">
                    <img src="${avatar}" style="width:100%; height:100%; object-fit:cover;">
                </div>
                <div class="details">
                    <h3>${video.title}</h3>
                    <p class="chan-link">${video.channelName}</p>
                    <p>${video.views} • ${video.postedAt}</p>
                </div>
            </div>
        `;

        card.addEventListener('click', () => {
            window.location.href = `watch.html?id=${video.id}`;
        });

        videoGrid.appendChild(card);
    });
}

window.renderVideos = renderVideos;