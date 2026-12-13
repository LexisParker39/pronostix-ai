import { Suspense } from 'react';
import { io } from 'next/cache';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { createClient } from '../utils/supabase/server';
import Link from 'next/link';

// Fonction pour formater l'heure
const formatHeure = (dateString: string) => {
  if (!dateString) return '--:--';
  const parts = dateString.split('T');
  if (parts.length > 1) {
    return parts[1].substring(0, 5);
  }
  return '--:--';
};

// Composant isolé qui va chercher les matchs
async function MatchsAccueil() {
  await io(); 

  const supabase = await createClient();
  const { data: matchs } = await supabase
    .from('matches')
    .select('*')
    .limit(3)
    .order('date_match', { ascending: true });

  if (!matchs || matchs.length === 0) {
    return <div className="col-span-3 text-center p-8 text-gray-400">Aucun match pour le moment.</div>;
  }

  // On utilise EXACTEMENT le même design que sur la page "Matchs du jour"
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {matchs.map((match) => (
        <div key={match.id} className="p-6 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 border border-white/10 hover:border-blue-500/40 transition-all backdrop-blur-md group flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
              <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-full">{match.competition}</span>
              <span className="text-sm font-bold text-gray-300">{formatHeure(match.date_match)}</span>
            </div>

            <div className="flex justify-between items-center mb-6">
              {/* Équipe Domicile */}
              <div className="flex flex-col items-center w-2/5 gap-3">
                {match.logo_domicile ? (
                  <img src={match.logo_domicile} alt={match.equipe_domicile} className="w-16 h-16 object-contain drop-shadow-md" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center font-bold text-xl border border-white/10">{match.equipe_domicile.charAt(0)}</div>
                )}
                <div className="text-sm font-bold text-center leading-tight">{match.equipe_domicile}</div>
              </div>
              
              {/* VS */}
              <div className="flex flex-col items-center justify-center w-1/5">
                <div className="text-xl font-black text-gray-500 mb-1">- -</div>
                <div className="text-[10px] uppercase tracking-widest text-blue-400 font-bold bg-blue-400/10 px-2 py-1 rounded">{match.statut}</div>
              </div>

              {/* Équipe Extérieur */}
              <div className="flex flex-col items-center w-2/5 gap-3">
                {match.logo_exterieur ? (
                  <img src={match.logo_exterieur} alt={match.equipe_exterieur} className="w-16 h-16 object-contain drop-shadow-md" />
                ) : (
                  <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center font-bold text-xl border border-white/10">{match.equipe_exterieur.charAt(0)}</div>
                )}
                <div className="text-sm font-bold text-center leading-tight">{match.equipe_exterieur}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-4 border-t border-white/10 mt-auto">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-xs text-green-400 font-medium">Analyse IA</span>
            </div>
            <Link href="/matchs-du-jour" className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border border-blue-500/30 hover:from-blue-600/40 hover:to-purple-600/40 transition-all font-semibold text-sm text-center">
              Voir l'analyse
            </Link>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />
      
      {/* --- HERO SECTION --- */}
      <main className="pt-32 pb-16 sm:pt-40 sm:pb-24 overflow-hidden relative">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/3 left-1/3 w-[400px] h-[400px] bg-purple-600/20 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm">
            <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            <span className="text-xs font-semibold tracking-wide text-blue-300 uppercase">Intelligence Artificielle & Football</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-tight">
            L'intelligence <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">
              au service du football.
            </span>
          </h1>
          
          <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl text-gray-400 mb-10">
            Découvrez une nouvelle façon d'analyser le football. Des statistiques approfondies, des analyses détaillées et des pronostics fondés sur les données.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/pronostics-gratuits" className="inline-block text-center px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] hover:shadow-[0_0_30px_rgba(168,85,247,0.6)]">
              Découvrir les pronostics
            </Link>
            <Link href="/vip" className="inline-block text-center px-8 py-4 rounded-xl text-base font-bold bg-white/5 border border-white/10 hover:bg-white/10 backdrop-blur-sm transition-all">
              Découvrir le VIP
            </Link>
          </div>
        </div>
      </main>

      {/* --- SECTION CHIFFRES CLÉS --- */}
      <section className="py-10 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { value: "24/7", label: "Analyses disponibles" },
              { value: "100%", label: "Historique transparent" },
              { value: "IA", label: "Analyse intelligente" },
              { value: "0 FCFA", label: "Accès gratuit" }
            ].map((stat, index) => (
              <div key={index} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md text-center">
                <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500 mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-400 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION MATCHS DU JOUR (Avec Logos) --- */}
      <section className="py-20 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2">Football en direct</h2>
            <h3 className="text-3xl font-bold text-white">Matchs du jour</h3>
            <p className="text-gray-400 mt-2">Retrouvez les rencontres et leurs analyses.</p>
          </div>

          <Suspense fallback={
            <div className="text-center p-12 rounded-3xl bg-white/5 border border-white/10">
              <div className="w-8 h-8 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-400">Chargement des matchs...</p>
            </div>
          }>
            <MatchsAccueil />
          </Suspense>
          
          <div className="mt-8 text-center">
            <Link href="/matchs-du-jour" className="inline-block px-6 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all font-semibold text-sm">
              Voir tous les matchs
            </Link>
          </div>
        </div>
      </section>

      {/* --- SECTION PRONOSTICS GRATUITS --- */}
      <section className="py-20 bg-black/50 border-y border-white/5 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-sm font-bold text-purple-500 uppercase tracking-widest mb-2">Accès libre</h2>
            <h3 className="text-3xl font-bold text-white">Pronostics gratuits</h3>
            <p className="text-gray-400 mt-2">Profitez de nos premières analyses et découvrez notre méthode de travail.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "Analyse du match", desc: "Des informations pour mieux comprendre les rencontres et leurs différentes statistiques." },
              { title: "Statistiques des équipes", desc: "Plongez dans les données de performance, les formes récentes et l'historique." },
              { title: "Tendances football", desc: "Découvrez les tendances actuelles basées sur nos algorithmes d'intelligence artificielle." }
            ].map((card, index) => (
              <div key={index} className="group p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/50 transition-all cursor-pointer">
                <div className="w-10 h-10 rounded-full bg-purple-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-purple-400 text-xl">✦</span>
                </div>
                <h4 className="text-xl font-bold text-white mb-3">{card.title}</h4>
                <p className="text-gray-400 text-sm leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- SECTION VIP --- */}
      <section className="py-24 relative z-10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/20 to-transparent"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-sm font-bold text-blue-400 uppercase tracking-widest mb-4">Expérience Premium</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white mb-6">Passez à l'expérience VIP.</h3>
          <p className="text-lg text-gray-300 mb-10 max-w-2xl mx-auto">
            Accédez à nos analyses approfondies, nos statistiques avancées et nos pronostics premium basés sur l'IA.
          </p>
          <Link href="/paiement" className="inline-block text-center px-10 py-5 rounded-2xl text-lg font-bold bg-white text-black hover:bg-gray-200 transition-all shadow-[0_0_30px_rgba(255,255,255,0.3)]">
            Rejoindre le VIP
          </Link>
        </div>
      </section>

      <Footer />
    </div>
  );
}