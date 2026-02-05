import { Outlet } from 'react-router-dom';
import Header from './Header';
import VoiceAssistant from './VoiceAssistant';

const Layout = () => {
    return (
        <div className="flex flex-col min-h-screen bg-slate-50">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-6">
                <Outlet />
            </main>
            <footer className="bg-gray-800 text-white py-6 mt-auto">
                <div className="container mx-auto px-4 text-center">
                    <p>© 2026 Nabha Rural Health Connect. All rights reserved.</p>
                    <p className="text-sm text-gray-400 mt-2">Empowering Villages with AI & Blockchain</p>
                </div>
            </footer>
            <VoiceAssistant />
        </div>
    );
};

export default Layout;
