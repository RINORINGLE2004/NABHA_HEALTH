import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Lock, CheckCircle } from 'lucide-react';

const Signup = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/auth/signup', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();

            if (data.success) {
                alert("Account Created! Please Login.");
                navigate('/login');
            } else {
                alert(data.error || "Signup Failed");
            }
        } catch (error) {
            console.error(error);
            alert("Server Error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center animate-slide-up pb-20">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 w-full max-w-md relative overflow-hidden">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-brand-navy">Create Account</h1>
                    <p className="text-brand-green font-bold">ਨਵਾਂ ਖਾਤਾ ਬਣਾਓ</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Full Name (ਪੂਰਾ ਨਾਮ)</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-green transition-colors" size={20} />
                            <input
                                type="text"
                                name="name"
                                required
                                value={formData.name}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-green rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                placeholder="John Doe"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email (ਈਮੇਲ)</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-green transition-colors" size={20} />
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-green rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                placeholder="name@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password (ਪਾਸਵਰਡ)</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-green transition-colors" size={20} />
                            <input
                                type="password"
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-green rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                placeholder="Create strong password"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-brand-green text-white py-4 rounded-xl font-bold text-lg hover:bg-green-700 shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        {loading ? 'Creating...' : 'Sign Up'} <CheckCircle size={20} />
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-gray-500 text-sm">Already have an account?</p>
                    <button
                        onClick={() => navigate('/login')}
                        className="text-brand-navy font-bold hover:underline"
                    >
                        Login here
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Signup;
