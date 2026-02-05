import { BookOpen, Video, PlayCircle, ExternalLink } from 'lucide-react';

const EducationSchedule = () => {
    const sessions = [
        { id: 1, title: 'Hygiene & Sanitation', titlePu: 'ਸਫਾਈ ਅਤੇ ਸਵੱਛਤਾ', type: 'Video', duration: '15 min', thumbnail: 'bg-blue-100 text-blue-500' },
        { id: 2, title: 'Nutrition for Kids', titlePu: 'ਬੱਚਿਆਂ ਲਈ ਪੋਸ਼ਣ', type: 'Live', duration: '45 min', thumbnail: 'bg-green-100 text-green-500', date: 'Tomorrow, 4 PM' },
        { id: 3, title: 'Dengue Prevention', titlePu: 'ਡੇਂਗੂ ਦੀ ਰੋਕਥਾਮ', type: 'Article', duration: '5 min Read', thumbnail: 'bg-orange-100 text-brand-orange' },
    ];

    return (
        <div className="space-y-8 animate-slide-up pb-20">
            <div className="bg-orange-50 p-8 rounded-3xl border border-orange-100">
                <h1 className="text-3xl font-bold text-brand-navy">Health Education</h1>
                <p className="text-brand-green font-bold text-lg">ਸਿਹਤ ਸਿੱਖਿਆ</p>
                <p className="text-gray-600 mt-2">Learn how to stay healthy and prevent diseases.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sessions.map(session => (
                    <div key={session.id} className="bg-white p-5 rounded-3xl shadow-sm border border-gray-100 flex gap-5 hover:shadow-xl hover:scale-[1.02] transition-all cursor-pointer group">
                        <div className={`w-28 h-28 ${session.thumbnail} rounded-2xl flex-shrink-0 flex items-center justify-center shadow-inner group-hover:scale-95 transition-transform`}>
                            {session.type === 'Video' ? <PlayCircle size={40} /> : <BookOpen size={40} />}
                        </div>
                        <div className="flex-1 flex flex-col justify-center">
                            <div className="flex justify-between items-center mb-2">
                                <span className="text-[10px] uppercase font-bold bg-slate-100 px-2 py-1 rounded-md text-gray-500">{session.type}</span>
                                <span className="text-xs font-bold text-gray-400">{session.duration}</span>
                            </div>
                            <h3 className="font-bold text-lg text-brand-navy leading-tight group-hover:text-brand-orange transition-colors">{session.title}</h3>
                            <p className="text-xs font-bold text-gray-500">{session.titlePu}</p>

                            {session.date ? (
                                <p className="text-xs font-bold text-brand-green mt-3 bg-green-50 p-2 rounded-lg inline-block">📅 {session.date}</p>
                            ) : (
                                <div className="mt-3 text-brand-navy font-bold text-xs flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                                    Start Learning <ExternalLink size={12} />
                                </div>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default EducationSchedule;
