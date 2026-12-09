# Mini Message Board

A simple message board application built with **Node.js**, **Express**, and **EJS** as part of [The Odin Project – NodeJS Course](https://www.theodinproject.com/).

Users can view messages posted on the board, submit new messages, and open individual messages to see their details.

## Features

- View all messages on the message board.
- Post new messages with a username and message text.
- View individual message details.
- Display message timestamps.
- Server-side rendering using EJS templates.
- Form handling and routing with Express.

## Built With

- **Node.js** – JavaScript runtime.
- **Express.js** – Web application framework.
- **EJS** – Embedded JavaScript templating engine.
- **CSS** – Styling and layout.

## How to Run Locally

1. Clone the repository and navigate to the project folder:

   ```bash
   git clone <your-repo-url>
   cd <your-project-folder>
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   Or, if you don't have a development script configured:

   ```bash
   node --watch app.js
   ```

4. Open your browser and visit:

   ```text
   http://localhost:3000
   ```

## Project Structure

```text
mini-message-board/
├── controllers/
│   └── messagesController.js
├── db/
│   ├── pool.js
│   ├── queries.js
│   └── seed.js
├── error/
│   └── customNotFoundError.js
├── public/
│   └── styles.css
├── routes/
│   └── indexRouter.js
├── views/
│   ├── index.ejs
│   ├── form.ejs
│   └── message.ejs
├── .env
├── .gitignore
├── app.js
├── package.json
└── README.md
```

_Note: The project structure may vary depending on your implementation._

## Learning Objectives

This project helped me practice:

- Setting up an Express application.
- Understanding routes and HTTP methods.
- Handling form submissions using POST requests.
- Passing data from Express to EJS templates.
- Rendering dynamic content with EJS.
- Working with URL parameters.
- Organizing an Express application.

## Acknowledgements

This project is part of [The Odin Project](https://www.theodinproject.com/), an open-source curriculum for learning web development.
