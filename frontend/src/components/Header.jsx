import { Link } from 'react-router-dom';
import { Menu, X, Bell, User, Phone } from 'lucide-react';
import { useState, useEffect } from 'react';

const Header = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('user');
        setUser(null);
        window.location.href = '/';
    };

    return (
        <header className="bg-white/90 backdrop-blur-md shadow-md sticky top-0 z-50 border-b-2 border-brand-orange">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                {/* Logo */}
                <Link to="/" className="flex items-center space-x-3 group">
                    <div className="w-10 h-10 bg-gradient-to-br from-brand-orange to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:rotate-12 transition-transform">
                        N
                    </div>
                    <div className="flex flex-col">
                        <span className="text-lg font-bold text-brand-navy leading-none">Nabha Health</span>
                        <span className="text-[10px] font-bold text-brand-green uppercase tracking-wider">Graam Seva (ਪਿੰਡ ਸੇਵਾ)</span>
                    </div>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center space-x-2 bg-orange-50/50 p-1.5 rounded-full border border-orange-100">
                    {[
                        { path: '/', label: 'Home', punjabi: 'ਘਰ' },
                        { path: '/about', label: 'About', punjabi: 'ਸਾਡੇ ਬਾਰੇ' },
                        { path: '/guardian', label: 'Guardian', punjabi: 'ਰਾਖਾ' },
                        { path: '/doctors', label: 'Doctors', punjabi: 'ਡਾਕਟਰ' },
                        { path: '/donate', label: 'Donate', punjabi: 'ਦਾਨ' },
                        { path: '/report-issue', label: 'Issues', punjabi: 'ਸ਼ਿਕਾਇਤ' },
                    ].map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="px-5 py-1.5 rounded-full text-brand-navy hover:bg-brand-orange hover:text-white transition-all duration-300 font-medium text-sm flex flex-col items-center leading-none group relative overflow-hidden"
                        >
                            <span className="relative z-10">{link.label}</span>
                            <span className="text-[10px] opacity-60 group-hover:opacity-100 group-hover:text-white relative z-10">{link.punjabi}</span>
                        </Link>
                    ))}
                </nav>

                {/* Action Icons */}
                <div className="hidden md:flex items-center space-x-3">
                    {user ? (
                        <div className="flex items-center gap-3">
                            <div className="text-right">
                                <p className="text-sm font-bold text-brand-navy">{user.name}</p>
                                <button onClick={handleLogout} className="text-xs text-red-500 font-bold hover:underline">Logout</button>
                            </div>
                            <div className="w-10 h-10 bg-brand-green text-white rounded-full flex items-center justify-center font-bold shadow-md">
                                {user.name.charAt(0)}
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-brand-navy text-white px-5 py-2 rounded-xl font-bold text-sm shadow-md hover:bg-blue-900 transition-colors">
                            Login
                        </Link>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-brand-navy"
                    onClick={() => setIsMenuOpen(!isMenuOpen)}
                >
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Nav */}
            {isMenuOpen && (
                <div className="md:hidden bg-white/95 backdrop-blur-xl border-t border-orange-200 p-4 space-y-2 absolute w-full shadow-2xl animate-slide-up z-50">
                    {[
                        { path: '/', label: 'Home', punjabi: 'ਘਰ' },
                        { path: '/about', label: 'About', punjabi: 'ਸਾਡੇ ਬਾਰੇ' },
                        { path: '/guardian', label: 'Guardian Panel', punjabi: 'ਰਾਖਾ ਪੈਨਲ' },
                        { path: '/doctors', label: 'Find Doctors', punjabi: 'ਡਾਕਟਰ ਲੱਭੋ' },
                        { path: '/donate', label: 'Donate', punjabi: 'ਦਾਨ ਕਰੋ' },
                        { path: '/report-issue', label: 'Report Issue', punjabi: 'ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ' },
                    ].map((link) => (
                        <Link
                            key={link.path}
                            to={link.path}
                            className="block p-3 rounded-xl hover:bg-orange-50 transition-colors border-b border-gray-50 last:border-0"
                            onClick={() => setIsMenuOpen(false)}
                        >
                            <div className="text-brand-navy font-bold">{link.label}</div>
                            <div className="text-xs text-brand-orange font-medium">{link.punjabi}</div>
                        </Link>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Header;
