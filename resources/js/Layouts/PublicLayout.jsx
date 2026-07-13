import Navbar from "@/Components/Public/Navbar";
import Footer from "@/Components/Public/Footer";
import AIChat from "@/Components/AIChat";

export default function PublicLayout({ children }) {
    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">

            <Navbar />

            <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>

            <Footer />
            <AIChat />

        </div>
    );
}