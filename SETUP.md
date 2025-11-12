# Scouting App Setup Instructions

## Prerequisites
- Java 17 or higher
- Node.js 16 or higher
- Maven 3.6 or higher

## Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies and run:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

3. Backend will start on http://localhost:8080
4. H2 Database console: http://localhost:8080/h2-console
   - JDBC URL: jdbc:h2:mem:scoutingdb
   - Username: sa
   - Password: password

## Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm start
   ```

4. Frontend will start on http://localhost:3000

## Application Features

### For Players:
- Register and create profile
- Update personal information (position, club, height, weight, bio)
- View dashboard with profile statistics

### For Scouts:
- Register as scout
- Search players by position, club, nationality
- View player profiles and details
- Access scout dashboard

## API Endpoints

### Authentication
- POST /api/auth/register/player - Register as player
- POST /api/auth/register/scout - Register as scout  
- POST /api/auth/login - User login

### Players
- GET /api/players - Get all players
- GET /api/players/{id} - Get player by ID
- GET /api/players/search - Search players with filters
- PUT /api/players/{id} - Update player profile

## Database Schema

The application uses H2 in-memory database with the following entities:
- User (base class)
- Player (extends User)
- Scout (extends User)
- ScoutReport (for scout evaluations)

## Next Steps for Enhancement

1. Add file upload functionality for player videos/images
2. Implement scout report creation and management
3. Add real-time notifications
4. Implement advanced search with more filters
5. Add player statistics and performance metrics
6. Integrate with external football APIs
7. Add email verification and password reset
8. Implement role-based access control
9. Add pagination for player search results
10. Create admin panel for system management