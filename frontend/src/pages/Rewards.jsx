import { Award, Star, Gift, CheckCircle } from 'lucide-react';

const Rewards = () => {
    return (
        <div className="space-y-8 animate-slide-up pb-20">
            <div className="bg-gradient-to-br from-yellow-400 via-orange-400 to-red-500 p-8 rounded-3xl text-white text-center shadow-xl relative overflow-hidden">
                <div className="absolute inset-0 bg-white/10 [mask-image:radial-gradient(ellipse_at_center,white,transparent)]"></div>
                <Star className="w-16 h-16 mx-auto mb-2 fill-white animate-spin-slow" />
                <h1 className="text-5xl font-black mb-1 drop-shadow-sm">1,250</h1>
                <p className="font-bold text-lg opacity-90 uppercase tracking-widest">Karma Points (ਕਰਮਾ ਅੰਕ)</p>
                <div className="mt-6 flex justify-center gap-2">
                    <span className="bg-white/20 px-4 py-1 rounded-full text-xs font-bold backdrop-blur-sm">Silver Tier</span>
                    <span className="bg-white/20 px-4 py-1 rounded-full text-xs font-bold backdrop-blur-sm">Top 10% Donor</span>
                </div>
            </div>

            <div>
                <h2 className="font-bold text-brand-navy text-xl mb-4">Redeem Rewards (ਇਨਾਮ ਪ੍ਰਾਪਤ ਕਰੋ)</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {[
                        { title: 'Free Health Checkup', titlePu: 'ਮੁਫ਼ਤ ਸਿਹਤ ਜਾਂਚ', cost: 500, icon: <Award className="text-blue-500" size={28} /> },
                        { title: 'Medicine Discount (10%)', titlePu: 'ਦਵਾਈ ਛੋਟ', cost: 300, icon: <Gift className="text-purple-500" size={28} /> },
                    ].map((item, i) => (
                        <div key={i} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex justify-between items-center group hover:border-brand-orange transition-colors">
                            <div className="flex items-center gap-5">
                                <div className="p-4 bg-slate-50 rounded-2xl group-hover:bg-orange-50 transition-colors shadow-inner">{item.icon}</div>
                                <div>
                                    <h3 className="font-bold text-lg text-brand-navy">{item.title}</h3>
                                    <p className="text-xs text-gray-500 font-bold">{item.titlePu}</p>
                                    <p className="text-xs text-brand-orange font-bold mt-1 bg-orange-50 px-2 py-0.5 rounded-lg inline-block">{item.cost} Karma Required</p>
                                </div>
                            </div>
                            <button className="bg-brand-navy text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-md hover:bg-blue-900 active:scale-95 transition-all">
                                Redeem
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Rewards;
