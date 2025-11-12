from youtube_transcript_api import YouTubeTranscriptApi
from urllib.parse import urlparse, parse_qs

def extract_transcript(youtube_url):
    try:
        parsed_url = urlparse(youtube_url)
        video_id = None

        if 'youtube' in parsed_url.netloc:
            video_id = parse_qs(parsed_url.query).get('v', [None])[0]
        elif 'youtu.be' in parsed_url.netloc:
            video_id = parsed_url.path.lstrip('/')  # remove leading slash

        if not video_id:
            print("❌ Invalid YouTube URL.")
            return None

        print(f"✅ Extracted Video ID: {video_id}")
        transcript = YouTubeTranscriptApi.get_transcript(video_id)
        
        text = ' '.join([segment['text'] for segment in transcript])
        return text, video_id

    except Exception as e:
        print("❌ An error occurred while fetching transcript:", e)
        return None

# Test block (for standalone runs)
if __name__ == "__main__":
    youtube_url = input("Enter YouTube URL: ")
    result = extract_transcript(youtube_url)
    if result:
        transcript, vid_id = result
        print(f"\n📺 Video ID: {vid_id}")
        print("\n📝 Transcript:")
        print(transcript)
    else:
        print("⚠️ No transcript returned.")
