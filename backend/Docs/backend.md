MASTER PROMPT — MELLER BACKEND API

You are working on my MELLER project.

IMPORTANT:
Your responsibility is ONLY the backend.
Do NOT modify, redesign, refactor, delete, or create anything inside the React frontend unless I explicitly ask you to.

I will implement the frontend/API integration manually after you finish the backend.

==================================================
PROJECT CONTEXT
==================================================

MELLER is currently a React + Vite frontend project.

The frontend already contains:
- React
- React Router
- Product components
- ProductCard
- ProductContext
- Product data currently stored locally

I now want to build a proper backend API using:

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- CORS
- nodemon

Do NOT use:
- db.json
- json-server
- Firebase
- Supabase
- SQLite
- Axios
- Redux
- TypeScript

Use native fetch compatibility from the frontend later, but your work right now is backend only.

==================================================
BACKEND STRUCTURE
==================================================

Create and implement exactly this structure:

meller/
│
├── backend/
│   │
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── productController.js
│   │
│   ├── models/
│   │   └── Product.js
│   │
│   ├── routes/
│   │   └── productRoutes.js
│   │
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   ├── seed.js
│   └── server.js

Do not create unnecessary folders or files.

==================================================
STEP 1 — BACKEND INITIALIZATION
==================================================

Create the backend package configuration.

Initialize:

npm init -y

Install:

npm install express mongoose cors dotenv

Install development dependency:

npm install -D nodemon

Configure package.json with:

- "type": "module"
- "dev": "nodemon server.js"
- "start": "node server.js"
- "seed": "node seed.js"

Use ES module syntax:

import ...
export ...

Do not use CommonJS require().

==================================================
STEP 2 — ENVIRONMENT VARIABLES
==================================================

Create:

backend/.env

It should contain:

PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING

Do NOT hardcode the MongoDB connection string inside JavaScript files.

Do NOT expose credentials.

Create:

backend/.gitignore

Include:

node_modules
.env

==================================================
STEP 3 — MONGODB CONNECTION
==================================================

Create:

backend/config/db.js

Create a reusable async function:

connectDB()

Use Mongoose.

Requirements:

- Read MONGO_URI from process.env
- Connect using mongoose.connect()
- Log a clear success message
- Handle connection errors
- Stop the application if the database connection fails

Keep database connection logic isolated inside db.js.

Do not put database connection logic directly inside controllers.

==================================================
STEP 4 — PRODUCT MODEL
==================================================

Create:

backend/models/Product.js

Create a Mongoose Product schema with:

name
category
price
rating

Requirements:

name:
- String
- required
- trim

category:
- String
- required
- trim

price:
- Number
- required
- minimum 0

rating:
- Number
- required
- minimum 0
- maximum 5

Enable timestamps.

The MongoDB document should conceptually look like:

{
  "_id": "...",
  "name": "TANA",
  "category": "All Black",
  "price": 5000,
  "rating": 4.5,
  "createdAt": "...",
  "updatedAt": "..."
}

Export the Product model as default.

==================================================
STEP 5 — PRODUCT DATA
==================================================

Use these five products for the initial seed data:

1.

name: TANA
category: All Black
price: 5000
rating: 4.5

2.

name: OBA
category: TRIGIS
price: 5000
rating: 4.2

3.

name: NOVA
category: Classic Brown
price: 5500
rating: 4.7

4.

name: LUNA
category: Matte Black
price: 4500
rating: 4.6

5.

name: MILO
category: Transparent Grey
price: 4800
rating: 4.3

==================================================
STEP 6 — DATABASE SEEDING
==================================================

Create:

backend/seed.js

The seed script should:

1. Load environment variables
2. Connect to MongoDB
3. Delete existing Product documents
4. Insert the five products
5. Print a clear success message
6. Close the MongoDB connection
7. Exit cleanly

The command should be:

npm run seed

Expected result:

MongoDB connected
Products inserted successfully

The seed script must NOT run automatically whenever the server starts.

==================================================
STEP 7 — EXPRESS SERVER
==================================================

Create:

backend/server.js

Requirements:

- Import express
- Import cors
- Import dotenv
- Import connectDB
- Import productRoutes
- Load environment variables
- Create Express app
- Enable CORS
- Enable express.json()
- Connect to MongoDB
- Register routes
- Start server on process.env.PORT or 5000

Use:

app.use(cors());

app.use(express.json());

==================================================
HEALTH CHECK
==================================================

Create:

GET /api/health

Response:

{
  "message": "Meller API is running"
}

This endpoint should NOT require a database query.

==================================================
STEP 8 — PRODUCT CONTROLLER
==================================================

Create:

backend/controllers/productController.js

Implement these controller functions:

1. getProducts
2. getProduct
3. createProduct
4. updateProduct
5. deleteProduct

Use async/await.

Use the Product Mongoose model.

------------------------------------------
GET ALL PRODUCTS
------------------------------------------

GET:

/api/products

Use:

Product.find()

Return HTTP 200.

Example response:

[
  {
    "_id": "...",
    "name": "TANA",
    "category": "All Black",
    "price": 5000,
    "rating": 4.5
  }
]

------------------------------------------
GET SINGLE PRODUCT
------------------------------------------

GET:

/api/products/:id

Use:

Product.findById(req.params.id)

If the product does not exist:

HTTP 404

Response:

{
  "message": "Product not found"
}

Handle invalid MongoDB IDs properly.

------------------------------------------
CREATE PRODUCT
------------------------------------------

POST:

/api/products

Read:

req.body

Expected body:

{
  "name": "TEST",
  "category": "Test Category",
  "price": 5000,
  "rating": 4.5
}

Create using Mongoose.

Return:

HTTP 201

Return the created product.

Do not manually generate MongoDB _id values.

------------------------------------------
UPDATE PRODUCT
------------------------------------------

PATCH:

/api/products/:id

Use:

Product.findByIdAndUpdate()

Requirements:

- Return updated document
- Use { new: true }
- Use { runValidators: true }
- Return 404 if product doesn't exist
- Handle invalid IDs

------------------------------------------
DELETE PRODUCT
------------------------------------------

DELETE:

/api/products/:id

Use:

Product.findByIdAndDelete()

Return 404 if product doesn't exist.

Success response:

{
  "message": "Product deleted successfully"
}

==================================================
STEP 9 — PRODUCT ROUTES
==================================================

Create:

backend/routes/productRoutes.js

Routes must be:

GET     /
GET     /:id
POST    /
PATCH   /:id
DELETE  /:id

Map them to the appropriate controller functions.

The server will mount these routes using:

/api/products

Therefore the final API endpoints must be:

GET     /api/products
GET     /api/products/:id
POST    /api/products
PATCH   /api/products/:id
DELETE  /api/products/:id

==================================================
STEP 10 — ERROR HANDLING
==================================================

Do not allow the server to crash because of a normal API error.

Handle:

- MongoDB connection errors
- Invalid MongoDB ObjectId
- Product not found
- Validation errors
- Missing required fields
- Invalid price
- Invalid rating
- General server errors

Use appropriate HTTP status codes:

200 → successful GET/PATCH/DELETE
201 → successful POST
400 → invalid request / validation error
404 → resource not found
500 → server/database error

Keep error responses consistent.

Example:

{
  "message": "Failed to fetch products",
  "error": "..."
}

Do not expose sensitive information such as database credentials.

==================================================
STEP 11 — API DESIGN
==================================================

Final API:

------------------------------------------
Health
------------------------------------------

GET /api/health

------------------------------------------
Products
------------------------------------------

GET /api/products

GET /api/products/:id

POST /api/products

PATCH /api/products/:id

DELETE /api/products/:id

==================================================
STEP 12 — TESTING
==================================================

Before saying the backend is complete, verify:

1. Server starts successfully.

Command:

npm run dev

2. MongoDB connects successfully.

3. Health endpoint works:

GET http://localhost:5000/api/health

4. Products endpoint works:

GET http://localhost:5000/api/products

5. Five seed products exist.

6. GET single product works.

7. POST creates a product.

8. PATCH updates a product.

9. DELETE removes a product.

10. Invalid product ID returns an appropriate error.

11. Non-existing product returns HTTP 404.

12. Validation errors are handled.

Use curl, Postman, or another appropriate API testing method if available.

Do NOT modify the React frontend to perform these tests.

==================================================
IMPORTANT ARCHITECTURE RULE
==================================================

Keep responsibilities separated.

The architecture must be:

Request
   ↓
Route
   ↓
Controller
   ↓
Mongoose Model
   ↓
MongoDB

For example:

GET /api/products
        ↓
productRoutes.js
        ↓
getProducts()
        ↓
Product.find()
        ↓
MongoDB
        ↓
JSON response

Do NOT put MongoDB queries directly inside routes.

Do NOT put route definitions inside controllers.

Do NOT put frontend logic inside the backend.

==================================================
FRONTEND RESTRICTION
==================================================

THIS IS VERY IMPORTANT:

Do NOT modify:

src/
src/components/
src/context/
src/pages/
src/routes/
App.jsx
main.jsx
ProductCard
BestSellers
ProductContext
product.js

Do NOT create:

src/services/productService.js

I will implement the frontend API integration myself.

Your responsibility ends after the backend API is fully functional and tested.

==================================================
FINAL RESPONSE FORMAT
==================================================

After implementation, give me:

1. Final backend folder structure

2. List of installed packages

3. Every backend file created/modified

4. Complete code for each backend file

5. MongoDB setup instructions

6. How to configure .env

7. Commands to run:

npm install
npm run seed
npm run dev

8. Complete API endpoint table:

Method | Endpoint | Purpose

9. Testing instructions for every endpoint

10. Example request bodies

11. Example responses

12. Clear explanation of the request lifecycle:

Route
→ Controller
→ Model
→ MongoDB
→ Response

13. Confirm that NO frontend files were modified.

==================================================
IMPORTANT DEVELOPMENT RULE
==================================================

Do not over-engineer this project.

I am learning full-stack development.

Keep the backend:

- clean
- professional
- beginner-friendly
- modular
- easy to understand
- production-minded without unnecessary complexity

Do not introduce:
- authentication
- JWT
- middleware frameworks
- Redux
- Axios
- TypeScript
- Docker
- Redis
- GraphQL
- microservices

Those can be added later.

For now, focus ONLY on:

Node.js
+
Express
+
MongoDB
+
Mongoose
+
REST API
+
CRUD

Build the backend completely and test it independently.

DO NOT TOUCH THE FRONTEND.