AZAAD HMS

A Hostel Management System, being built as a full stack project during training.

Features
Super Admin registers from the register page
Login for Super Admin, Rector, Student and Hostel (hostel name, email and password)
Roles: Super Admin, Hostel, Rector, Student
Passwords hashed with bcrypt
JWT authentication in an HTTP-only cookie (1 hour)
Role-based redirect: Super Admin goes to /admin, others to /home
Super Admin can register a hostel
Hostel can register a rector
Rector can add a student
Student page: File a Complaint, Fees Status, Contact Rector (coming soon)
Common header and footer using EJS partials
Tech Stack

Node.js, Express, EJS, bcrypt, jsonwebtoken, cookie-parser. Data is stored in JSON files.

Project Structure

AZAAD-HMS/ │ ├── controllers/ │ ├── data.js │ ├── loginController.js │ ├── memberController.js │ └── registerController.js │ ├── middleware/ │ └── auth.js │ ├── views/ │ ├── login.ejs │ ├── register.ejs │ ├── admin.ejs │ ├── hostel.ejs │ ├── rector.ejs │ ├── student.ejs │ └── partials/ │ ├── header.ejs │ ├── footer.ejs │ └── style.ejs │ ├── app.js ├── user.json ├── hostel.json ├── rector.json ├── student.json ├── .gitignore └── README.md

Run Locally
bash
npm install express ejs bcrypt jsonwebtoken cookie-parser

Create user.json, hostel.json, rector.json and student.json, each containing []. Then:

bash
node app.js

Open http://localhost:3000/register

Known Limitations
Anyone can register as Super Admin
The JWT secret is written in the code
JSON files are used instead of a database
Roadmap
Restrict Super Admin registration
Move data to a database
Room allocation and student management