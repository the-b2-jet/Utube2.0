const videoGrid = document.getElementById('video-grid');

function renderVideos() {
    videoGrid.innerHTML = ''; 

    videoDatabase.forEach(video => {
        const card = document.createElement('div');
        card.className = 'video-card';
        
        card.innerHTML = `
            <div class="thumbnail-container">
                <img src="${video.thumbnail}" alt="${video.title}">
            </div>
            <div class="video-info">
                <div class="channel-icon"></div>
                <div class="details">
                    <h3>${video.title}</h3>
                    <p>${video.channelName}</p>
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

renderVideos();