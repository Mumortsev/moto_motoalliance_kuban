FROM python:3.11-slim
WORKDIR /app
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 PORT=80
COPY requirements-build.txt .
RUN pip install --no-cache-dir -r requirements-build.txt
COPY server.py build_site.py index.html ./
COPY assets/ ./assets/
COPY content/ ./content/
COPY images/ ./images/
RUN useradd --system --uid 10001 moto && mkdir -p /app/_site && chown -R moto /app/_site
USER moto
EXPOSE 80
CMD ["sh","-c","python build_site.py && exec python -u server.py"]
