import { Heart, DollarSign, Package, ArrowRight, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Donate = () => {
    const navigate = useNavigate();

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div className="bg-gradient-to-br from-brand-orange via-orange-500 to-red-500 p-8 rounded-3xl text-center text-white shadow-xl relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <Heart className="w-16 h-16 text-white mx-auto mb-4 fill-current animate-pulse" />
                <h1 className="text-3xl sm:text-4xl font-bold mb-2">Support Rural Health</h1>
                <p className="text-xl font-medium opacity-90">ਪਿੰਡਾਂ ਦੀ ਸਿਹਤ ਸੰਭਾਲ ਵਿੱਚ ਮਦਦ ਕਰੋ</p>
                <p className="text-sm mt-3 opacity-80 max-w-lg mx-auto">Your contribution brings doctors, medicines, and technology to the most remote villages.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Money Donation */}
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:border-green-200 transition-all hover:-translate-y-1 group">
                    <div className="flex items-start gap-5 mb-6">
                        <div className="bg-green-100 p-4 rounded-2xl text-green-600 group-hover:bg-green-600 group-hover:text-white transition-colors">
                            <DollarSign size={32} />
                        </div>
                        <div>
                            <h3 className="font-bold text-2xl text-brand-navy">Donate Funds</h3>
                            <p className="text-brand-green font-bold text-sm">ਪੈਸੇ ਦਾਨ ਕਰੋ</p>
                            <p className="text-gray-500 text-sm mt-1">Support medical camps & infrastructure.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/payment')}
                        className="w-full bg-brand-green text-white py-4 rounded-xl font-bold hover:bg-green-700 flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                    >
                        Donate Now <ArrowRight size={20} />
                    </button>
                </div>

                {/* Medicine Donation */}
                <div className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:border-blue-200 transition-all hover:-translate-y-1 group">
                    <div className="flex items-start gap-5 mb-6">
                        <div className="bg-blue-100 p-4 rounded-2xl text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-colors">
                            <Package size={32} />
                        </div>
                        <div>
                            <h3 className="font-bold text-2xl text-brand-navy">Donate Medicines</h3>
                            <p className="text-blue-600 font-bold text-sm">ਦਵਾਈਆਂ ਦਾਨ ਕਰੋ</p>
                            <p className="text-gray-500 text-sm mt-1">Share unused medicines safely.</p>
                        </div>
                    </div>
                    <button
                        onClick={() => navigate('/medicine-donate')}
                        className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                    >
                        Start Donation <ArrowRight size={20} />
                    </button>
                </div>
            </div>

            {/* Impact Section */}
            <h2 className="font-bold text-gray-800 text-xl flex items-center gap-2">
                <Shield className="text-brand-orange" /> Community Impact (ਅਸਰ)
            </h2>
            <div className="grid grid-cols-2 gap-4">
                <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-2xl text-center border border-orange-100">
                    <p className="text-3xl font-extrabold text-brand-orange">₹1.2L</p>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Funds Raised</p>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-2xl text-center border border-blue-100">
                    <p className="text-3xl font-extrabold text-brand-navy">500+</p>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">Lives Touched</p>
                </div>
            </div>

            <div className="text-center p-6 bg-slate-50 rounded-2xl border border-gray-100">
                <p className="text-gray-500 text-sm italic">"Seva done with a pure heart reaches God."</p>
            </div>
        </div>
    );
};

export default Donate;
