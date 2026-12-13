export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#05050A] pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col items-center">
        <h2 className="text-2xl font-black text-white mb-2">PRONOSTIX AI</h2>
        <p className="text-gray-400 text-sm mb-8">Intelligence. Analyse. Prédiction.</p>
        
        <div className="w-full border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-gray-500">
            © 2026 PRONOSTIX AI. Tous droits réservés.
          </p>
          <p className="text-xs text-gray-600 text-center md:text-right max-w-md">
            Les pronostics sont des estimations statistiques, jamais des garanties de résultats.
          </p>
        </div>
      </div>
    </footer>
  );
}