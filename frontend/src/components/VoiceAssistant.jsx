import { useState, useRef, useEffect } from 'react';
import { Mic, X, MessageSquare, MicOff, Volume2, Keyboard } from 'lucide-react';
import { useLocation, useNavigate } from 'react-router-dom';

const VoiceAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [response, setResponse] = useState('ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਤੁਹਾਡੀ ਕੀ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ? (Sat Sri Akal!)');
    const [showKeyboard, setShowKeyboard] = useState(false);
    const [inputText, setInputText] = useState('');
    const navigate = useNavigate();
    const synthRef = useRef(window.speechSynthesis);

    const speak = (text) => {
        if (synthRef.current) {
            synthRef.current.cancel();
            const utterance = new SpeechSynthesisUtterance(text);
            utterance.lang = 'pa-IN';
            const voices = synthRef.current.getVoices();
            const punjabiVoice = voices.find(v => v.lang.includes('pa'));
            if (punjabiVoice) utterance.voice = punjabiVoice;
            synthRef.current.speak(utterance);
        }
    };

    const processCommand = (command) => {
        let reply = "";
        let targetPath = "";
        const cmd = command.toLowerCase();

        if (cmd.includes('ਡਾਕਟਰ') || cmd.includes('doctor') || cmd.includes('ilaaj')) {
            reply = "ਜੀ, ਮੈਂ ਤੁਹਾਨੂੰ ਡਾਕਟਰਾਂ ਵਾਲੇ ਪੇਜ 'ਤੇ ਲੈ ਕੇ ਜਾ ਰਿਹਾ ਹਾਂ। (Taking you to Doctors)";
            targetPath = '/doctors';
        } else if (cmd.includes('ਰਿਪੋਰਟ') || cmd.includes('report') || cmd.includes('ਬਿਮਾਰੀ') || cmd.includes('symptom')) {
            reply = "ਠੀਕ ਹੈ, ਆਪਣੀ ਬਿਮਾਰੀ ਦੱਸਣ ਲਈ ਇਹ ਫਾਰਮ ਭਰੋ। (Reporting Symptom)";
            targetPath = '/report';
        } else if (cmd.includes('ਦਾਨ') || cmd.includes('donate')) {
            reply = "ਧੰਨਵਾਦ! ਦਾਨ ਕਰਨ ਵਾਲੇ ਪੇਜ 'ਤੇ ਚੱਲਦੇ ਹਾਂ। (Going to Donation)";
            targetPath = '/donate';
        } else if (cmd.includes('ਰਾਖਾ') || cmd.includes('guardian') || cmd.includes('map')) {
            reply = "ਮੈਂ ਪਿੰਡਾਂ ਦਾ ਨਕਸ਼ਾ ਖੋਲ੍ਹ ਰਿਹਾ ਹਾਂ। (Opening Map)";
            targetPath = '/guardian';
        } else if (cmd.includes('ਦਵਾਈ') || cmd.includes('medicine') || cmd.includes('pharmacy')) {
            reply = "ਦਵਾਈਆਂ ਦੀ ਜਾਣਕਾਰੀ ਇੱਥੇ ਹੈ। (Opening Pharmacy)";
            targetPath = '/pharmacy';
        } else if (cmd.includes('ਸ਼ਿਕਾਇਤ') || cmd.includes('issue')) {
            reply = "ਕੋਈ ਸਮੱਸਿਆ ਹੈ? ਆਓ ਇਸਨੂੰ ਦਰਜ ਕਰੀਏ। (Reporting Issue)";
            targetPath = '/report-issue';
        } else if (cmd.includes('ਘਰ') || cmd.includes('home') || cmd.includes('main')) {
            reply = "ਵਾਪਿਸ ਮੁੱਖ ਪੇਜ 'ਤੇ ਜਾ ਰਹੇ ਹਾਂ। (Back to Home)";
            targetPath = '/';
        } else {
            if (cmd === 'demo_start') return;
            reply = "ਮਾਫ ਕਰਨਾ, ਸਮਝ ਨਹੀਂ ਆਇਆ। ਤੁਸੀਂ 'ਡਾਕਟਰ' ਜਾਂ 'ਦਵਾਈ' ਬੋਲ ਸਕਦੇ ਹੋ।";
        }

        setResponse(reply);
        speak(reply);

        if (targetPath) {
            setTimeout(() => {
                navigate(targetPath);
            }, 2000);
        }
    };

    const toggleListening = () => {
        if (isListening) {
            setIsListening(false);
            return;
        }

        setIsListening(true);
        setResponse("ਸੁਣ ਰਿਹਾ ਹਾਂ... (Listening...)");
        setTranscript("");

        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

        if (SpeechRecognition) {
            const recognition = new SpeechRecognition();
            recognition.continuous = false;
            recognition.lang = 'pa-IN';
            recognition.interimResults = false;

            recognition.onstart = () => { };
            recognition.onend = () => setIsListening(false);

            recognition.onresult = (event) => {
                const text = event.results[0][0].transcript;
                setTranscript(text);
                processCommand(text);
            };

            recognition.onerror = (event) => {
                console.warn("Speech API Error:", event.error);
                recognition.stop();

                // FALLBACK SIMULATION FOR DEMO
                if (event.error === 'network' || event.error === 'aborted' || event.error === 'service-not-allowed') {
                    setResponse("Network Issue. Simulating Demo Mode... 🤖");
                    setTimeout(() => {
                        setTranscript("Simulated: Doctor Labho");
                        setTimeout(() => {
                            processCommand("doctor");
                            setIsListening(false);
                        }, 1000);
                    }, 1500);
                } else {
                    setResponse("Error: " + event.error + ". Try typing ⌨️");
                    setShowKeyboard(true);
                    setIsListening(false);
                }
            };

            try {
                recognition.start();
            } catch (e) {
                console.error(e);
                setIsListening(false);
            }
        } else {
            // Force simulation for browsers without API
            setTimeout(() => {
                setTranscript("Simulated: Reporting Issue...");
                processCommand("issue");
                setIsListening(false);
            }, 1000);
        }
    };

    const handleTextSubmit = (e) => {
        e.preventDefault();
        if (inputText.trim()) {
            setTranscript(inputText);
            processCommand(inputText);
            setInputText("");
        }
    };

    return (
        <>
            <button
                onClick={() => setIsOpen(true)}
                className="fixed bottom-6 right-6 bg-brand-orange text-white p-4 rounded-full shadow-lg hover:bg-orange-600 z-50 transition-transform active:scale-90 animate-bounce-subtle"
                title="Voice Assistant"
            >
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white"></div>
                <Mic size={24} />
            </button>

            {isOpen && (
                <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in">
                    <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl overflow-hidden relative border-4 border-brand-orange">

                        <div className="bg-brand-orange p-4 text-white flex justify-between items-center">
                            <div className="flex items-center gap-2">
                                <MessageSquare size={20} />
                                <span className="font-bold text-lg">Nabha Sahayak</span>
                            </div>
                            <div className="flex gap-2">
                                <button onClick={() => setShowKeyboard(!showKeyboard)} className="hover:bg-orange-700 p-1 rounded-full">
                                    <Keyboard size={20} />
                                </button>
                                <button onClick={() => setIsOpen(false)} className="hover:bg-orange-700 p-1 rounded-full">
                                    <X size={24} />
                                </button>
                            </div>
                        </div>

                        <div className="p-6 text-center space-y-6">
                            <div className="h-40 flex flex-col items-center justify-center p-4 bg-orange-50 rounded-2xl border border-orange-100 relative">
                                {isListening ? (
                                    <div className="space-y-3">
                                        <div className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center animate-ping mx-auto opacity-20 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
                                        <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center animate-pulse mx-auto relative z-10">
                                            <Mic size={32} className="text-red-600" />
                                        </div>
                                        <p className="text-brand-navy font-bold animate-pulse text-sm">Listening... (Network Dependent)</p>
                                    </div>
                                ) : (
                                    <div className="space-y-2 w-full">
                                        <div className="text-right">
                                            {transcript && <span className="bg-gray-200 text-gray-700 px-3 py-1 rounded-lg text-sm inline-block">You: {transcript}</span>}
                                        </div>
                                        <div className="text-left mt-2">
                                            <div className="bg-orange-100 text-brand-navy p-3 rounded-lg text-sm font-medium border border-orange-200 shadow-sm flex items-start gap-2">
                                                <Volume2 size={16} className="mt-1 flex-shrink-0 opacity-50" />
                                                <span>{response}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {showKeyboard ? (
                                <form onSubmit={handleTextSubmit} className="flex gap-2">
                                    <input
                                        type="text"
                                        className="flex-1 border p-2 rounded-lg"
                                        placeholder="Type command..."
                                        value={inputText}
                                        onChange={(e) => setInputText(e.target.value)}
                                    />
                                    <button type="submit" className="bg-brand-navy text-white p-2 rounded-lg">Go</button>
                                </form>
                            ) : (
                                <button
                                    onClick={toggleListening}
                                    className={`w-full py-4 rounded-xl font-bold text-xl flex items-center justify-center gap-3 shadow-lg transition-all active:scale-95 ${isListening
                                            ? 'bg-red-500 text-white hover:bg-red-600'
                                            : 'bg-brand-navy text-white hover:bg-blue-900'
                                        }`}
                                >
                                    {isListening ? <><MicOff size={24} /> Stop</> : <><Mic size={24} /> Tap to Speak</>}
                                </button>
                            )}

                            <div className="text-xs text-gray-400">
                                <p>If voice fails, click the Keyboard icon ⌨️ to type.</p>
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default VoiceAssistant;
