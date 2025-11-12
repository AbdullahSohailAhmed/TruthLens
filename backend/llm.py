import google.generativeai as genai
import os
from dotenv import load_dotenv
import traceback
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

# Load environment variables
load_dotenv()
api_key = os.getenv("GOOGLE_API_KEY")
if not api_key:
    raise ValueError("❌ GOOGLE_API_KEY not found in environment variables or .env file")
genai.configure(api_key=api_key)
llm = genai.GenerativeModel("models/gemini-1.5-flash-latest")


def compute_cosine_similarity(text1, text2):
    vectorizer = TfidfVectorizer().fit_transform([text1, text2])
    vectors = vectorizer.toarray()
    return round(cosine_similarity([vectors[0]], [vectors[1]])[0][0] * 100, 2)


def summarize(transcript):
    try:
        print("📏 Transcript length:", len(transcript))
        if len(transcript) > 6000:
            print("⚠️ Transcript too long. Truncating to 6000 characters.")
            transcript = transcript[:6000]

        summarize_prompt = f"""
        You are FactGuard, a factual verification assistant.
        The user has submitted a transcript of a YouTube video.

        ➤ Your job is to:
        1. Detect whether this transcript contains factual claims.
        2. If it is a song, poem, or entertainment content, or lacks fact-checkable information, respond with:
           "This transcript is not a factual account of events or claims that can be fact-checked. It appears to be a song or creative content."
        3. Else, summarize the key points and fact-check the statements using trusted knowledge.
        4. Clearly mark each as:
           ✅ True — short reason
           ❌ False — short counter reason
        5. Provide links to sources if possible.

        --- Transcript Start ---
        {transcript}
        --- Transcript End ---
        """

        response = llm.generate_content(summarize_prompt)
        summary_text = response.text.strip()

        # 🛑 Check if the transcript is non-factual (e.g., a song)
        if "not a factual account" in summary_text.lower() or "appears to be a song" in summary_text.lower():
            print("🎵 Detected non-factual or song content.")
            return summary_text, None  # No similarity score needed

        # ✅ Normal case – compute similarity
        cosine_score = compute_cosine_similarity(transcript, summary_text)
        return summary_text, cosine_score

    except Exception as e:
        print("❌ Gemini summarization failed:")
        traceback.print_exc()
        return "⚠️ Gemini could not generate a summary. Please try again later.", 0
