import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Register y login de mi app",
    description: "quiero que encuentren esto",
};

export default function authLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <div className="min-h-screen w-full flex items-center justify-center p-4 bg-slate-50 overflow-hidden relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-sky-200/30 rounded-full blur-[120px] pointer-events-none" />
            <div className="bg-white border border-gray-200 rounded-3xl p-8 shadow-lg">
                <div className="text-center mb-8">
                    <div className="inline-block px-3 py-1 rounded-full bg-sky-50 border border-sky-100 mb-4">
                        <span className="text-xs font-bold text-sky-600 tracking-widest uppercase">Seguridad AI</span>
                    </div>
                    <h1 className="text-3xl font-black text-slate-900 tracking-tighter">
                        RIWI <span className="text-sky-600">.IA</span>
                    </h1>
                </div>
                {children}
                <p className="text-center mt-8 text-sm text-gray-600 font-light">
                    &copy; 2026 RIWI .IA - Potenciado por Agentes
                </p>
            </div>
        </div>
    );
}