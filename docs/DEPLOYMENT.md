# AB Tours And Travels — Deployment Guide

This guide will walk you through deploying the **AB Tours And Travels** website to a live domain and production hosting environment.

---

## 1. Domain Registration
To put your website online, you need to purchase a domain name (e.g., `abtoursandtravels.in`).
- Go to domain sellers like **Hostinger**, **GoDaddy**, or **Namecheap**.
- Search for "AB Tours And Travels" or similar.
- Complete the purchase (usually costs between ₹299 to ₹899 per year).

---

## 2. Server Hosting
Since this is a full-stack Node.js + MySQL database application, you need hosting that supports running code processes.

### Option A: Render or Railway (Easiest, Recommended for Beginners)
**Render** and **Railway** allow you to connect a GitHub repository and deploy your site with a few clicks.
1. Sign up on [Render.com](https://render.com) or [Railway.app](https://railway.app).
2. Create a **MySQL Database** service on the dashboard and note the credentials.
3. Create a **Web Service** on the dashboard.
4. Link your Git repository.
5. Add the environment variables from your `.env` file under the **Environment** settings.
6. Trigger the deployment. The platform compiles code and goes online automatically.

### Option B: VPS (Virtual Private Server — e.g. Hostinger VPS, DigitalOcean)
Provides the best performance and flat monthly pricing.
1. Buy a basic Linux VPS (Ubuntu 22.04 LTS).
2. Connect to the VPS via SSH.
3. Install **Node.js 20**, **MySQL 8**, and **Nginx**:
   ```bash
   sudo apt update
   sudo apt install -y nodejs npm mysql-server nginx
   ```
4. Install **PM2** to run the Node.js backend in the background:
   ```bash
   sudo npm install -y pm2 -g
   ```
5. Clone your code onto the server, create a `.env` file, and seed the database:
   ```bash
   npm run install:all
   npm run seed
   ```
6. Start the Express backend:
   ```bash
   pm2 start server/server.js --name "ab-tours-api"
   ```
7. Configure **Nginx** as a reverse proxy to route public traffic to port `5000` and serve the built React frontend folder (`client/dist`).
8. Install **Certbot** to get a free SSL Certificate (`https://` security):
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d yourdomain.com
   ```

---

## 3. Razorpay Merchant Account Setup
Since you are new to Razorpay, follow these steps to accept real client payments:
1. Go to [Razorpay.com](https://razorpay.com) and click **Sign Up**.
2. Complete the activation verification (requires Business PAN Card, GST number or Bank Statement details).
3. Once approved, toggle your dashboard to **Test Mode**.
4. Go to **Settings** → **API Keys** → click **Generate Key ID and Secret Key**.
5. Copy these values and paste them into your `.env` file:
   ```env
   RAZORPAY_KEY_ID=rzp_test_xxxxxxx
   RAZORPAY_KEY_SECRET=xxxxxxxxxxxx
   ```
6. When you are ready to accept real payments, toggle the dashboard to **Live Mode**, generate live keys, and replace the keys in your server's `.env` file.

---

## 4. Business Email & SMTP Setup
Your hosting server needs credentials to send booking confirmations.
- Since you have a business email, obtain the **SMTP Host**, **SMTP Port**, **username**, and **password** from your email host provider (e.g. Hostinger Webmail, Google Workspace, Zoho Mail).
- Enter these credentials in the `.env` configuration file on your server.
