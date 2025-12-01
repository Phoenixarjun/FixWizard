FROM python:3.11-slim

# Install Node.js and pnpm
RUN apt-get update && apt-get install -y curl git build-essential
RUN curl -fsSL https://deb.nodesource.com/setup_18.x | bash -
RUN apt-get install -y nodejs
RUN npm install -g pnpm

# Install Docker CLI (for sibling containers if needed)
RUN apt-get install -y docker.io

# Install Ollama client (optional, assuming binary availability)
RUN curl -fsSL https://ollama.com/install.sh | sh

# Set working directory
WORKDIR /workspace

# Copy requirements first for caching
COPY backend/requirements.txt /workspace/backend/requirements.txt
RUN pip install -r /workspace/backend/requirements.txt

# Expose ports
EXPOSE 8000 3000
