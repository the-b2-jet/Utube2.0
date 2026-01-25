# 📺 Utube 2.0 - Video Streaming Platform Clone

A modern, fully responsive YouTube clone built with pure HTML, CSS, and Vanilla JavaScript. This project features a dynamic video player, theme switching, and real-time search functionality.

![Version](https://img.shields.io/badge/version-2.0.0-red)
![License](https://img.shields.io/badge/license-MIT-blue)

---

## 🚀 Key Features

* **🏠 Dynamic Feed:** Automatic rendering of video cards from a central database.
* **🌓 Adaptive Theme:** Seamless transition between Light and Dark modes with persistent storage (`localStorage`).
* **🔍 Live Search:** Real-time filtering of videos as you type in the search bar.
* **🎥 Interactive Player:** Custom watch page logic with dynamic YouTube embeds and video metadata.
* **🔗 Smart Sharing:** One-click "Copy Link" functionality that builds valid YouTube URLs using string concatenation.
* **📱 Responsive Design:** Collapsible sidebar and flexible grid layouts for various screen sizes.
* **👤 Channel Pages:** Dedicated layouts for creators showing their specific video uploads.

---

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3 (Custom Variables, Flexbox, Grid)
* **Logic:** JavaScript (ES6+, DOM Manipulation, Clipboard API)
* **Data:** JSON-based local database for mock streaming data.

---

## 📸 Screenshots
## Home page/ feed
<img width="1278" height="1022" alt="Home Page" src="https://github.com/user-attachments/assets/a9bf227c-29fe-45a7-b208-1ce500f47cb8" />

## Video player

<img width="1280" height="1024" alt="video_player" src="https://github.com/user-attachments/assets/ff7cff51-cc89-4101-af45-8dd2e2624031" />


---

## 📂 Project Structure

```text
Utube2.0/
├── scripts/
│   ├── python-YTScraper.py # Custom Youtube scraping script
├── css/
│   ├── global.css      # Core styles and variables
│   ├── feed.css        # Home page grid and cards
│   ├── watch.css       # Video player and sidebar
│   └── channel.css     # Creator profile styles
├── js/
│   ├── data.js         # Central video database
│   ├── main.js         # Theme, Sidebar, and Live Search
│   ├── render-feed.js  # Grid rendering logic
│   └── player-logic.js # Watch page interactions
├── index.html          # Home Page
├── watch.html          # Video Player Page
└── channel.html        # Creator Page
