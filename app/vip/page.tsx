import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function VipPage() {
  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />

      <main className="pt-32 pb-24 min-h-screen relative overflow-hidden">
        {/* Effets d'arrière-plan */}
        <div className="absolute top-0 right-1/4 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* En-tête de la page */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-4 backdrop-blur-sm">
              <span className="text-xs font-semibold tracking-wide text-blue-400 uppercase">Expérience Premium</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white mb-6">
              Passez à la vitesse <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">supérieure.</span>
            </h1>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Accédez à nos analyses les plus profondes, aux statistiques avancées de l'IA et à un taux de réussite optimisé pour vos paris.
            </p>
          </div>

          {/* Grille Tarifaire */}
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            
            {/* Offre Gratuite */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">Découverte</h3>
              <p className="text-gray-400 text-sm mb-6">Pour tester notre système</p>
              <div className="mb-6">
                <span className="text-4xl font-black text-white">0</span>
                <span className="text-gray-400 font-medium"> FCFA/mois</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-green-400">✓</span> 1 à 2 pronostics par jour
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-green-400">✓</span> Statistiques de base
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-green-400">✓</span> Accès à l'historique public
                </li>
              </ul>
              <Link href="/pronostics-gratuits" className="w-full py-3 rounded-xl text-center text-sm font-bold bg-white/10 hover:bg-white/20 transition-all">
                Voir les gratuits
              </Link>
            </div>

            {/* Offre VIP (Mise en avant) */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-blue-900/40 to-purple-900/40 border border-purple-500/50 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_40px_rgba(168,85,247,0.2)]">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-blue-500 to-purple-500 text-white text-xs font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                Recommandé
              </div>
              <h3 className="text-xl font-bold text-white mb-2">VIP</h3>
              <p className="text-gray-300 text-sm mb-6">Pour les parieurs réguliers</p>
              <div className="mb-6">
                <span className="text-4xl font-black text-white">3 000</span>
                <span className="text-gray-300 font-medium"> FCFA/mois</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-white">
  <span className="text-blue-400">✓</span> 10 à 15 pronostics VIP / semaine
</li>
                <li className="flex items-center gap-3 text-sm text-white">
                  <span className="text-blue-400">✓</span> Analyses approfondies de l'IA
                </li>
                <li className="flex items-center gap-3 text-sm text-white">
                  <span className="text-blue-400">✓</span> Indice de confiance détaillé
                </li>
                <li className="flex items-center gap-3 text-sm text-white">
                  <span className="text-blue-400">✓</span> Notifications en temps réel
                </li>
              </ul>
              <Link href="/paiement?plan=vip" className="block w-full py-3 rounded-xl text-center text-sm font-bold bg-white text-black hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)]">
  S'abonner au VIP
</Link>
            </div>

            {/* Offre VIP Premium */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 flex flex-col">
              <h3 className="text-xl font-bold text-white mb-2">VIP Premium</h3>
              <p className="text-gray-400 text-sm mb-6">L'arsenal complet</p>
              <div className="mb-6">
                <span className="text-4xl font-black text-white">5 000</span>
                <span className="text-gray-400 font-medium"> FCFA/mois</span>
              </div>
              <ul className="space-y-4 mb-8 flex-1">
                <li className="flex items-center gap-3 text-sm text-gray-300">
  <span className="text-purple-400">✓</span> Plus de 25 pronostics VIP / semaine
</li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-purple-400">✓</span> Accès aux analyses des "Top Matchs"
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-purple-400">✓</span> Statistiques avancées (xG, possessions)
                </li>
                <li className="flex items-center gap-3 text-sm text-gray-300">
                  <span className="text-purple-400">✓</span> Support prioritaire
                </li>
              </ul>
              <Link href="/paiement?plan=premium" className="block w-full py-3 rounded-xl text-center text-sm font-bold bg-purple-600/20 text-purple-400 border border-purple-500/30 hover:bg-purple-600/40 transition-all">
  Devenir Premium
</Link>
            </div>

          </div>
          
          {/* Note de bas de page */}
          <p className="text-center text-xs text-gray-500 mt-12 max-w-2xl mx-auto">
            Les paiements seront bientôt disponibles via Mobile Money (MTN / Orange). Les pronostics sont des estimations statistiques et ne garantissent aucun résultat.
          </p>

        </div>
      </main>

      <Footer />
    </div>
  );
}