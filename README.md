# Smart Market Search and Purchase Platform
A smart local-market platform that connects customers with nearby market sellers. Users can search for products by uploading an image or entering a product name, while market agents can accept requests, search for the required product, and fulfill the order.

## Overview
Finding a specific product in local markets can be time-consuming, especially when customers do not know which shop has the product in stock.
The **Smart Market Search and Purchase Platform** simplifies this process by connecting customers with local market agents through a digital platform.
Instead of visiting multiple shops, a customer can submit a product request. A market agent receives the request, searches for the product in nearby shops, and updates the customer about its availability.

### Key Idea
**Customer → Product Request → Market Agent → Product Search → Order Fulfillment**
## Features
### Customer
* Search for products by name
* Upload a product image
* Submit product requests to market agents
* View product availability
* Track order/request status
* Receive updates from market agents
* Option for delivery after product fulfillment
### Market Agent
* View incoming product requests
* Accept customer requests
* Search for requested products in local markets
* Update product availability
* Provide product details and pricing
* Update order status
* Manage fulfilled requests
### Platform
* Real-time communication between customers and agents
* Image-based product requests
* Product request management
* Order status tracking
* MongoDB-based data storage
* REST API architecture
* Responsive web interface
## System Workflow

```text
                    SMART MARKET PLATFORM

                         Customer
                            |
             +--------------+--------------+
             |                             |
       Product Name                  Product Image
             |                             |
             +--------------+--------------+
                            |
                     Product Request
                            |
                            v
                    Backend / REST API
                            |
                            v
                     Market Agent
                            |
                    Accept Request
                            |
                            v
                  Search Local Market
                            |
                 +----------+----------+
                 |                     |
              Available            Unavailable
                 |                     |
                 v                     v
          Update Product        Notify Customer
                 |
                 v
           Order Fulfillment
                 |
                 v
          Optional Delivery
```

## Technology Stack
### Frontend
* React.js
* JavaScript
* HTML5
* CSS3
* React Router
* Axios
### Backend
* Node.js
* Express.js
* REST APIs
* Socket.IO
### Database
* MongoDB
* Mongoose
### Development Tools
* Git
* GitHub
* VS Code
* npm
## Project Structure
```text
smart-market-helper/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       ├── services/
│       ├── App.jsx
│       └── main.jsx
│
├── backend/
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── server.js
│   └── socket.js
│
├── .gitignore
├── README.md
└── package.json
```
## Installation
### 1. Clone the Repository
```bash
git clone https://github.com/your-username/smart-market-helper.git

cd smart-market-helper
```
### 2. Install Backend Dependencies
```bash
cd backend
npm install
```
### 3. Install Frontend Dependencies
```bash
cd ../frontend
npm install
```
## Environment Variables
Create a `.env` file inside the backend directory.
```env
MONGO_URI=mongodb://127.0.0.1:27017/smart_market
PORT=5000
```
For the frontend, create a `.env` file if required:
```env
VITE_API_URL=http://localhost:5000
```
> Do not commit `.env` files or other sensitive credentials to GitHub.
## Running the Application
### Start MongoDB
Make sure MongoDB is running locally.
### Start Backend
```bash
cd backend
npm start
```
The backend will run on:
```text
http://localhost:5000
```
### Start Frontend
Open another terminal:
```bash
cd frontend
npm run dev
```
The frontend will be available at the URL displayed by Vite, usually:
```text
http://localhost:5173
```
## API Overview
The backend exposes REST APIs for managing users, products, requests, and orders.
Example endpoints:
```text
GET    /api/products
POST   /api/products

GET    /api/requests
POST   /api/requests

GET    /api/orders
POST   /api/orders

GET    /api/health
```
The exact endpoints may vary depending on the current implementation.

## Real-Time Communication

The platform uses **Socket.IO** to enable real-time communication between customers and market agents.

For example:

```text
Customer submits request
        ↓
Agent receives request
        ↓
Agent accepts request
        ↓
Customer receives status update
```

This reduces the need for customers to repeatedly refresh the application.

## Database

MongoDB is used to store application data such as:

* Customer information
* Market agent information
* Product requests
* Product details
* Order information
* Request/order status

Example request lifecycle:

```text
PENDING
   ↓
ACCEPTED
   ↓
SEARCHING
   ↓
FOUND
   ↓
FULFILLED
   ↓
DELIVERED
```

## Future Enhancements

The platform can be extended with:

* AI-powered image-based product recognition
* OCR for product labels
* Location-based seller discovery
* Smart seller recommendations
* Product price comparison
* Online payments
* Delivery partner integration
* Customer ratings and reviews
* Inventory management for sellers
* Personalized product recommendations
* AI-powered market-agent assistance

## Advantages

* Saves customers time searching through multiple shops
* Connects local sellers with more customers
* Makes traditional market shopping more convenient
* Supports image-based product requests
* Provides real-time request updates
* Can be extended to support multiple local markets

## Use Cases

### Grocery Shopping
A customer uploads an image of a particular grocery product and sends a request. A market agent searches nearby stores and reports availability.

### Electronics
A customer submits the model or image of an electronic accessory. The agent searches local shops and provides available options.

### Household Products
Customers can request products that are difficult to locate by simply uploading an image.

## Screenshots
Add screenshots of your application here:
```text
docs/
├── customer-dashboard.png
├── product-request.png
├── agent-dashboard.png
└── order-tracking.png
```

## Project Goals
The main goal of this project is to bridge the gap between **traditional local markets and digital shopping platforms** by providing a simple way for customers to locate products without physically visiting multiple stores.
## License
This project is developed for educational and portfolio purposes.
## Author
**Yalala Bhavana Reddy**
B.Tech — Computer Science and Engineering
