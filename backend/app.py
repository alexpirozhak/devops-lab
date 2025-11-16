from flask import Flask, request, jsonify
from flask_cors import CORS
from worker import process_task
import os

app = Flask(__name__)
CORS(app)

@app.route("/health", methods=["GET"])
def health():
    return jsonify({"status": "ok"}), 200

@app.route("/process", methods=["POST"])
def process():
    """
    Очікує JSON: {"input": <число або рядок>, "mode": "normal"|"heavy"|"leak"|"crash", "duration": <секунди>}
    """
    data = request.get_json(force=True, silent=True) or {}
    inp = data.get("input")
    mode = data.get("mode", "normal")
    duration = float(data.get("duration", 0))

    try:
        result = process_task(inp, mode=mode, duration=duration)
        return jsonify({"result": result, "mode": mode}), 200
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5050))
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    app.run(host="0.0.0.0", port=port, debug=debug)