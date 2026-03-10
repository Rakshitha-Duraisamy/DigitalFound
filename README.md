🎒 CampusTrack – Digital Asset Recovery Platform

CampusTrack Logo License Status

CampusTrack is a full-stack lost-and-found management system designed for college campuses. It allows students and administrators to efficiently report, track, and recover lost items through a centralized digital platform. The system simplifies the traditional manual process by enabling secure item posting, search functionality, claim management, and administrative verification.

🚀 Features

🔐 User Authentication
Secure registration and login system using JWT authentication.

📦 Lost & Found Item Management
Students can report lost items or post found items with descriptions and images.

🔎 Search & Category Filtering
Users can search items using keywords, categories, and item status.

📑 Claim Request System
Students can submit ownership claims for found items.

🛡️ Admin Verification Panel
Administrators verify claims and manage item records to ensure authenticity.

📊 Item Status Tracking
Items are tracked with statuses such as Lost, Found, and Resolved.

📱 Responsive Interface
Modern UI accessible across desktop, tablet, and mobile devices.

🛠️ Tech Stack
Layer	Technology
Frontend	React.js, Tailwind CSS
Backend	Node.js, Express.js
Database	MongoDB (Mongoose ODM)
Authentication	JWT (JSON Web Token)
Image Storage	Cloudinary
Hosting	Render / Azure (Backend), Vercel (Frontend)
📂 Folder Structure
CampusTrack/
│
├── backend/                # Express backend server
│   ├── routes/             # API routes
│   ├── controllers/        # Business logic
│   ├── models/             # Mongoose models
│   ├── middleware/         # Authentication middleware
│   └── server.js           # Server entry point
│
├── frontend/               # React frontend
│   ├── src/
│   │   ├── components/     # Reusable UI components
│   │   ├── pages/          # Application pages
│   │   ├── services/       # API services
│   │   └── App.js
│
└── README.md               # Project documentation
🧑‍💻 Installation & Setup
Prerequisites

Node.js (v16 or higher)

MongoDB (Local or MongoDB Atlas)

Cloudinary account (for image uploads)

Steps
# 1. Clone the repository
git clone https://github.com/yourusername/CampusTrack.git

# 2. Navigate to backend folder
cd CampusTrack/backend

# 3. Install dependencies
npm install

# 4. Create environment variables
# Create a `.env` file and add:

MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
CLOUDINARY_NAME=your_cloud_name
CLOUDINARY_KEY=your_key
CLOUDINARY_SECRET=your_secret

# 5. Start the backend server
npm start

Backend server will run on:

http://localhost:5000
Run Frontend
cd ../frontend
npm install
npm start

Frontend will run on:

http://localhost:3000
📌 API Routes Overview
Method	Endpoint	Description
POST	/api/auth/register	Register new user
POST	/api/auth/login	Login user
GET	/api/items	Get all items
POST	/api/items	Post lost/found item
POST	/api/claims	Submit claim request
PUT	/api/claims/approve	Approve claim (Admin)
🧪 Sample .env File
MONGO_URI=mongodb://localhost:27017/campustrack
JWT_SECRET=supersecurekey
CLOUDINARY_NAME=your_cloudinary_name
CLOUDINARY_KEY=your_cloudinary_key
CLOUDINARY_SECRET=your_cloudinary_secret
🔮 Future Plans

🤖 AI-based automatic matching of lost and found items

📩 Email or push notifications for claim updates

📱 Mobile application version

🔍 Advanced analytics dashboard for administrators

🏫 Integration with college ERP systems

🤝 Contributing

Fork the repository

Create a new branch

git checkout -b feature-name

Commit your changes

git commit -m "Add new feature"

Push to the branch

git push origin feature-name

Open a Pull Request

📃 License

This project is licensed under the MIT License.

🧑‍💻 Author

Rakshitha Duraisamy
Department of Computer Technology
MIT Campus – Anna University
