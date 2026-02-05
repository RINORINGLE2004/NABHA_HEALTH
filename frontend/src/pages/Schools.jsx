import { School, UserCheck, ShieldCheck, Activity } from 'lucide-react';

const Schools = () => {
    const schools = [
        { id: 1, name: 'Govt Primary School, Rampur', namePu: 'ਸਰਕਾਰੀ ਪ੍ਰਾਇਮਰੀ ਸਕੂਲ, ਰਾਮਪੁਰ', students: 120, checked: 85, healthVar: 'good' },
        { id: 2, name: 'Saraswati Vidya Mandir', namePu: 'ਸਰਸਵਤੀ ਵਿਦਿਆ ਮੰਦਰ', students: 250, checked: 100, healthVar: 'warning' },
    ];

    return (
        <div className="space-y-8 animate-slide-up pb-20">
            <div>
                <h1 className="text-3xl font-bold text-brand-navy">School Health Mapping</h1>
                <p className="text-brand-green font-bold text-lg">ਸਕੂਲ ਸਿਹਤ ਮੈਪਿੰਗ</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {schools.map(school => (
                    <div key={school.id} className="bg-white p-6 rounded-3xl shadow-lg border border-gray-100 hover:border-brand-orange hover:shadow-xl transition-all duration-300 group">
                        <div className="flex justify-between items-start mb-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-purple-100 p-3 rounded-2xl text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-colors shadow-sm">
                                    <School size={32} />
                                </div>
                                <div>
                                    <h3 className="font-bold text-xl text-brand-navy leading-tight">{school.name}</h3>
                                    <p className="text-sm font-bold text-purple-600">{school.namePu}</p>
                                    <p className="text-xs text-gray-500 mt-1 font-medium">{school.students} Students Enrolled</p>
                                </div>
                            </div>
                            {school.healthVar === 'warning' && (
                                <span className="bg-red-50 text-red-600 px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wide border border-red-100 animate-pulse">Needs Attention</span>
                            )}
                        </div>

                        <div className="grid grid-cols-3 gap-3 text-center">
                            <div className="bg-slate-50 p-3 rounded-2xl border border-gray-100">
                                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider">Total</p>
                                <p className="font-extrabold text-brand-navy text-xl">{school.students}</p>
                            </div>
                            <div className="bg-slate-50 p-3 rounded-2xl border border-gray-100">
                                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider">Screened</p>
                                <p className="font-extrabold text-brand-green text-xl">{school.checked}</p>
                            </div>
                            <div className="bg-slate-50 p-3 rounded-2xl border border-gray-100">
                                <p className="text-[10px] uppercase font-bold text-gray-400 mb-1 tracking-wider">Issues</p>
                                <p className={`font-extrabold text-xl ${school.healthVar === 'warning' ? 'text-red-600' : 'text-gray-400'}`}>
                                    {school.healthVar === 'warning' ? '12' : '2'}
                                </p>
                            </div>
                        </div>

                        <button className="w-full mt-6 bg-white border-2 border-purple-100 text-purple-600 py-3 rounded-xl font-bold hover:bg-purple-50 transition-colors">
                            View Health Report
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Schools;
