# Smart Agriculture Platform

A comprehensive web platform designed to empower farmers with real-time agricultural data, crop recommendations, and a direct marketplace to buy and sell agricultural products.

## 🌱 Project Overview

The Smart Agriculture Platform is a full-stack web application that bridges the gap between modern technology and traditional farming. It provides farmers with essential tools for better crop management and a direct channel to market their products, eliminating middlemen and increasing profitability.

### Key Features

- **Real-time Weather & Soil Monitoring**: Get accurate weather data and soil condition analysis
- **Soil Testing & Crop Recommendation**: Analyze soil properties and receive personalized crop suggestions
- **Farmer-to-Buyer Marketplace**: Direct platform for buying and selling agricultural products
- **Agricultural Training & Resources**: Access to educational content and best practices
- **Responsive Design**: Works seamlessly on mobile devices and desktops

## 🛠️ Tech Stack

### Frontend
- HTML5
- CSS3
- JavaScript (Vanilla)
- SweetAlert2 for enhanced UI alerts
- jQuery for DOM manipulation

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- RESTful API architecture

### Additional Tools
- OpenWeatherMap API for weather data
- Nodemailer for email notifications
- dotenv for environment management

## 📁 Project Structure

```
SmartAgriculturePlatform/
├── backend/
│   ├── server.js          # Main server file
│   ├── package.json       # Backend dependencies
│   └── .env              # Environment variables
├── buyproducts/           # E-commerce functionality
│   ├── index.html         # Product listing page
│   ├── checkout.html      # Checkout process
│   ├── script.js          # Client-side logic
│   └── style.css          # Styling
├── SoilTesting/           # Soil analysis tools
│   └── soil_testing.html  # Soil testing interface
├── WeatherMonitoring/     # Weather data tools
│   └── weather_monitoring.html  # Weather monitoring interface
├── about/                 # About page content
├── blog/                  # Blog functionality
├── login/                 # Authentication pages
├── images/                # Image assets
├── index.html             # Main landing page
├── script.js              # Global JavaScript
├── style.css              # Global styling
├── package.json           # Frontend dependencies
└── README.md              # Project documentation
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (local instance or Atlas)
- npm (comes with Node.js)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/smart-agriculture-platform.git
   cd SmartAgriculturePlatform
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Install backend dependencies:**
   ```bash
   cd backend
   npm install
   cd ..
   ```

4. **Set up environment variables:**
   Create a `.env` file in the `backend` directory:
   ```env
   DB_URI=mongodb://localhost:27017/smartagriculture
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   PORT=3001
   ```

5. **Start MongoDB:**
   Make sure MongoDB is running on your system.

6. **Start the backend server:**
   ```bash
   cd backend
   node server.js
   ```

7. **Start the frontend server:**
   ```bash
   npx http-server -p 8080
   ```

8. **Access the application:**
   Open your browser and navigate to `http://localhost:8080`

## 🌐 Live Deployment

### Frontend (Netlify)
- Live URL: https://your-app-name.netlify.app
- Deployment: Automatic from GitHub repository

### Backend (Render)
- API Base URL: https://your-render-app.onrender.com
- Deployment: Automatic from GitHub repository

### Database (MongoDB Atlas)
- Database: MongoDB Atlas cluster
- Connection: Secure SSL connection

## 📊 Core Modules

### 1. Weather & Soil Monitoring
- Real-time weather data integration with OpenWeatherMap API
- Soil condition analysis and visualization
- Historical data tracking

### 2. Soil Testing & Crop Recommendation
- Comprehensive soil property analysis
- Personalized crop suggestions based on soil and weather data
- Nutrient deficiency identification

### 3. Buy & Sell Products
- Farmer product listing system
- Buyer marketplace with search and filter
- Secure checkout process
- Order management

### 4. Resource Library
- Educational content on farming best practices
- Video tutorials and guides
- Climate-smart farming techniques

### 5. Blog & Training
- Regular agricultural updates and news
- Expert articles and advice
- Seasonal farming tips

## 🎯 Target Audience

- **Farmers**: Small to medium scale farmers seeking better crop management
- **Buyers**: Consumers and businesses looking to purchase directly from farmers
- **Agricultural Experts**: Researchers and consultants providing guidance
- **Agribusinesses**: Companies in the agricultural supply chain

## 🔧 API Endpoints

### Contact Form
- `POST /contact` - Submit contact inquiries and receive email notifications

## 📱 Responsive Design

The platform is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices (Android and iOS)

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- OpenWeatherMap for weather data APIs
- MongoDB for database solutions
- All contributors who have helped in developing this platform

## 📞 Support

For support, email smartagriplatform@example.com or open an issue in the repository.