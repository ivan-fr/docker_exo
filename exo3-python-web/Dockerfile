FROM python:3.12-slim

WORKDIR /app

# Installation des dépendances
RUN pip install flask

# Copie du code source
COPY app.py .

# Exposition du port
EXPOSE 5000

CMD ["python", "app.py"]
