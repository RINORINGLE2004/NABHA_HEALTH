import { useNavigate } from 'react-router-dom';
import {
    Stethoscope,
    AlertTriangle,
    Pill,
    HeartHandshake,
    UserPlus,
    Activity,
    Phone,
    MessageSquare
} from 'lucide-react';

const Home = () => {
    const navigate = useNavigate();

    const ActionButton = ({ icon: Icon, label, punjabi, color, onClick }) => (
        <button
            onClick={onClick}
            className={`${color} text-white p-4 rounded-2xl shadow-lg flex flex-col items-center justify-center gap-2 hover-card relative overflow-hidden group`}
        >
            <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full -mr-8 -mt-8 pointer-events-none group-hover:scale-150 transition-transform duration-500"></div>
            <Icon size={32} className="relative z-10" />
            <div className="text-center relative z-10">
                <span className="block font-bold text-sm sm:text-base leading-tight">{label}</span>
                <span className="block text-xs opacity-90 font-medium">{punjabi}</span>
            </div>
        </button>
    );

    const StatusCard = ({ title, punjabiTitle, value, subtext, icon: Icon, color }) => (
        <div className="bg-white p-5 rounded-2xl shadow-md border-b-4 border-transparent hover:border-brand-orange transition-all duration-300 hover:shadow-xl flex items-center justify-between group">
            <div>
                <h3 className="text-gray-500 text-xs font-bold uppercase tracking-wider">{title} <span className="text-brand-orange">({punjabiTitle})</span></h3>
                <p className="text-3xl font-extrabold text-brand-navy mt-1 group-hover:text-brand-orange transition-colors">{value}</p>
                <p className="text-xs text-brand-green font-bold mt-1 bg-green-50 inline-block px-2 py-0.5 rounded-full">{subtext}</p>
            </div>
            <div className={`p-4 rounded-full ${color.bg} ${color.text} group-hover:scale-110 transition-transform`}>
                <Icon size={28} />
            </div>
        </div>
    );

    const ReportIssueCard = () => (
        <div
            onClick={() => navigate('/report-issue')}
            className="col-span-1 md:col-span-3 bg-white p-5 rounded-2xl shadow-sm border border-gray-100 hover:shadow-md hover:border-brand-orange transition-all cursor-pointer group flex items-center justify-between"
        >
            <div className="flex items-center gap-4">
                <div className="bg-red-50 p-3 rounded-full text-red-500 group-hover:bg-red-500 group-hover:text-white transition-colors">
                    <MessageSquare size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-gray-800 group-hover:text-brand-orange transition-colors">Report an Issue (ਸ਼ਿਕਾਇਤ ਦਰਜ ਕਰੋ)</h3>
                    <p className="text-xs text-gray-500">Face any problem? Let us know directly.</p>
                </div>
            </div>
            <div className="text-gray-300 group-hover:text-brand-orange transition-colors">→</div>
        </div>
    );

    return (
        <div className="space-y-8 animate-fade-in pb-20">
            {/* Hero Section */}
            <div className="bg-gradient-to-r from-orange-500 via-brand-orange to-yellow-500 p-8 rounded-3xl shadow-xl text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none"></div>
                <div className="relative z-10">
                    <h1 className="text-3xl md:text-4xl font-bold mb-2">Sat Sri Akal! (ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ) 🙏</h1>
                    <p className="opacity-90 text-lg">Your village health companion is ready. How can we help?</p>
                    <p className="opacity-80 text-sm mt-1">ਤੁਹਾਡੀ ਸਿਹਤ, ਸਾਡੀ ਜ਼ਿੰਮੇਵਾਰੀ</p>
                </div>
            </div>

            {/* Quick Actions Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                <ActionButton
                    icon={Activity}
                    label="Report"
                    punjabi="ਬਿਮਾਰੀ ਦੱਸੋ"
                    color="bg-gradient-to-br from-red-500 to-red-600"
                    onClick={() => navigate('/report')}
                />
                <ActionButton
                    icon={Stethoscope}
                    label="Doctors"
                    punjabi="ਡਾਕਟਰ ਲੱਭੋ"
                    color="bg-gradient-to-br from-blue-500 to-blue-600"
                    onClick={() => navigate('/doctors')}
                />
                <ActionButton
                    icon={Pill}
                    label="Medicine"
                    punjabi="ਦਵਾਈਆਂ"
                    color="bg-gradient-to-br from-brand-green to-green-700"
                    onClick={() => navigate('/pharmacy')}
                />
                <ActionButton
                    icon={HeartHandshake}
                    label="Donate"
                    punjabi="ਦਾਨ ਕਰੋ"
                    color="bg-gradient-to-br from-orange-400 to-brand-orange"
                    onClick={() => navigate('/donate')}
                />
            </div>

            {/* Live Status Summary */}
            <div>
                <h2 className="text-xl font-bold text-brand-navy mb-4 flex items-center gap-2">
                    <span>Live Updates</span>
                    <span className="text-sm font-normal text-gray-500">(ਲਾਈਵ ਅੱਪਡੇਟ)</span>
                    <span className="h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <StatusCard
                        title="Doctors Available"
                        punjabiTitle="ਮੌਜੂਦਾ ਡਾਕਟਰ"
                        value="12"
                        subtext="General & Specialist"
                        icon={UserPlus}
                        color={{ bg: 'bg-blue-100', text: 'text-blue-600' }}
                    />
                    <StatusCard
                        title="Active Alerts"
                        punjabiTitle="ਚੇਤਾਵਨੀਆਂ"
                        value="3"
                        subtext="2 Villages Affected"
                        icon={AlertTriangle}
                        color={{ bg: 'bg-red-100', text: 'text-red-600' }}
                    />
                    <StatusCard
                        title="Medicine Stock"
                        punjabiTitle="ਦਵਾਈ ਦਾ ਸਟਾਕ"
                        value="OK"
                        subtext="Antibiotics Refilled"
                        icon={Pill}
                        color={{ bg: 'bg-green-100', text: 'text-brand-green' }}
                    />
                </div>
                <div className="mt-4">
                    <ReportIssueCard />
                </div>
            </div>

            {/* Emergency Section */}
            <div className="bg-red-50 border border-red-200 p-6 rounded-2xl flex flex-col md:flex-row items-center justify-between gap-4 hover:shadow-lg transition-shadow">
                <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-red-600 animate-pulse">
                        <Phone size={24} />
                    </div>
                    <div>
                        <h3 className="text-red-700 font-bold text-lg">Emergency Assistance (ਐਮਰਜੈਂਸੀ)</h3>
                        <p className="text-red-600 text-sm">Need an ambulance? Call 108 immediately.</p>
                    </div>
                </div>
                <button className="w-full md:w-auto bg-red-600 text-white px-8 py-3 rounded-xl font-bold hover:bg-red-700 hover:scale-105 transition-all shadow-lg shadow-red-200 flex items-center justify-center gap-2">
                    Call Help (ਮਦਦ)
                </button>
            </div>
        </div>
    );
};

export default Home;
