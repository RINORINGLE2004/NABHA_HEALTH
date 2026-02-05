import { Heart, Globe, Users, ShieldCheck, Activity, Brain } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const About = () => {
    const navigate = useNavigate();

    const features = [
        {
            icon: <Activity size={32} className="text-brand-orange" />,
            title: "Symptom Analysis (ਲੱਛਣ ਜਾਂਚ)",
            description: "AI-powered tool to assess symptoms instantly and suggest care."
        },
        {
            icon: <Users size={32} className="text-blue-500" />,
            title: "Tele-Consultation (ਨਲਾਈਨ ਡਾਕਟਰੀ ਸਲਾਹ)",
            description: "Connect with specialist doctors via Audio or Video call."
        },
        {
            icon: <Globe size={32} className="text-green-500" />,
            title: "Village Health Map (ਪਿੰਡ ਦੀ ਸਿਹਤ ਨਕਸ਼ਾ)",
            description: "Real-time monitoring of health trends across villages to prevent outbreaks."
        },
        {
            icon: <ShieldCheck size={32} className="text-purple-500" />,
            title: "Secure & Transparent (ਸੁਰੱਖਿਅਤ)",
            description: "Blockchain-backed system ensures medicine quality and patient privacy."
        },
        {
            icon: <Brain size={32} className="text-yellow-500" />,
            title: "AI & Voice Assistant (ਆਵਾਜ਼ ਸਹਾਇਕ)",
            description: "Voice-guided navigation and symptom reporting for elderly users."
        },
        {
            icon: <Heart size={32} className="text-red-500" />,
            title: "Community Care (ਭਾਈਚਾਰਕ ਸੇਵਾ)",
            description: "Medical camps, school health programs, and medicine donation drives."
        }
    ];

    return (
        <div className="space-y-12 animate-fade-in pb-12">
            {/* Hero Section */}
            <div className="bg-gradient-to-br from-brand-navy to-blue-900 rounded-3xl p-10 md:p-16 text-center text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange opacity-10 rounded-full blur-3xl -mr-20 -mt-20"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-brand-green opacity-10 rounded-full blur-3xl -ml-20 -mb-20"></div>

                <h1 className="text-4xl md:text-6xl font-extrabold mb-6 relative z-10">
                    Revolutionizing Rural Healthcare
                </h1>
                <p className="text-xl md:text-2xl font-light text-blue-100 max-w-3xl mx-auto mb-10 relative z-10">
                    Bridging the gap between villages and quality medical care through innovation.
                </p>
                <div className="flex justify-center gap-4 relative z-10">
                    <button onClick={() => navigate('/signup')} className="px-8 py-3 bg-brand-orange text-white font-bold rounded-xl shadow-lg hover:bg-orange-600 transition-transform hover:scale-105">
                        Join the Mission
                    </button>
                    <button onClick={() => navigate('/doctors')} className="px-8 py-3 bg-white/10 backdrop-blur-md text-white font-bold rounded-xl border border-white/20 hover:bg-white/20 transition-transform hover:scale-105">
                        Find a Doctor
                    </button>
                </div>
            </div>

            {/* Mission Section */}
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="space-y-6">
                    <h2 className="text-3xl font-bold text-brand-navy border-l-4 border-brand-orange pl-4">
                        Our Mission (ਸਾਡਾ ਮਿਸ਼ਨ)
                    </h2>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        **Nabha Rural Health Connect** is designed to solve the critical "last-mile" problem in healthcare.
                        We empower Village Health Guardians (ASHAs) with digital tools, connect patients to city doctors remotely,
                        and ensure life-saving medicines reach the remotest corners through a transparent supply chain.
                    </p>
                    <p className="text-gray-600 text-lg leading-relaxed">
                        Our platform integrates **Artificial Intelligence**, **Blockchain**, and **Community Data** to shift healthcare
                        from <span className="text-red-500 font-bold">Reactive</span> to <span className="text-green-600 font-bold">Preventive</span>.
                    </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-orange-50 p-6 rounded-2xl text-center">
                        <h3 className="text-4xl font-extrabold text-brand-orange mb-2">50+</h3>
                        <p className="text-gray-600 font-medium">Villages Covered</p>
                    </div>
                    <div className="bg-green-50 p-6 rounded-2xl text-center">
                        <h3 className="text-4xl font-extrabold text-brand-green mb-2">24/7</h3>
                        <p className="text-gray-600 font-medium">Medical Support</p>
                    </div>
                    <div className="bg-blue-50 p-6 rounded-2xl text-center">
                        <h3 className="text-4xl font-extrabold text-blue-600 mb-2">10k+</h3>
                        <p className="text-gray-600 font-medium">Patients Served</p>
                    </div>
                    <div className="bg-purple-50 p-6 rounded-2xl text-center">
                        <h3 className="text-4xl font-extrabold text-purple-600 mb-2">100%</h3>
                        <p className="text-gray-600 font-medium">Verified Meds</p>
                    </div>
                </div>
            </div>

            {/* Features Grid */}
            <div>
                <h2 className="text-3xl font-bold text-center text-brand-navy mb-12">Key Features (ਮੁੱਖ ਵਿਸ਼ੇਸ਼ਤਾਵਾਂ)</h2>
                <div className="grid md:grid-cols-3 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group">
                            <div className="bg-slate-50 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-white group-hover:shadow-md transition-colors">
                                {feature.icon}
                            </div>
                            <h3 className="text-xl font-bold text-brand-navy mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>

            {/* CTA */}
            <div className="bg-brand-green/10 rounded-3xl p-12 text-center border border-brand-green/20">
                <h2 className="text-2xl font-bold text-brand-green mb-4">Ready to make a difference?</h2>
                <p className="text-gray-600 mb-8 max-w-2xl mx-auto">
                    Whether you are a Doctor, Volunteer, or Donor, your contribution can save lives in rural Nabha.
                </p>
                <div className="flex justify-center gap-4">
                    <button onClick={() => navigate('/donate')} className="px-6 py-3 bg-brand-green text-white font-bold rounded-xl shadow hover:bg-green-700 transition-colors">
                        Donate Now
                    </button>
                    <button onClick={() => navigate('/guardian')} className="px-6 py-3 border-2 border-brand-green text-brand-green font-bold rounded-xl hover:bg-brand-green hover:text-white transition-colors">
                        View Dashboard
                    </button>
                </div>
            </div>
        </div>
    );
};

export default About;
