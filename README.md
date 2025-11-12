# Scouting App - Monolithic Application

## Overview
A monolithic web application connecting football players with scouts for talent discovery and recruitment.

## Architecture
- **Frontend**: React 18 with TypeScript
- **Backend**: Spring Boot 3.x with Java 17
- **Database**: H2 (dev) / PostgreSQL (prod)
- **Authentication**: JWT-based
- **Build**: Maven for backend, npm for frontend

## Features

### Mobile Application
- Native iOS/Android experience
- Player registration and profile management
- Scout registration and dashboard
- Player search and filtering
- JWT-based authentication
- Role-based access control
- Touch-optimized interface
- Secure token storage
- Tab-based navigation

## Project Structure
```
scouting_app/
├── backend/                 # Spring Boot API
│   ├── src/main/java/
│   ├── src/main/resources/
│   └── pom.xml
├── mobile/                 # React Native mobile app
│   ├── src/
│   ├── App.js
│   └── package.json
└── README.md
```

## Getting Started

### Backend (Required)
1. `cd backend && mvn spring-boot:run`
2. Backend API runs on http://localhost:8080

### Mobile Application
1. `cd mobile && npm install`
2. `npx expo start`
3. Scan QR code with Expo Go app