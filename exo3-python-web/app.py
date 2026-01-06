from flask import Flask
import os

app = Flask(__name__)

@app.route('/')
def hello():
    return f"Hello form Docker Web App! Running on port 5000."

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
