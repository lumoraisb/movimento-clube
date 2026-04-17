function Header() {
    return (
        <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm py-5">
            <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">

                <a href="#" className="font-bold text-2xl">
                    <span className="text-emerald-800">Movimento </span>
                    <span className="text-emerald-500">Clube</span>
                </a>

                <nav className="flex items-center gap-8">
                    <a href="#atividades" className="text-sm font-medium text-gray-600 hover:text-emerald-700 transition-colors">
                        Atividades
                    </a>
                    <a href="#sobre" className="text-sm font-medium text-gray-600 hover:text-emerald-700 transition-colors">
                        Sobre
                    </a>
                    <a href="#contato" className="text-sm font-medium text-gray-600 hover:text-emerald-700 transition-colors">
                        Contato
                    </a>

                    <a href="#contato"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-5 py-2.5 rounded-lg transition-colors"
                    >
                        Agende sua visita
                    </a>
                </nav>

            </div>
        </header>
    )
}

export default Header