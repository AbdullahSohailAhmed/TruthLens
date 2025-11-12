from flask import Flask, request, jsonify
from flask_cors import CORS
from transcript import extract_transcript  # assumes it returns (transcript_text, video_id)
from llm import summarize  # assumes it returns (summary, cosine_similarity)
import re
import uuid

app = Flask(__name__)
CORS(app, resources={r"/chat": {"origins": "*"}})

@app.route('/chat', methods=['POST'])
def chat():
    try:
        url = request.form.get('user_message')
        print(f"Received URL: {url}")
        if not url:
            return jsonify({'error': "No URL provided", 'fact_checks': [], 'vid_id': None}), 400

        context = extract_transcript(url)
        if not context:
            return jsonify({'error': "Transcript not found", 'fact_checks': [], 'vid_id': None}), 400

        transcript_text, vid_id = context
        summary, similarity_score = summarize(transcript_text)

        print("Summary:", summary)
        print("Cosine Similarity:", similarity_score)

        # Detect non-factual content (based on Gemini response)
        if similarity_score is None or "not a factual account" in summary.lower():
            return jsonify({
                'fact_checks': [{
                    'claim': 'Non-Factual Content',
                    'status': 'disputed',
                    'explanation': summary,
                    'sources': []
                }],
                'vid_id': vid_id,
                'similarity_score': similarity_score,
                'debug_id': str(uuid.uuid4())
            })

        # Extract ✅ verified / ❌ false claims
        fact_checks = []
        for line in summary.split('\n'):
            line = line.strip()
            if line.startswith('✅'):
                status = 'verified'
            elif line.startswith('❌'):
                status = 'false'
            else:
                continue

            parts = re.split(r'—|-', line[2:], maxsplit=1)
            claim = parts[0].strip()
            explanation = parts[1].strip() if len(parts) > 1 else ''
            sources = re.findall(r'https?://\S+', line)
            fact_checks.append({
                'claim': claim,
                'status': status,
                'explanation': explanation,
                'sources': sources
            })

        return jsonify({
            'fact_checks': fact_checks,
            'vid_id': vid_id,
            'similarity_score': similarity_score,
            'debug_id': str(uuid.uuid4())
        })

    except Exception as e:
        print("❌ Error:", e)
        return jsonify({'error': str(e), 'fact_checks': [], 'vid_id': None}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5001)
