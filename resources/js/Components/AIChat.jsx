import { useState, useEffect, useRef } from "react";
import { Bot, X, Send } from "lucide-react";

export default function AIChat() {

    const [open, setOpen] = useState(false);
    const [messages, setMessages] = useState([
        {
            role: "assistant",
            text: "👋 Hello! Tell me what kind of song you're looking for."
        }
    ]);
    
    const [input, setInput] = useState("");
    
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({
            behavior: "smooth",
        });
    }, [messages]);

    const sendMessage = async () => {

        if (!input.trim()) return;
    
        const message = input;
    
        setMessages(prev => [
            ...prev,
            {
                role: "user",
                text: message,
            }
        ]);
    
        setInput("");
    
        setLoading(true);
    
        try {
    
            const history = [
                ...messages,
                {
                    role: "user",
                    text: message,
                },
            ];
            
            const response = await axios.post("/api/ai-search", {
                message,
                history,
            });
    
            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    songs: response.data.songs,
                    filters: response.data.filters,
                }
            ]);
    
        } catch (e) {
    
            setMessages(prev => [
                ...prev,
                {
                    role: "assistant",
                    text: "Sorry, I couldn't search right now.",
                }
            ]);
    
        }
    
        setLoading(false);
    
    };

    return (
        <>
            {/* Floating Button */}

            <button
                onClick={() => setOpen(true)}
                className="fixed bottom-6 right-6 z-50 h-16 w-16 rounded-full bg-indigo-600 text-white shadow-xl hover:bg-indigo-700 transition"
            >
                <Bot className="w-7 h-7 mx-auto" />
            </button>

            {open && (

                <div className="fixed bottom-24 right-6 w-[400px] max-w-[95vw] h-[650px] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col z-50">

                    {/* Header */}

                    <div className="flex items-center justify-between p-4 border-b">

                        <div>

                            <h2 className="font-bold">
                                AI Song Assistant
                            </h2>

                            <p className="text-sm text-slate-500">
                                Describe the song you're looking for
                            </p>

                        </div>

                        <button
                            onClick={() => setOpen(false)}
                        >
                            <X className="w-5 h-5" />
                        </button>

                    </div>

                    {/* Messages */}

                    <div className="flex-1 overflow-y-auto p-4 space-y-4">

                        {messages.map((message, index) => (

                            <div key={index}>

                                {message.role === "user" && (

                                    <div className="flex justify-end">

                                        <div className="bg-indigo-600 text-white rounded-2xl px-4 py-3 max-w-[80%]">
                                            {message.text}
                                        </div>

                                    </div>

                                )}

                                {message.role === "assistant" && (

                                    <div className="flex justify-start">

                                        <div className="bg-slate-100 rounded-2xl px-4 py-3 max-w-[90%]">

                                            {message.text && (
                                                <p>{message.text}</p>
                                            )}

                                            {message.songs && message.songs.length > 0 && (

                                                <div className="space-y-3 mt-2">

                                                    <p className="font-semibold">
                                                        I found {message.songs.length} matching songs:
                                                    </p>

                                                    {message.songs.map(song => (

                                                        <a
                                                            key={song.id}
                                                            href={`/songs/${song.slug}`}
                                                            className="block border rounded-xl p-3 hover:border-indigo-500 hover:bg-indigo-50 transition"
                                                        >

                                                            <div className="font-bold">
                                                                {song.title}
                                                            </div>

                                                            <div className="text-sm text-slate-500">
                                                                {song.artist}
                                                            </div>

                                                        </a>

                                                    ))}

                                                </div>

                                            )}

                                            {message.songs && message.songs.length === 0 && (

                                                <div className="mt-2 text-sm text-slate-500">
                                                    I couldn't find any matching songs.
                                                </div>

                                            )}

                                        </div>

                                    </div>

                                )}

                            </div>

                        ))}

                        {loading && (

                            <div className="bg-slate-100 rounded-xl p-3 inline-block">

                                🤖 Searching your songs...

                            </div>

                        )}

                        <div ref={messagesEndRef} />

                    </div>

                    {/* Input */}

                    <div className="border-t p-3 flex gap-2">

                    <input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyDown={(e) => {
                            if (e.key === "Enter") {
                                sendMessage();
                            }
                        }}
                        className="flex-1 rounded-xl border px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Describe the song you're looking for..."
                    />

                    <button
                        onClick={sendMessage}
                        disabled={loading}
                        className="bg-indigo-600 text-white rounded-xl px-4 disabled:opacity-50"
                    >
                        <Send className="w-5 h-5" />
                    </button>

                    </div>

                </div>

            )}

        </>
    );

}