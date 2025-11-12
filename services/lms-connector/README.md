# LMSConnector Microservice

## Description
Microservice pour synchroniser les données depuis les plateformes LMS (Moodle, Canvas, etc.). Il extrait les traces d'apprentissage brutes et les normalise dans un format commun exploitable.

## Technologies
- **Runtime**: Node.js
- **Framework**: Express.js
- **Base de données**: PostgreSQL
- **Authentification**: OAuth2
- **API**: REST

## Installation

```bash
cd services/lms-connector
npm install
```

## Configuration

Copiez `.env.example` vers `.env` et configurez les variables d'environnement.

## Démarrage

```bash
# Développement
npm run dev

# Production
npm start
```

## API Endpoints

### POST /api/lms/sync/moodle
Synchroniser les données depuis Moodle.

**Body:**
```json
{
  "moodleUrl": "https://moodle.example.com",
  "apiKey": "your_api_key",
  "courseIds": [1, 2, 3]
}
```

### POST /api/lms/sync/canvas
Synchroniser les données depuis Canvas.

**Body:**
```json
{
  "canvasUrl": "https://canvas.example.com",
  "accessToken": "your_access_token",
  "courseIds": [1, 2, 3]
}
```

### GET /api/lms/sync/status/:syncId
Obtenir le statut d'une synchronisation.

## Base de données

Le service utilise PostgreSQL pour stocker :
- Les logs de synchronisation
- Les identifiants étudiants
- Les données normalisées des LMS

