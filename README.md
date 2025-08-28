# 🚀 User Management System

A full-stack web application for user registration, management, and email confirmation built with React.js, Node.js, Express.js, and MySQL.

## ✨ Features

- **User Registration**: Complete user registration with profile picture upload
- **Email Confirmation**: Automatic email sending using Nodemailer (Gmail OAuth2/App Password)
- **Profile Picture Management**: Multer-based file upload with local storage
- **CRUD Operations**: Full Create, Read, Update, Delete functionality for users
- **Modern UI**: Beautiful interface built with TailwindCSS
- **Responsive Design**: Mobile-first approach with responsive components
- **Real-time Updates**: Dynamic user list updates and form validation
- **Search & Sort**: Advanced filtering and sorting capabilities

## 🛠️ Tech Stack

### Frontend
- **React.js 19** - Modern React with hooks and functional components
- **TailwindCSS 4** - Utility-first CSS framework
- **Vite** - Fast build tool and development server

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web application framework
- **MySQL** - Relational database
- **Multer** - File upload middleware
- **Nodemailer** - Email sending library
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing

### Development Tools
- **Nodemon** - Auto-restart server during development
- **ESLint** - Code linting and formatting

## 📋 Prerequisites

Before running this application, make sure you have:

- **Node.js** (v16 or higher)
- **MySQL** (v8.0 or higher)
- **Gmail Account** (for email functionality)
- **Git** (for version control)

## 🚀 Installation & Setup

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd user-management-system
```

### 2. Backend Setup

```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Create environment configuration
cp config.env.example config.env
```

#### Configure Environment Variables

Edit `backend/config.env` with your settings:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=user_registration_db
DB_PORT=3306

# Email Configuration (Gmail)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your_email@gmail.com

# JWT Secret
JWT_SECRET=your_jwt_secret_key_here

# File Upload
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=5242880
```

#### Gmail Setup for Email

1. **Enable 2-Factor Authentication** on your Gmail account
2. **Generate App Password**:
   - Go to Google Account settings
   - Security → 2-Step Verification → App passwords
   - Generate password for "Mail"
   - Use this password in `EMAIL_PASS`

#### Database Setup

1. **Start MySQL service**
2. **Create database** (optional - will be created automatically):
   ```sql
   CREATE DATABASE user_registration_db;
   ```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd frontend/seo-domain-app

# Install dependencies
npm install
```

### 4. Start the Application

#### Start Backend (Terminal 1)

```bash
cd backend

# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

#### Start Frontend (Terminal 2)

```bash
cd frontend/seo-domain-app

# Development server
npm run dev
```

## 🌐 Application URLs

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **API Documentation**: http://localhost:5000

## 📚 API Endpoints

### User Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| `POST` | `/api/users/register` | Register new user with profile picture |
| `GET` | `/api/users` | Get all users |
| `GET` | `/api/users/:id` | Get user by ID |
| `PUT` | `/api/users/:id` | Update user information |
| `DELETE` | `/api/users/:id` | Delete user |
| `POST` | `/api/users/verify-email` | Verify email address |

### System

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/health` | Health check endpoint |
| `GET` | `/` | API information and endpoints |

## 🔧 API Usage Examples

### Register New User

```bash
curl -X POST http://localhost:5000/api/users/register \
  -F "name=John Doe" \
  -F "email=john@example.com" \
  -F "phone=+1234567890" \
  -F "password=securepassword" \
  -F "profile_picture=@/path/to/image.jpg"
```

### Get All Users

```bash
curl http://localhost:5000/api/users
```

### Update User

```bash
curl -X PUT http://localhost:5000/api/users/user-id-here \
  -F "name=John Updated" \
  -F "email=john.updated@example.com" \
  -F "phone=+1234567890"
```

### Delete User

```bash
curl -X DELETE http://localhost:5000/api/users/user-id-here
```

## 🧪 Testing with Postman/Thunder Client

### 1. Import Collection

Create a new collection in Postman/Thunder Client with these requests:

#### User Registration
- **Method**: POST
- **URL**: `http://localhost:5000/api/users/register`
- **Body**: Form-data
  - `name`: John Doe
  - `email`: john@example.com
  - `phone`: +1234567890
  - `password`: securepassword
  - `profile_picture`: [Select File]

#### Get All Users
- **Method**: GET
- **URL**: `http://localhost:5000/api/users`

#### Update User
- **Method**: PUT
- **URL**: `http://localhost:5000/api/users/{user_id}`
- **Body**: Form-data
  - `name`: Updated Name
  - `email`: updated@email.com
  - `phone`: +1234567890

#### Delete User
- **Method**: DELETE
- **URL**: `http://localhost:5000/api/users/{user_id}`

## 📁 Project Structure

```
user-management-system/
├── backend/
│   ├── config/
│   │   ├── database.js      # MySQL connection & initialization
│   │   └── email.js         # Nodemailer configuration
│   ├── middleware/
│   │   └── upload.js        # Multer file upload configuration
│   ├── routes/
│   │   └── users.js         # User CRUD routes
│   ├── uploads/             # Profile picture storage
│   ├── config.env           # Environment variables
│   ├── package.json         # Backend dependencies
│   └── server.js            # Express server
├── frontend/
│   └── seo-domain-app/
│       ├── src/
│       │   ├── components/
│       │   │   ├── Navbar.jsx           # Navigation component
│       │   │   ├── UserRegistration.jsx # User registration form
│       │   │   ├── UserList.jsx         # User management table
│       │   │   └── UserEdit.jsx         # User editing form
│       │   ├── App.jsx                  # Main application component
│       │   └── App.css                  # Custom styles
│       ├── package.json                 # Frontend dependencies
│       └── README.md                    # Frontend documentation
└── README.md                           # This file
```

## 🔒 Security Features

- **Password Hashing**: bcryptjs with salt rounds
- **File Validation**: Image type and size validation
- **Input Sanitization**: Form validation and sanitization
- **CORS Protection**: Cross-origin request handling
- **Environment Variables**: Secure configuration management

## 📧 Email Features

- **Registration Confirmation**: Welcome email after successful registration
- **Email Verification**: Verification link for email confirmation
- **HTML & Text Support**: Both HTML and plain text email formats
- **Professional Templates**: Beautiful, responsive email designs
- **Gmail Integration**: OAuth2/App Password authentication

## 🎨 UI/UX Features

- **Modern Design**: Clean, professional interface
- **Responsive Layout**: Mobile-first responsive design
- **Interactive Elements**: Hover effects and smooth transitions
- **Loading States**: Visual feedback during operations
- **Error Handling**: User-friendly error messages
- **Success Feedback**: Confirmation messages and animations

## 🚀 Development Commands

### Backend

```bash
cd backend

# Install dependencies
npm install

# Development mode (with auto-restart)
npm run dev

# Production mode
npm start

# Check for linting issues
npm run lint
```

### Frontend

```bash
cd frontend/seo-domain-app

# Install dependencies
npm install

# Development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Failed**
   - Check MySQL service is running
   - Verify database credentials in `config.env`
   - Ensure MySQL port is accessible

2. **Email Not Sending**
   - Verify Gmail credentials
   - Check App Password is correct
   - Ensure 2FA is enabled on Gmail

3. **File Upload Issues**
   - Check `uploads` directory permissions
   - Verify file size limits
   - Ensure image file format is supported

4. **Port Already in Use**
   - Change port in `config.env`
   - Kill process using the port
   - Use different port for frontend/backend

### Debug Mode

Enable debug logging by setting:
```env
NODE_ENV=development
DEBUG=*
```

## 📝 Environment Variables Reference

| Variable | Description | Default | Required |
|----------|-------------|---------|----------|
| `PORT` | Server port | 5000 | No |
| `NODE_ENV` | Environment mode | development | No |
| `DB_HOST` | Database host | localhost | Yes |
| `DB_USER` | Database username | root | Yes |
| `DB_PASSWORD` | Database password | - | Yes |
| `DB_NAME` | Database name | user_registration_db | No |
| `DB_PORT` | Database port | 3306 | No |
| `EMAIL_HOST` | SMTP host | smtp.gmail.com | Yes |
| `EMAIL_PORT` | SMTP port | 587 | No |
| `EMAIL_USER` | Email username | - | Yes |
| `EMAIL_PASS` | Email password/app password | - | Yes |
| `EMAIL_FROM` | From email address | - | Yes |
| `JWT_SECRET` | JWT secret key | - | Yes |
| `UPLOAD_PATH` | File upload directory | ./uploads | No |
| `MAX_FILE_SIZE` | Maximum file size (bytes) | 5242880 | No |

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- **React.js** team for the amazing framework
- **TailwindCSS** for the utility-first CSS framework
- **Express.js** for the web application framework
- **MySQL** for the reliable database system
- **Nodemailer** for email functionality
- **Multer** for file upload handling

## 📞 Support

If you encounter any issues or have questions:

1. Check the troubleshooting section above
2. Review the API documentation
3. Check the console logs for error messages
4. Create an issue in the repository

---

**Happy Coding! 🎉**
