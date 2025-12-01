FROM python:3.11-slim

WORKDIR /app

# Install testing dependencies
RUN pip install pytest pytest-cov

# Copy the test runner
COPY run_tests.py /app/run_tests.py

# Default command
CMD ["python", "run_tests.py"]
