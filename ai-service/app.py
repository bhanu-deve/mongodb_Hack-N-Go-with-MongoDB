from flask import Flask, request, jsonify
from schema_analyzer import analyze_schema

app = Flask(__name__)

@app.route('/analyze', methods=['POST'])
def analyze():
    payload = request.get_json() or {}
    schema = payload.get('schema')
    result = analyze_schema(schema)
    return jsonify(result)

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
