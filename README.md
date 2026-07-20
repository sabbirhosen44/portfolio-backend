# Portfolio Admin Backend

The secure Node.js & Express API powering Md. Sabbir Hosen's personal developer portfolio website. Handles dynamic content updates, media management, projects showcase, contact form submissions, and user authentication.

## Features

- **Dynamic Sections Management**: REST endpoints to manage Hero, About, Skills, Projects, Education, Footer, and Profile Statistics.
- **Secure Authentication**: JWT-based authentication middleware with bcryptjs password hashing to restrict administrative routes.
- **Media Uploads**: Built-in cloud upload capability utilizing Multer and Cloudinary storage for projects assets and media files.
- **Data Seeding**: Included `seed.js` script to bootstrap the database with default portfolio structure and fields.

## Tech Stack

- **Runtime**: Node.js
- **Web Framework**: Express.js
- **Database**: MongoDB (via Mongoose)
- **File Management**: Multer & Cloudinary
- **Security**: JWT (JSON Web Tokens) & bcryptjs

## Prerequisites

- Node.js (v18.x or higher recommended)
- MongoDB Connection String
- Cloudinary Account (for project screenshots/images)

## Setup and Installation

1. **Clone and Install Dependencies**:
   ```bash
   git clone https://github.com/sabbirhosen44/portfolio-backend.git
   cd portfolio-backend
   npm install
   ```

2. **Configure Environment**:
   Create a `.env` file in the root directory:
   ```env
   PORT=5000
   MONGODB_URI=your_mongodb_connection_uri
   JWT_SECRET=your_jwt_secret_secret
   CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
   CLOUDINARY_API_KEY=your_cloudinary_api_key
   CLOUDINARY_API_SECRET=your_cloudinary_api_secret
   ```

3. **Seed Default Data (Optional)**:
   ```bash
   npm run seed
   ```

4. **Run the server**:
   - Production: `npm start`
   - Development: `npm run dev`

## Deployment

The production API is hosted on Heroku at:
`https://portfolio-backend-sabbir-a2ef2e76ceb4.herokuapp.com`

## License

This project is licensed under the MIT License.
