#use this python code to scrape youtube data

import subprocess
import json
from datetime import datetime

QUERY = "music"
MAX_RESULTS = 90
OUTPUT_FILE = "../js/data.js"


def format_views(views):
    if not views:
        return "0 views"
    if views >= 1_000_000:
        return f"{views / 1_000_000:.1f}M views"
    if views >= 1_000:
        return f"{views / 1_000:.1f}K views"
    return f"{views} views"


def format_duration(seconds):
    if not seconds:
        return "0:00"
    m, s = divmod(seconds, 60)
    h, m = divmod(m, 60)
    return f"{h}:{m:02}:{s:02}" if h else f"{m}:{s:02}"


def time_ago(upload_date):
    if not upload_date:
        return "unknown"
    upload = datetime.strptime(upload_date, "%Y%m%d")
    now = datetime.now()
    days = (now - upload).days
    if days >= 365:
        return f"{days // 365} years ago"
    if days >= 30:
        return f"{days // 30} months ago"
    return f"{days} days ago"


def fetch_channel_logo(channel_id, cache):
    if not channel_id:
        return ""
    if channel_id in cache:
        return cache[channel_id]

    cmd = [
        "yt-dlp",
        f"https://www.youtube.com/channel/{channel_id}",
        "--dump-json",
        "--skip-download"
    ]

    try:
        result = subprocess.run(
            cmd,
            stdout=subprocess.PIPE,
            stderr=subprocess.DEVNULL,
            text=True,
            timeout=15
        )
        data = json.loads(result.stdout)
        thumbnails = data.get("thumbnails") or []
        logo_url = thumbnails[-1]["url"] if thumbnails else ""
        cache[channel_id] = logo_url
        return logo_url
    except Exception:
        cache[channel_id] = ""
        return ""


def fetch_videos():
    channel_cache = {}

    cmd = [
        "yt-dlp",
        f"ytsearch{MAX_RESULTS}:{QUERY}",
        "--dump-json",
        "--skip-download"
    ]

    process = subprocess.Popen(
        cmd,
        stdout=subprocess.PIPE,
        stderr=subprocess.DEVNULL,
        text=True
    )

    videos = []

    for i, line in enumerate(process.stdout, start=1):
        data = json.loads(line)
        video_id = data.get("id")
        channel_id = data.get("channel_id")

        videos.append({
            "id": f"v{i}",
            "yt_id": video_id,
            "title": data.get("title", ""),
            "thumbnail": f"https://i.ytimg.com/vi/{video_id}/hqdefault.jpg",
            "channelName": data.get("channel", ""),
            "channelLogo": fetch_channel_logo(channel_id, channel_cache),
            "views": format_views(data.get("view_count")),
            "postedAt": time_ago(data.get("upload_date")),
            "duration": format_duration(data.get("duration"))
        })

    return videos


def write_js(videos):
    with open(OUTPUT_FILE, "w", encoding="utf-8") as f:
        f.write("const videoDatabase = [\n")
        for v in videos:
            f.write("  {\n")
            for k, val in v.items():
                f.write(f'    {k}: "{val}",\n')
            f.write("  },\n")
        f.write("];\n")
    print(f"[+] Data has been generated → {OUTPUT_FILE}")


if __name__ == "__main__":
    videos = fetch_videos()
    write_js(videos)
