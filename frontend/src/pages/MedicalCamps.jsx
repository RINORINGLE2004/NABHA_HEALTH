import { MapPin, Calendar, Clock, Heart } from 'lucide-react';

const MedicalCamps = () => {
    const camps = [
        { id: 1, name: 'Eye Checkup Camp', namePu: 'ਅੱਖਾਂ ਦਾ ਚੈਕਅਪ', location: 'Govt School, Rampur', date: 'Oct 25, 2026', time: '9 AM - 2 PM' },
        { id: 2, name: 'General Health & Blood Test', namePu: 'ਸਿਹਤ ਅਤੇ ਖੂਨ ਦੀ ਜਾਂਚ', location: 'Panchayat Hall, Sohana', date: 'Oct 28, 2026', time: '10 AM - 4 PM' },
        { id: 3, name: 'Vaccination Drive', namePu: 'ਟੀਕਾਕਰਨ ਮੁਹਿੰਮ', location: 'Community Center, Kishanpur', date: 'Nov 1, 2026', time: '9 AM - 5 PM' },
    ];

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            <div>
                <h1 className="text-3xl font-bold text-brand-navy">Medical Camps</h1>
                <p className="text-brand-green font-bold text-lg">ਮੈਡੀਕਲ ਕੈਂਪ</p>
                <p className="text-gray-500">Free healthcare camps in your village.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {camps.map(camp => (
                    <div key={camp.id} className="bg-white rounded-3xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 group">
                        <div className="h-40 bg-gradient-to-br from-brand-navy to-blue-700 flex items-center justify-center relative overflow-hidden">
                            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white to-transparent"></div>
                            <span className="text-6xl font-black text-white/20 absolute -bottom-4 -right-4">{camp.id}</span>
                            <Heart className="text-white w-16 h-16 drop-shadow-lg" fill="currentColor" />
                        </div>

                        <div className="p-6 space-y-4">
                            <div>
                                <h3 className="font-bold text-xl text-brand-navy leading-tight group-hover:text-brand-orange transition-colors">{camp.name}</h3>
                                <p className="text-sm font-bold text-brand-green">{camp.namePu}</p>
                            </div>

                            <div className="space-y-3 text-sm text-gray-600 bg-slate-50 p-4 rounded-xl border border-gray-100">
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-orange-100 text-brand-orange rounded-lg"><MapPin size={16} /></div>
                                    <span className="font-medium">{camp.location}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-green-100 text-brand-green rounded-lg"><Calendar size={16} /></div>
                                    <span className="font-medium">{camp.date}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="p-1.5 bg-blue-100 text-brand-navy rounded-lg"><Clock size={16} /></div>
                                    <span className="font-medium">{camp.time}</span>
                                </div>
                            </div>

                            <button className="w-full bg-brand-navy text-white py-3 rounded-xl text-sm font-bold hover:bg-blue-900 transition-colors shadow-md">
                                View Details & Register
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default MedicalCamps;
