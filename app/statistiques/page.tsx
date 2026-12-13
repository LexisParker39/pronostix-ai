import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

export default function StatistiquesPage() {
  // Données de démonstration pour les graphiques
  const topEquipes = [
    { nom: "Manchester City", possession: 65, buts: 2.8, forme: "V-V-N-V-V" },
    { nom: "Real Madrid", possession: 58, buts: 2.4, forme: "V-V-V-N-D" },
    { nom: "Bayern Munich", possession: 62, buts: 2.7, forme: "V-N-V-V-V" },
    { nom: "Paris SG", possession: 60, buts: 2.5, forme: "N-V-V-V-N" }
  ];

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />

      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden">
        {/* Effets d'arrière-plan */}
        <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* En-tête */}
          <div className="mb-12">
            <h2 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2">Data & Intelligence</h2>
            <h1 className="text-4xl md:text-5xl font-black text-white">Analyses statistiques</h1>
            <p className="text-gray-400 mt-4 text-lg max-w-3xl">
              Plongez au cœur des données. Nos algorithmes scrutent les performances des équipes pour en extraire les tendances les plus fiables.
            </p>
          </div>

          {/* Cartes de résumé (KPIs) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            <div className="p-6 rounded-2xl bg-gradient-to-br from-blue-900/20 to-transparent border border-white/10">
              <p className="text-gray-400 text-sm mb-1">Taux de réussite global</p>
              <p className="text-4xl font-black text-white">74.5%</p>
              <p className="text-xs text-green-400 mt-2">↑ +2.1% ce mois-ci</p>
            </div>
            <div className="p-6 rounded-2xl bg-gradient-to-br from-purple-900/20 to-transparent border border-white/10">
              <p className="text-gray-400 text-sm mb-1">Matchs analysés par l'IA</p>
              <p className="text-4xl font-black text-white">1,248</p>
              <p className="text-xs text-gray-500 mt-2">Sur les 30 derniers jours</p>
            </div>
            <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
              <p className="text-gray-400 text-sm mb-1">Mise à jour des données</p>
              <p className="text-4xl font-black text-white">En direct</p>
              <p className="flex items-center gap-2 text-xs text-blue-400 mt-2">
                <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
                Connecté à l'API
              </p>
            </div>
          </div>

          {/* Tableau des Top Équipes */}
          <div className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md">
            <h3 className="text-2xl font-bold text-white mb-6">Top Équipes (Statistiques Avancées)</h3>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-white/10 text-sm text-gray-400">
                    <th className="pb-4 font-medium">Équipe</th>
                    <th className="pb-4 font-medium">Possession Moyenne</th>
                    <th className="pb-4 font-medium">Buts / Match</th>
                    <th className="pb-4 font-medium">Forme (5 derniers)</th>
                  </tr>
                </thead>
                <tbody>
                  {topEquipes.map((equipe, index) => (
                    <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="py-4 font-bold text-white">{equipe.nom}</td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <span className="text-sm font-medium text-blue-400 w-10">{equipe.possession}%</span>
                          <div className="w-full max-w-[150px] h-2 bg-gray-800 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-500 to-purple-500" 
                              style={{ width: `${equipe.possession}%` }}
                            ></div>
                          </div>
                        </div>
                      </td>
                      <td className="py-4 text-gray-300 font-medium">{equipe.buts}</td>
                      <td className="py-4">
                        <div className="flex gap-1">
                          {equipe.forme.split('-').map((resultat, i) => (
                            <span 
                              key={i} 
                              className={`w-6 h-6 rounded flex items-center justify-center text-xs font-bold
                                ${resultat === 'V' ? 'bg-green-500/20 text-green-400' : 
                                  resultat === 'N' ? 'bg-gray-500/20 text-gray-400' : 
                                  'bg-red-500/20 text-red-400'}`}
                            >
                              {resultat}
                            </span>
                          ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Message d'attente */}
          <div className="mt-8 text-center text-gray-500 text-sm">
            <p>Module d'analyse avancée en cours de calibrage avec les données réelles de l'API Football.</p>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}