const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Basic Route
app.get('/', (req, res) => {
    res.send('Nabha Rural Health Connect API is running...');
});

// Import Routes
const predictionRoutes = require('./routes/predictionRoutes');
const blockchainController = require('./controllers/blockchainController');
const authController = require('./controllers/authController');
const doctorController = require('./controllers/doctorController');
const pharmacyController = require('./controllers/pharmacyController');
const paymentController = require('./controllers/paymentController');
const issueController = require('./controllers/issueController');

// ... (existing routes)

app.post('/api/issues', issueController.createIssue);
app.get('/api/issues', issueController.getAllIssues);

app.use('/api/predict', predictionRoutes);
app.post('/api/medicine/register', blockchainController.registerMedicine);
app.get('/api/medicine/verify/:batchId', blockchainController.verifyMedicine);

// Auth Routes
app.post('/api/auth/signup', authController.signup);
app.post('/api/auth/login', authController.login);

// Doctor Routes
app.get('/api/doctors', doctorController.getAllDoctors);
app.post('/api/doctors/book', doctorController.bookAppointment);

// Pharmacy Routes
app.get('/api/pharmacy', pharmacyController.getAllMedicines);
app.post('/api/pharmacy/scan', pharmacyController.scanMedicine);

// Payment Routes
app.post('/api/payment/order', paymentController.createOrder);
app.post('/api/payment/verify', paymentController.verifyPayment);

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT} (0.0.0.0)`);
});

process.on('uncaughtException', (err) => {
    console.error('UNCAUGHT EXCEPTION:', err);
});

process.on('unhandledRejection', (reason, promise) => {
    console.error('UNHANDLED REJECTION:', reason);
});

process.on('exit', (code) => {
    console.log(`Process exited with code: ${code}`);
});

// Keep-alive hack to prevent premature exit
setInterval(() => {
    // running
}, 10000);
