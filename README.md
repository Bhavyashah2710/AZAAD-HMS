# AZAAD HMS

A Hostel Management System, being built as a full stack project during training.

## Features

- Register and login with username, email, password and role
- Roles: Super Admin, Rector, Student
- Passwords hashed with bcrypt
- JWT authentication in an HTTP-only cookie (1 hour)
- Role-based redirect: Super Admin goes to `/admin`, others to `/home`
- Super Admin can register a hostel

## Tech Stack

Node.js, Express, EJS, bcrypt, jsonwebtoken, cookie-parser. Data is stored in JSON files.

## Project Structure

AZAAD-HMS/
│
├── controllers/
│   ├── loginController.js
│   └── registerController.js
│
├── middleware/
│   └── auth.js
│
├── views/
│   ├── login.ejs
│   ├── register.ejs
│   └── admin.ejs
│
├── app.js
├── user.json
├── hostel.json
├── .gitignore
└── README.md
## Run Locally

```bash
npm install express ejs bcrypt jsonwebtoken cookie-parser
```

Create `user.json` and `hostel.json`, each containing `[]`. Then:

```bash
node app.js
```

Open http://localhost:3000/register

## Known Limitations

- Anyone can register as Super Admin or Rector
- The JWT secret is written in the code
- JSON files are used instead of a database

## Roadmap

- Restrict Super Admin and Rector registration
- Move data to a database
- Room allocation and student management
