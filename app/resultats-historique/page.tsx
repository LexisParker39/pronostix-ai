import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function ResultatsPage() {
  // Données de démonstration (historique)
  const historique = [
    { id: 1, date: "12 Déc 2026", match: "Real Madrid - Barcelone", pronostic: "Plus de 2.5 buts", score: "2 - 1", statut: "GAGNÉ" },
    { id: 2, date: "12 Déc 2026", match: "Arsenal - Chelsea", pronostic: "Victoire Arsenal", score: "1 - 1", statut: "PERDU" },
    { id: 3, date: "11 Déc 2026", match: "Bayern - Dortmund", pronostic: "Victoire Bayern", score: "3 - 0", statut: "GAGNÉ" },
    { id: 4, date: "11 Déc 2026", match: "PSG - Lyon", pronostic: "Les deux équipes marquent", score: "4 - 1", statut: "GAGNÉ" },
    { id: 5, date: "10 Déc 2026", match: "Man City - Liverpool", pronostic: "Match Nul", score: "0 - 2", statut: "PERDU" },
    { id: 6, date: "10 Déc 2026", match: "Inter Milan - Juventus", pronostic: "Moins de 3.5 buts", score: "1 - 0", statut: "GAGNÉ" },
  ];

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />

      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden">
        {/* Effets d'arrière-plan */}
        <div className="absolute top-0 right-1/3 w-[500px] h-[500px] bg-green-600/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* En-tête */}
          <div className="mb-12">
            <h2 className="text-sm font-bold text-green-500 uppercase tracking-widest mb-2">Transparence Totale</h2>
            <h1 className="text-4xl md:text-5xl font-black text-white">Résultats & Historique</h1>
            <p className="text-gray-400 mt-4 text-lg max-w-3xl">
              Chez PRONOSTIX AI, nous n'avons rien à cacher. Retrouvez l'intégralité de nos pronostics passés et vérifiez notre taux de réussite par vous-même.
            </p>
          </div>

          {/* Bandeau de statistiques rapides */}
          <div className="flex flex-wrap gap-4 mb-8">
            <div className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <span className="text-gray-300">Derniers 30 jours : <strong className="text-white text-lg">74% de réussite</strong></span>
            </div>
            <div className="px-6 py-4 rounded-2xl bg-white/5 border border-white/10 flex items-center gap-4">
              <div className="w-3 h-3 rounded-full bg-blue-500"></div>
              <span className="text-gray-300">Total de pronostics : <strong className="text-white text-lg">142</strong></span>
            </div>
          </div>

          {/* Tableau de l'historique */}
          <div className="rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead className="bg-black/40">
                  <tr className="text-sm text-gray-400">
                    <th className="p-4 font-medium">Date</th>
                    <th className="p-4 font-medium">Rencontre</th>
                    <th className="p-4 font-medium">Pronostic de l'IA</th>
                    <th className="p-4 font-medium text-center">Score Final</th>
                    <th className="p-4 font-medium text-right">Résultat</th>
                  </tr>
                </thead>
                <tbody>
                  {historique.map((item) => (
                    <tr key={item.id} className="border-t border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-4 text-sm text-gray-400 whitespace-nowrap">{item.date}</td>
                      <td className="p-4 font-bold text-white whitespace-nowrap">{item.match}</td>
                      <td className="p-4 text-sm text-blue-300">{item.pronostic}</td>
                      <td className="p-4 text-center font-bold text-gray-200">{item.score}</td>
                      <td className="p-4 text-right">
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold
                          ${item.statut === 'GAGNÉ' 
                            ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                            : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}
                        >
                          {item.statut}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Bouton de pagination (fictif pour le design) */}
          <div className="mt-8 flex justify-center">
            <button className="px-6 py-2 rounded-lg bg-white/5 border border-white/10 text-sm font-medium hover:bg-white/10 transition-all text-gray-400">
              Charger plus de résultats
            </button>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}