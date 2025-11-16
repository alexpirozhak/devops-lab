FROM python:3.12-slim

WORKDIR /app
COPY . .

RUN pip install --no-cache-dir -r requirements.txt

ENV PORT=5050
ENV FLASK_DEBUG=0

EXPOSE 5050

CMD ["python", "app.py"]