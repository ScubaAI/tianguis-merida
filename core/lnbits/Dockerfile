FROM python:3.11-slim

# Install system dependencies
RUN apt-get update && apt-get install -y \
    git \
    curl \
    postgresql-client \
    libpq-dev \
    gcc \
    python3-dev \
    && rm -rf /var/lib/apt/lists/*

# Create lnbits user
RUN useradd -m -s /bin/bash lnbits

# Set working directory
WORKDIR /app

# Clone LNbits repository
RUN git clone https://github.com/lnbits/lnbits.git . && \
    git checkout 0.12.0

# Install Python dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Create necessary directories
RUN mkdir -p /app/data /app/extensions && \
    chown -R lnbits:lnbits /app

# Copy configuration
COPY config/lnbits.env /app/.env

# Switch to lnbits user
USER lnbits

# Expose port
EXPOSE 5000

# Health check
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD curl -f http://localhost:5000 || exit 1

# Start LNbits
CMD ["python", "-m", "uvicorn", "lnbits.app:create_app", "--host", "0.0.0.0", "--port", "5000"]
