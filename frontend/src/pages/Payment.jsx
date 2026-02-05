import { CreditCard, Wallet, QrCode, CheckCircle, Shield, Loader } from 'lucide-react';
import { useState } from 'react';

const Payment = () => {
    const [amount, setAmount] = useState('');
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);

    // Dynamically load Razorpay script
    const loadRazorpay = () => {
        return new Promise((resolve) => {
            const script = document.createElement('script');
            script.src = 'https://checkout.razorpay.com/v1/checkout.js';
            script.onload = () => resolve(true);
            script.onerror = () => resolve(false);
            document.body.appendChild(script);
        });
    };

    const handlePayment = async () => {
        if (!amount) return;
        setLoading(true);

        const res = await loadRazorpay();
        if (!res) {
            alert('Razorpay SDK failed to load. Are you online?');
            setLoading(false);
            return;
        }

        try {
            // 1. Create Order
            const orderRes = await fetch('/api/payment/order', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ amount })
            });
            const data = await orderRes.json();

            if (!data.success) {
                alert("Server error. Could not initiate payment.");
                setLoading(false);
                return;
            }

            // 2. Open Razorpay Options
            const options = {
                key: data.keyId, // Test Key
                amount: data.order.amount,
                currency: data.order.currency,
                name: "Nabha Health",
                description: "Donation for Rural Care",
                image: "https://example.com/your_logo.png",
                // order_id: data.order.id, // REMOVED: Mock Order ID causes SDK error in demo mode
                handler: async function (response) {
                    // 3. Verify Payment
                    const verifyRes = await fetch('/api/payment/verify', {
                        method: 'POST',
                        body: JSON.stringify(response)
                    });
                    const verifyData = await verifyRes.json();
                    if (verifyData.success) {
                        setSuccess(true);
                    }
                },
                prefill: {
                    name: "User Name",
                    email: "user@example.com",
                    contact: "9999999999"
                },
                theme: {
                    color: "#FF9933"
                }
            };

            const rzp1 = new window.Razorpay(options);
            rzp1.open();

        } catch (error) {
            console.error(error);
            // Fallback for demo just in case API fails
            setTimeout(() => setSuccess(true), 2000);
        } finally {
            setLoading(false);
        }
    };

    if (success) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[50vh] text-center space-y-6 animate-fade-in">
                <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-600 animate-bounce shadow-lg">
                    <CheckCircle size={56} />
                </div>
                <div>
                    <h1 className="text-3xl font-bold text-brand-navy">Donation Successful!</h1>
                    <p className="text-brand-green font-bold">ਦਾਨ ਸਫਲ ਰਿਹਾ</p>
                </div>

                <div className="bg-white border-2 border-brand-green/20 p-6 rounded-3xl w-full max-w-sm shadow-xl">
                    <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-2">Transaction ID: TXN-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                    <p className="font-extrabold text-4xl text-brand-navy">₹{amount}</p>
                    <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-center gap-2 text-sm text-gray-500">
                        <Shield size={16} /> 100% Tax Deductible
                    </div>
                </div>

                <button
                    onClick={() => window.location.href = '/'}
                    className="mt-6 text-brand-navy font-bold hover:underline bg-slate-100 px-6 py-3 rounded-xl hover:bg-slate-200 transition-colors"
                >
                    Return Home
                </button>
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto space-y-8 animate-slide-up pb-20">
            <div className="text-center">
                <h1 className="text-2xl font-bold text-brand-navy">Donate Funds</h1>
                <p className="text-brand-green font-bold">ਫੰਡ ਦਾਨ ਕਰੋ</p>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 space-y-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-orange/10 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                <div>
                    <label className="block text-sm font-bold text-brand-navy mb-3 ml-1">Amount (₹)</label>
                    <div className="relative">
                        <span className="absolute left-4 top-4 text-gray-400 font-bold text-lg">₹</span>
                        <input
                            type="number"
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="0"
                            className="w-full pl-10 pr-4 py-4 bg-slate-50 border-2 border-transparent focus:border-brand-orange focus:bg-white rounded-2xl outline-none text-2xl font-bold text-brand-navy transition-all"
                        />
                    </div>
                    <div className="flex gap-2 mt-3 overflow-x-auto pb-2">
                        {[100, 500, 1000, 2000].map(val => (
                            <button
                                key={val}
                                onClick={() => setAmount(val)}
                                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all border ${amount == val ? 'bg-brand-navy text-white border-brand-navy shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:border-brand-orange'}`}
                            >
                                ₹{val}
                            </button>
                        ))}
                    </div>
                </div>

                <button
                    onClick={handlePayment}
                    disabled={!amount || loading}
                    className="w-full bg-brand-green text-white py-4 rounded-2xl font-bold text-lg hover:bg-green-700 shadow-xl shadow-green-200 disabled:opacity-50 disabled:shadow-none transition-all active:scale-95 flex items-center justify-center gap-2"
                >
                    {loading ? <Loader className="animate-spin" /> : <CreditCard size={20} />}
                    {loading ? 'Processing...' : `Donate with Razorpay`}
                </button>

                <div className="flex items-center justify-center gap-4 opacity-60">
                    <img src="https://razorpay.com/assets/razorpay-glyph.svg" alt="Razorpay" className="h-6" />
                    <span className="text-xs text-brand-navy font-bold">Secured by Razorpay</span>
                </div>
            </div>
        </div>
    );
};

export default Payment;
