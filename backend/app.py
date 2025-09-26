from flask import Flask, request, jsonify

from business import get_data

app = Flask(__name__)

@app.route('/')
def welcome_to_app():
    return 'Hello, Welcome to my docker application.!'

@app.route('/api', methods=['GET'])
def api():
    data = get_data()
    return jsonify({'data': data})

@app.route('/submit', methods=['POST'])
def submit():
    name = request.form.get('name')
    if not name:
        return jsonify({'error': 'Name is required'}), 400
    
    with open("names.txt", "a") as f:
        f.write(name + "\n")

    return jsonify({'message': f'{name} added successfully!'})

if __name__ == '__main__':
    app.run(port=8000, host='0.0.0.0', debug=True)
