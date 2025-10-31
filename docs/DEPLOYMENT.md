# Deployment Guide

## Overview

This guide provides instructions for deploying the Smart Agriculture Platform to production environments.

## Deployment Architecture

```
[Users] → [Frontend Hosting] → [Backend Hosting] → [Database]
                     ↓
               [IoT Devices]
```

## Frontend Deployment

### Option 1: Netlify (Recommended)

1. **Sign up** at [netlify.com](https://netlify.com)
2. **Connect your Git repository** or drag and drop your project files
3. **Configure build settings**:
   - Build command: (Not required for static sites)
   - Publish directory: `/`
4. **Set environment variables** if needed
5. **Deploy**

### Option 2: Vercel

1. **Sign up** at [vercel.com](https://vercel.com)
2. **Import your project** from Git
3. **Configure project settings**:
   - Framework: Other
   - Root directory: `/`
4. **Deploy**

## Backend Deployment

### Option 1: Render (Recommended)

1. **Sign up** at [render.com](https://render.com)
2. **Create a new Web Service**
3. **Connect your Git repository**
4. **Configure settings**:
   - Name: smart-agriculture-backend
   - Region: Choose appropriate region
   - Branch: main
   - Root directory: backend
   - Runtime: Node
   - Build command: `npm install`
   - Start command: `node server.js`
5. **Add environment variables**:
   - DB_URI: Your MongoDB Atlas connection string
   - EMAIL_USER: Your email
   - EMAIL_PASS: Your app password
   - PORT: 3001
6. **Deploy**

### Option 2: Railway

1. **Sign up** at [railway.app](https://railway.app)
2. **Create a new project**
3. **Deploy from Git repository**
4. **Configure environment variables**
5. **Deploy**

## Database Deployment

### MongoDB Atlas (Recommended)

1. **Sign up** at [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas)
2. **Create a new cluster**
3. **Configure cluster settings**:
   - Provider: AWS, GCP, or Azure
   - Region: Choose closest to your users
   - Cluster tier: Free tier for development
4. **Add database user**:
   - Username and password for application access
5. **Configure network access**:
   - Add IP whitelist (0.0.0.0/0 for development)
6. **Get connection string**:
   - Click "Connect" → "Connect your application"
   - Copy the connection string and replace placeholders

## Environment Variables for Production

Update your `.env` variables for production:

```env
DB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/smartagriculture
EMAIL_USER=your_production_email@gmail.com
EMAIL_PASS=your_production_app_password
PORT=3001
```

## IoT Device Deployment

### For Development Testing

1. **Use ngrok** for local testing:
   ```bash
   npm install -g ngrok
   ngrok http 3001
   ```
2. **Use the HTTPS URL** provided by ngrok in your IoT device code

### For Production

1. **Deploy backend** to a cloud provider with a static IP
2. **Configure firewall** to allow connections from IoT devices
3. **Use HTTPS** for secure data transmission

## Domain Configuration

### Frontend Domain

1. **Purchase a domain** from providers like Namecheap, GoDaddy, etc.
2. **Configure DNS** in your hosting provider:
   - Add A record pointing to your hosting IP
   - Or use CNAME record if supported

### Backend Domain (API)

1. **Use subdomain** like `api.yourdomain.com`
2. **Configure in hosting provider**:
   - Render: Custom domains in settings
   - Vercel: Domains section in project settings

## SSL Certificates

Most hosting providers automatically provide SSL certificates:

- **Netlify**: Automatic HTTPS
- **Vercel**: Automatic HTTPS
- **Render**: Automatic SSL for custom domains

## Monitoring and Analytics

### Application Monitoring

1. **Frontend**:
   - Google Analytics for user behavior
   - Sentry for error tracking

2. **Backend**:
   - Loggly or Papertrail for logs
   - New Relic or DataDog for performance monitoring

### Uptime Monitoring

- Use services like UptimeRobot to monitor your application uptime

## Backup Strategy

### Database Backups

1. **MongoDB Atlas**:
   - Automatic backups included
   - Point-in-time recovery available

2. **Manual backups**:
   ```bash
   mongodump --uri="mongodb+srv://<username>:<password>@cluster.mongodb.net/smartagriculture"
   ```

### Code Backups

1. **Git repository** on GitHub/GitLab/Bitbucket
2. **Regular commits** with meaningful messages
3. **Branch protection** for main branch

## Scaling Considerations

### Frontend Scaling

- Static hosting providers automatically scale
- Use CDN for global distribution

### Backend Scaling

- **Vertical scaling**: Increase instance size
- **Horizontal scaling**: Add more instances
- **Load balancing**: Distribute traffic across instances

### Database Scaling

- **Vertical scaling**: Increase cluster tier
- **Sharding**: Distribute data across multiple servers
- **Read replicas**: For read-heavy workloads

## Security Considerations

### Environment Variables

- Never commit `.env` files to version control
- Use hosting provider's environment variable management

### API Security

- Implement rate limiting
- Use authentication for sensitive endpoints
- Validate all inputs

### Database Security

- Use strong passwords
- Limit database user permissions
- Regular security updates

## Maintenance

### Regular Tasks

1. **Update dependencies**:
   ```bash
   npm outdated
   npm update
   ```

2. **Monitor logs** for errors
3. **Check uptime** and performance
4. **Backup database** regularly

### Updates

1. **Frontend updates**:
   - Deploy new builds to hosting provider
   - Test thoroughly before deployment

2. **Backend updates**:
   - Use deployment pipelines
   - Implement blue-green deployment for zero downtime

## Troubleshooting Production Issues

### Common Issues

1. **Application not responding**:
   - Check hosting provider status
   - Review logs for errors
   - Verify environment variables

2. **Database connection failures**:
   - Check connection string
   - Verify network access rules
   - Check database status

3. **Email notifications not working**:
   - Verify email credentials
   - Check spam folders
   - Review email service status

### Monitoring Tools

- **Hosting provider dashboards** for resource usage
- **Application logs** for error tracking
- **Database monitoring** for performance issues