"""
=============================================
  Flask-сервер для лендинга AI-разработчика
  Запуск: python app.py
=============================================
"""

from flask import Flask, render_template

# Создаём приложение Flask
app = Flask(__name__)


# Главная страница — отдаёт HTML-шаблон
@app.route("/")
def index():
    return render_template("index.html")


# Запуск сервера
if __name__ == "__main__":
    print("=" * 50)
    print("  Сервер запущен!")
    print("  Откройте в браузере: http://127.0.0.1:5000")
    print("=" * 50)
    app.run(debug=True)
