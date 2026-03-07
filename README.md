CampusTrack

Digital Asset Recovery Platform for College Campuses 


A full-stack web application designed to digitize and streamline the lost-and-found management process within educational institutions. 

Overview
CampusTrack is a centralized digital platform that helps students and administrators efficiently manage lost and found items within a campus environment. Instead of relying on manual registers or notice boards, the system provides a structured and secure way to report lost items, post found items, search records, and submit claim requests.
The platform improves transparency, reduces administrative workload, and increases the probability of recovering misplaced belongings through an organized digital system.
Key Features
• Secure user authentication system
• Post lost items with description and location
• Post found items with image upload
• Item search using keywords and categories
• Status tracking (Lost / Found / Resolved)
• Claim request submission
• Admin verification and approval system
• Responsive and user-friendly interface
• Cloud-based deployment for accessibility
Technology Stack
Frontend
React.js
Tailwind CSS
Backend
Node.js
Express.js
Database
MongoDB
Mongoose ODM
Authentication
JSON Web Token (JWT)
Cloud Services
Render / Azure – Backend Hosting
Vercel – Frontend Hosting
Cloudinary – Image Storage
Version Control
GitHub
System Architecture
Copy code

Users (Students / Admin)
        │
        ▼
React Frontend (UI)
        │
        ▼
Node.js + Express Backend (REST APIs)
        │
        ▼
MongoDB Database
        │
        ▼
Cloudinary Image Storage
The frontend communicates with the backend through RESTful APIs. The backend handles authentication, item management, and claim processing while storing data in MongoDB.
Project Structure
Copy code

CampusTrack
│
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.js
│   └── package.json
│
├── backend
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── middleware
│   └── server.js
│
└── README.md
Installation Guide
1. Clone Repository
Bash
Copy code
git clone https://github.com/yourusername/campustrack.git
cd campustrack
2. Backend Setup
Bash
Copy code
cd backend
npm install
Create .env file:
Copy code

PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret
Run backend:
Copy code

npm start
3. Frontend Setup
Copy code

cd frontend
npm install
npm start
Frontend runs on:
Copy code


Future Enhancements
• AI-based automatic matching of lost and found items
• Email or push notification alerts
• QR-code based item verification
• Mobile application support
• Integration with college ERP systems
• Advanced analytics dashboard
Conclusion
CampusTrack provides a modern digital solution to the traditional lost-and-found process in educational institutions. By integrating secure authentication, database management, and cloud deployment, the platform improves efficiency, transparency, and accessibility within campus environments.
http://localhost:3000
Backend runs on:
Copy code

http://localhost:5000
API Endpoints
Authentication
POST /api/auth/register
POST /api/auth/login
Items
POST /api/items
GET /api/items
GET /api/items/:id
DELETE /api/items/:id
Claims
POST /api/claims
GET /api/claims
PUT /api/claims/approve