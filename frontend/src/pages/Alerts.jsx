import { AlertTriangle, Info, ShieldAlert } from 'lucide-react';

const Alerts = () => {
    // Mock Alerts Data
    const alerts = [
        {
            id: 1,
            type: 'Emergency',
            title: 'Dengue Outbreak in Rampur',
            titlePu: 'ਰਾਮਪੁਰ ਵਿੱਚ ਡੇਂਗੂ ਦਾ ਕਹਿਰ',
            description: 'High number of dengue cases reported in Sector 4. Mosquito fogging scheduled for tomorrow.',
            date: 'Today, 10:30 AM',
            severity: 'high'
        },
        {
            id: 2,
            type: 'Warning',
            title: 'Heatwave Alert',
            titlePu: 'ਗਰਮੀ ਦੀ ਲਹਿਰ',
            description: 'Temperatures expected to cross 45°C. Stay indoors between 12 PM and 4 PM.',
            date: 'Yesterday',
            severity: 'medium'
        },
        {
            id: 3,
            type: 'Info',
            title: 'Polio Vaccination Camp',
            titlePu: 'ਪੋਲੀਓ ਟੀਕਾਕਰਨ ਕੈਂਪ',
            description: 'Door-to-door vaccination drive this Sunday.',
            date: '2 Days Ago',
            severity: 'low'
        }
    ];

    const getIcon = (severity) => {
        switch (severity) {
            case 'high': return <ShieldAlert size={28} />;
            case 'medium': return <AlertTriangle size={28} />;
            default: return <Info size={28} />;
        }
    };

    const getColor = (severity) => {
        switch (severity) {
            case 'high': return 'bg-red-50 text-red-700 border-red-200 hover:bg-red-100';
            case 'medium': return 'bg-orange-50 text-orange-700 border-orange-200 hover:bg-orange-100';
            default: return 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100';
        }
    };

    return (
        <div className="space-y-8 animate-slide-up pb-20">
            <div>
                <h1 className="text-3xl font-bold text-brand-navy">Health Alerts</h1>
                <p className="text-brand-green font-bold text-lg">ਸਿਹਤ ਚੇਤਾਵਨੀਆਂ</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {alerts.map(alert => (
                    <div key={alert.id} className={`p-6 rounded-3xl border-2 flex flex-col justify-between gap-4 transition-all hover:scale-[1.02] shadow-sm hover:shadow-md ${getColor(alert.severity)}`}>
                        <div className="flex justify-between items-start">
                            <div className="p-3 bg-white/50 rounded-full backdrop-blur-sm">
                                {getIcon(alert.severity)}
                            </div>
                            <span className="text-xs font-bold uppercase tracking-wider bg-white/60 px-2 py-1 rounded-lg">{alert.date}</span>
                        </div>

                        <div>
                            <h3 className="font-bold text-xl leading-tight">{alert.title}</h3>
                            <p className="font-bold opacity-80 text-sm mb-2">{alert.titlePu}</p>
                            <p className="text-sm opacity-90 leading-relaxed bg-white/40 p-3 rounded-xl">{alert.description}</p>
                        </div>

                        <button className="w-full bg-white/80 py-2 rounded-xl text-sm font-bold shadow-sm hover:bg-white transition-colors">
                            View Details
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Alerts;
