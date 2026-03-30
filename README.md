# EventZen 

## Overview
EventZen is a full-stack event management system where users can create, manage, and book events.

## Tech Stack
- Backend: ASP.NET Core Web API
- Frontend: React (Vite)
- Database: MySQL
- Authentication: JWT
- Containerization: Docker

## Features
- Admin, Vendor, Customer roles
- Event creation & management
- Venue management
- Booking system
- Secure authentication

## Project Structure
- backend/ → .NET API
- frontend/ → React app
- auth-service/ → Authentication service
- docker-compose.yml → Container orchestration

## How to Run

### Without Docker
1. Run backend- dotnet run
2. Run frontend - npm run dev
3. Run auth-service- node index.js

### With Docker
1. docker-compose up --build

## API Testing
Bruno collection included inside `/EventZen`

---

## Author
Neelakshi Lahiri