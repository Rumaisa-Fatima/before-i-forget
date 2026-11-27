from flask import Flask, render_template, request, redirect
import json
from pathlib import Path

app = Flask(__name__)
FILE = Path(__file__).parent / 'memories.json'

def load_memories():
    with FILE.open() as file:
        return json.load(file)

@app.route('/')
def home():
    return render_template('index.html', memories=load_memories()[::-1])

@app.route('/submit', methods=['POST'])
def submit():
    memory = request.form.get('memory', '').strip()
    drawing = request.form.get('drawing', '')
    category = request.form.get('category', 'Other')
    if memory and len(memory) <= 1000:
        memories = load_memories()
        memories.append({'text': memory, 'drawing': drawing if drawing.startswith('data:image/png;base64,') and len(drawing) < 2000000 else '', 'category': category})
        with FILE.open('w') as file:
            json.dump(memories, file, indent=2)
    return redirect('/')

if __name__ == '__main__':
    app.run(port=5001)
