# Setup Guide

## Prerequisites

Before you begin, ensure you have the following installed on your system:

1. **Node.js** (v14 or higher)
   - Download from [nodejs.org](https://nodejs.org/)
   - Verify installation: `node --version`

2. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

3. **MongoDB**
   - Download from [mongodb.com](https://www.mongodb.com/try/download/community)
   - Or use MongoDB Atlas for cloud database

4. **Git**
   - Download from [git-scm.com](https://git-scm.com/)
   - Verify installation: `git --version`

## Installation Steps

### 1. Clone the Repository

```bash
git clone <repository-url>
cd SmartAgriculturePlatform
```

### 2. Install Frontend Dependencies

```bash
npm install
```

### 3. Install Backend Dependencies

```bash
cd backend
npm install
cd ..
```

### 4. Configure Environment Variables

Create a `.env` file in the `backend` directory with the following content:

```env
DB_URI=mongodb://localhost:27017/smartagriculture
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PORT=3001
```

#### Environment Variable Details:

- `DB_URI`: MongoDB connection string
- `EMAIL_USER`: Gmail address for sending notifications
- `EMAIL_PASS`: App password for Gmail (not your regular password)
- `PORT`: Port for the backend server (default: 3001)

### 5. Start MongoDB

Make sure MongoDB is running on your system:

- **Windows**: Start MongoDB service from Services panel
- **Mac/Linux**: Run `mongod` command

### 6. Start the Backend Server

```bash
cd backend
node server.js
```

You should see:
```
Server running on port 3001
MongoDB connected
```

### 7. Start the Frontend Server

In a new terminal window, from the project root:

```bash
npx http-server -p 8080
```

You should see:
```
Starting up http-server, serving ./
Available on:
  http://127.0.0.1:8080
  http://192.168.x.x:8080
```

### 8. Access the Application

Open your browser and navigate to `http://localhost:8080`

## Troubleshooting

### Common Issues

1. **Port already in use**
   - Change the PORT in `.env` file to a different port (e.g., 3002)

2. **MongoDB connection failed**
   - Ensure MongoDB is running
   - Check DB_URI in `.env` file
   - Verify MongoDB installation

3. **Email notifications not working**
   - Check EMAIL_USER and EMAIL_PASS in `.env` file
   - Ensure you're using an App Password for Gmail, not your regular password

4. **Frontend not loading**
   - Ensure http-server is installed: `npm install -g http-server`
   - Check if port 8080 is available

### Debugging Tips

1. **Check console logs** in both frontend and backend for error messages
2. **Verify all dependencies** are installed correctly
3. **Ensure environment variables** are set correctly
4. **Test API endpoints** using tools like Postman

## Development Workflow

### Code Structure

- **Frontend**: All HTML, CSS, and JavaScript files in the root directory
- **Backend**: Node.js server and API routes in the `backend/` directory
- **Assets**: Images and other static files in the `images/` directory

### Making Changes

1. **Frontend Changes**: Modify HTML, CSS, or JavaScript files directly
2. **Backend Changes**: Modify files in the `backend/` directory
3. **Restart servers** after making backend changes

### Testing

1. **Frontend**: Test in browser with developer tools open
2. **Backend**: Use Postman or curl to test API endpoints
3. **Integration**: Test end-to-end functionality

## Deployment

For deployment instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).