# Transcription API

A minimal API service that mocks audio transcription and stores results in MongoDB.

## Endpoints

- `POST /api/transcription` → Mock transcription
- `POST /api/azure-transcription` → Azure (or mocked) transcription
- `GET /api/transcriptions` → Last 30 days

## MongoDB Indexing

To ensure efficient queries, especially when dealing with a large dataset (e.g., 100M+ records), the following index is used on the createdAt field:

TranscriptionSchema.index({ createdAt: 1 });

This allows efficient querying of transcriptions based on the creation date, ensuring the query for the last 30 days is fast.

# Scalability & System Design

To handle 10k+ concurrent requests, the following design considerations should be implemented:

Caching: Implement a caching layer (e.g., Redis) to store frequently accessed data like recent transcriptions or audio metadata, reducing the load on the database and speeding up response times.

Queues: Use a message queue (e.g., RabbitMQ, AWS SQS) for handling audio transcription tasks asynchronously. This would help prevent blocking the main API process, ensuring high throughput and avoiding overload during peak times.

Containerization & Autoscaling: Deploy the service in containers (Docker) and use Kubernetes for autoscaling to handle traffic spikes. This would allow the system to automatically scale the number of API instances based on the incoming request load.
