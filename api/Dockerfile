# # Use an official Python runtime as a parent image that supports multi-architecture
# FROM --platform=linux/arm64 python:3.11-slim

# # Set the working directory in the container
# WORKDIR /app

# # Copy the current directory contents into the container at /app
# COPY . /app

# # Install any needed dependencies
# RUN pip install --no-cache-dir -r requirements.txt

# # Make port 4000 available to the world outside the container
# EXPOSE 5000

# # Define environment variable
# ENV FLASK_APP=run.py

# # Run Flask app when the container launches
# CMD ["flask", "run", "--host=0.0.0.0"]


# Use an official Python runtime as a parent image that supports multi-architecture
FROM --platform=linux/arm64 python:3.11-slim

# Set the working directory in the container
WORKDIR /app

# Copy only the requirements file first (leverage caching for dependency installation)
COPY requirements.txt ./

# Install dependencies
RUN pip install --no-cache-dir -r requirements.txt

# Copy the rest of the application code
COPY . .

# Expose the port the Flask app will run on
EXPOSE 5000

# Define environment variable
ENV FLASK_APP=run.py
ENV FLASK_ENV=production

# Run the Flask app when the container launches
CMD ["flask", "run", "--host=0.0.0.0", "--port=5000"]
