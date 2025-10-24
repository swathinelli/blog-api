# Blog Backend

This project is a backend application for a blogging platform built using Node.js and Express. It utilizes MongoDB for data storage and Mongoose for object data modeling.

## Features

- User authentication and management
- Article creation, updating, and deletion
- Commenting on articles
- Bookmarking articles for later reference
- Liking articles
- Quizzes related to articles
- Storing interview experiences

## Project Structure

```
blog-backend/
├── src/
│   ├── config/          # DB and environment configurations
│   ├── models/          # Mongoose models
│   ├── controllers/     # Business logic
│   ├── routes/          # Express routers
│   ├── middleware/      # Auth, error handlers, etc.
│   ├── utils/           # Helper functions
│   ├── services/        # Email, uploads, external APIs
│   ├── app.js           # Express app setup
│   └── server.js        # Entry point (starts server)
├── .env                  # Environment variables
├── .gitignore
├── package.json
└── README.md
```

## Installation

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd blog-backend
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Create a `.env` file in the root directory and add your environment variables. Example:
   ```
   DATABASE_URL=mongodb://localhost:27017/blog
   PORT=5000
   ```

## Usage

To start the server, run:
```
npm start
```

The server will start on the specified port (default is 5000).

## API Endpoints

Refer to the documentation for details on available API endpoints and their usage.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request for any improvements or bug fixes.

## License

This project is licensed under the MIT License. See the LICENSE file for details.