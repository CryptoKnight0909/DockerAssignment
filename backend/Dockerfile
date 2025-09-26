FROM python:3.8-slim-buster

# Set workdir early
WORKDIR /home/palak09/DockerAssignment/backend

# Copy only requirements first (better cache)
COPY requirements.txt requirements.txt
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the backend code
COPY . .

# Default command
ENTRYPOINT [ "python" ]
CMD [ "app.py" ]
