import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock, ArrowRight, UserPlus } from 'lucide-react';

const Login = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData)
            });
            const data = await response.json();

            if (data.success) {
                localStorage.setItem('user', JSON.stringify(data.user));
                alert("Login Successful! Welcome " + data.user.name);
                navigate('/');
                // Small trick to refresh header state simply in this prototype
                window.location.reload();
            } else {
                alert(data.error || "Login Failed");
            }
        } catch (error) {
            console.error(error);
            alert("Server Error");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-[80vh] flex items-center justify-center animate-fade-in pb-20">
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100 w-full max-w-md relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-brand-orange via-white to-brand-green"></div>

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-brand-navy">Welcome Back</h1>
                    <p className="text-brand-green font-bold">ਜੀ ਆਇਆਂ ਨੂੰ</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Email (ਈਮੇਲ)</label>
                        <div className="relative group">
                            <User className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={20} />
                            <input
                                type="email"
                                name="email"
                                required
                                value={formData.email}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-orange rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                placeholder="name@example.com"
                            />
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-bold text-gray-700 mb-2 ml-1">Password (ਪਾਸਵਰਡ)</label>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-3.5 text-gray-400 group-focus-within:text-brand-orange transition-colors" size={20} />
                            <input
                                type="password"
                                name="password"
                                required
                                value={formData.password}
                                onChange={handleChange}
                                className="w-full pl-12 pr-4 py-3 bg-slate-50 border-2 border-transparent focus:border-brand-orange rounded-xl outline-none transition-all font-medium text-gray-800 focus:bg-white"
                                placeholder="••••••••"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-brand-navy text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-900 shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
                    >
                        {loading ? 'Logging in...' : 'Login Securely'} <ArrowRight size={20} />
                    </button>
                </form>

                <div className="mt-6 text-center">
                    <p className="text-gray-500 text-sm">Don't have an account?</p>
                    <button
                        onClick={() => navigate('/signup')}
                        className="text-brand-orange font-bold hover:underline flex items-center justify-center gap-1 mx-auto mt-1"
                    >
                        <UserPlus size={16} /> Create New Account
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
