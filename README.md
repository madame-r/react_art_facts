
# Art Facts

Museum records from Paris are publicly available, but exploring them through an intuitive and interactive interface can be challenging. The Paris Museums Dashboard solves this by connecting to the Paris Musées API and delivering a secure, responsive web application where users can authenticate, browse museums, and visualize detailed statistics.

## 🧰 Tool Box


![postgresql badge](  https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)
![prisma badge](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)


![node js badge](https://img.shields.io/badge/Node%20js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![express js badge](https://img.shields.io/badge/Express%20js-000000?style=for-the-badge&logo=express&logoColor=white)


![react badge](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![javascript badge](https://img.shields.io/badge/JavaScript-323330?style=for-the-badge&logo=javascript&logoColor=F7DF1E)


![docker badge](https://img.shields.io/badge/Docker-2CA5E0?style=for-the-badge&logo=docker&logoColor=white)
![visual studio code](https://img.shields.io/badge/VSCode-0078D4?style=for-the-badge&logo=visual%20studio%20code&logoColor=white)



## 🎯 Core Features


### 👤 User Accounts
- Secure JWT-based login and registration
- Login attempt limitation for security


### 🔗 API Integration
- Connection to the public Paris Musées GraphQL API
- Private API endpoints protected with JWT
- Batch synchronization of museum data (100 records per batch)


### 🗄️ Database & Data Management

- Relational database with Prisma and PostgreSQL
- Structured storage of museum records and statistics
- Incremental synchronization to keep data up-to-date


### 📊 Dashboard & Data Visualization

- Interactive, responsive dashboard built with React and Recharts
- Museums selection and contextual statistics display
- Dynamic charts to visualize key metrics


### 🖥️ Frontend & UI/UX

- CSS Modules for modular, maintainable styling
- Responsive design for mobile and desktop
- Navigation, logout, and context-based state management


### 🐳 Development & Deployment

- Dockerized project for easy setup
- CLI scripts for data synchronization and testing





## 📷 Screenshots

**Authentication**
![App Screenshot](./00_readme/screenshots_02.jpg)

**Dashboard**
![App Screenshot](./00_readme/screenshots_03.jpg)





## 🚀 Getting Started (Local Development)

### Prerequisites

- Git
- Node.js (v18+) & npm/yarn
- Docker & Docker Compose

---

### 🔧 Installation 

1. **Clone the repository**

```bash
git clone https://github.com/madame-r/react_art_facts.git
cd react_art_facts
```

2. **Set up environment variables**

Create a .env file in the root folder and configure your database and JWT settings:

```bash
DATABASE_URL="postgresql://user:password@localhost:5432/artfacts"
JWT_SECRET="your_jwt_secret_key"
PORT=5000

```


3. **Start Docker containers**

```bash
docker-compose up --build -d
```
This will start your PostgreSQL database and any other services defined in your docker-compose.yml.

4. **Install Node.js dependencies**

For the backend :

```bash
cd server
npm install
```

For the frontend :

```bash
cd ../client
npm install
```


5. **Initialize Prisma and the database**

```bash
cd ../server
npx prisma migrate dev --name init
npx prisma generate

```

6. **Run the backend and frontend**

Backend (Node.js/Express API):
```bash
npm run dev
```

Frontend (React/Vite):
```bash
cd ../client
npm run dev
```

7. **Access the app**
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000


---

### 🌟 Bonus 

You can use a pre-filled database for testing:

```bash
/00_readme/art_facts.sql
test@example.com
pass1234
```


## 📌 Roadmap

- Advanced Dashboard Features 
- User Management 
- Data Sync Automation 
- Email Notifications 




## ❤️ Acknowledgements

 - [Paris Musées for their public API ](https://apicollections.parismusees.paris.fr/)



## 📜 License


![CREATIVE COMMONS](./00_readme/badge_cc.png)

