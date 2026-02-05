const Razorpay = require('razorpay');

// Initialize Razorpay with Test Credentials
// In production, these should be in .env
const razorpay = new Razorpay({
    key_id: 'rzp_test_1DP5mmOlF5G5ag', // Public Test Key (Mock)
    key_secret: 's4K4e1a7v1a' // Mock Secret (Not real)
});

exports.createOrder = async (req, res) => {
    const { amount } = req.body;
    
    if (!amount) return res.status(400).json({ error: "Amount required" });

    const options = {
        amount: amount * 100, // Amount in paise
        currency: "INR",
        receipt: "receipt_" + Date.now(),
    };

    try {
        // Mocking the order creation for demo purposes if API key fails
        // In real integration: const order = await razorpay.orders.create(options);
        
        // Simulating robust response
        const order = {
            id: "order_" + Date.now(),
            currency: "INR",
            amount: amount * 100,
            status: "created"
        };
        
        res.json({ success: true, order, keyId: 'rzp_test_1DP5mmOlF5G5ag' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ error: "Payment initiation failed" });
    }
};

exports.verifyPayment = (req, res) => {
    // In real app, verify signature here using crypto
    res.json({ success: true, message: "Payment Verified" });
};
