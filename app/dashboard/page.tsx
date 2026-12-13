"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { createClient } from '../../utils/supabase/client';

const CartePronostic = ({ item, isBonus }: { item: any, isBonus: boolean }) => {
  if (!item || !item.matches) return null;
  const match = Array.isArray(item.matches) ? item.matches[0] : item.matches;
  if (!match) return null;

  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    return dateStr.split('T')[0].split('-').reverse().slice(0,2).join('/');
  };

  // Design retravaillé pour occuper toute la largeur de manière harmonieuse
  return (
    <div className={`bg-white/5 border ${isBonus ? 'border-blue-500/30 hover:border-blue-500/60' : 'border-white/10 hover:border-white/30'} rounded-2xl p-6 transition-colors flex flex-col justify-between w-full`}>
      <div>
        <div className="flex justify-between items-center mb-5 border-b border-white/10 pb-4">
          <span className={`font-semibold ${isBonus ? 'text-blue-400 bg-blue-400/10' : 'text-gray-400 bg-gray-400/10'} px-3 py-1.5 rounded-md text-xs uppercase tracking-wider`}>
            {match.competition || 'Compétition'}
          </span>
          <span className="text-sm text-gray-400 font-medium">{formatDate(match.date_match)}</span>
        </div>

        <div className="flex justify-between items-center mb-6 px-4 md:px-10">
          {/* Équipe Domicile */}
          <div className="flex flex-col items-center w-1/3 gap-3">
            {match.logo_domicile ? (
              <img src={match.logo_domicile} alt={match.equipe_domicile} className="w-16 h-16 object-contain drop-shadow-md" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center font-bold text-xl border border-white/10">{match.equipe_domicile.charAt(0)}</div>
            )}
            <div className="text-sm md:text-base font-bold text-center leading-tight">{match.equipe_domicile}</div>
          </div>
          
          {/* VS */}
          <div className="flex flex-col items-center justify-center w-1/3">
            <span className="text-sm text-gray-500 font-bold bg-black/40 px-3 py-1.5 rounded-md mb-2">VS</span>
            <span className="text-xs text-gray-500">{match.statut}</span>
          </div>

          {/* Équipe Extérieur */}
          <div className="flex flex-col items-center w-1/3 gap-3">
            {match.logo_exterieur ? (
              <img src={match.logo_exterieur} alt={match.equipe_exterieur} className="w-16 h-16 object-contain drop-shadow-md" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center font-bold text-xl border border-white/10">{match.equipe_exterieur.charAt(0)}</div>
            )}
            <div className="text-sm md:text-base font-bold text-center leading-tight">{match.equipe_exterieur}</div>
          </div>
        </div>
      </div>

      {/* Section Pronostic */}
      <div className={`rounded-xl p-4 flex justify-between items-center mt-auto ${isBonus ? 'bg-black/40' : 'bg-black/20'}`}>
        <div>
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Pronostic de l'IA</p>
          <p className={`text-base md:text-lg font-bold ${isBonus ? 'text-blue-300' : 'text-gray-200'}`}>{item.prediction}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-1">Confiance</p>
          <p className="text-lg md:text-xl font-black text-green-400">{item.confiance}%</p>
        </div>
      </div>
    </div>
  );
};

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null);
  const [pronosticsBonus, setPronosticsBonus] = useState<any[]>([]);
  const [pronosticsPublics, setPronosticsPublics] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const fetchData = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      
      if (!user) {
        router.push('/espace-membre');
        return;
      }
      
      setUser(user);

      const { data } = await supabase
        .from('predictions')
        .select(`id, prediction, confiance, visibilite, matches!match_id (equipe_domicile, logo_domicile, equipe_exterieur, logo_exterieur, competition, date_match, statut)`)
        .in('visibilite', ['tous', 'public', 'membre']);

      if (data) {
        // ON LIMITE À 1 SEUL MATCH PAR SECTION (slice(0, 1))
        const bonus = data.filter(p => p.visibilite === 'membre' || p.visibilite === 'tous').slice(0, 1);
        const publics = data.filter(p => p.visibilite === 'public').slice(0, 1);
        
        setPronosticsBonus(bonus);
        setPronosticsPublics(publics);
      }

      setLoading(false);
    };

    fetchData();
  }, [router, supabase.auth]);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push('/');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-[#05050A] flex items-center justify-center text-white">
        <div className="w-10 h-10 border-4 border-blue-500/30 border-t-blue-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  const userNom = user?.user_metadata?.full_name || user?.email?.split('@')[0] || 'Membre';

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />

      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          {/* En-tête Utilisateur */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 pb-6 border-b border-white/10 gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-xl font-bold shadow-[0_0_20px_rgba(168,85,247,0.4)]">
                {userNom.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white capitalize">Bonjour, {userNom}</h1>
                <p className="text-sm text-gray-400">{user?.email}</p>
              </div>
            </div>
            <button onClick={handleLogout} className="px-5 py-2 rounded-lg bg-white/5 border border-white/10 text-sm text-gray-300 hover:text-white hover:bg-white/10 transition-all font-medium">
              Déconnexion
            </button>
          </div>

          {/* GRILLE PRINCIPALE : 2/3 à gauche, 1/3 à droite */}
          <div className="grid lg:grid-cols-3 gap-6">
            
            {/* COLONNE DE GAUCHE : Les Pronostics */}
            <div className="lg:col-span-2 space-y-6">
              
              {/* SECTION BONUS */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-xl font-bold text-white">🎁 Vos analyses bonus</h2>
                  <span className="bg-blue-500/20 text-blue-400 text-xs px-2.5 py-1 rounded-md border border-blue-500/30 font-medium">Exclusif Membre</span>
                </div>
                {pronosticsBonus.length === 0 ? (
                  <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-gray-400 text-sm">Aucun pronostic bonus disponible.</p>
                  </div>
                ) : (
                  // La grille est retirée, la carte prend 100% de la largeur
                  <div className="w-full">
                    {pronosticsBonus.map((item) => <CartePronostic key={item.id} item={item} isBonus={true} />)}
                  </div>
                )}
              </div>

              {/* SECTION GRATUITS */}
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-xl font-bold text-white">Pronostics gratuits du jour</h2>
                </div>
                {pronosticsPublics.length === 0 ? (
                  <div className="text-center p-6 rounded-2xl bg-white/5 border border-white/10">
                    <p className="text-gray-400 text-sm">Aucun pronostic gratuit disponible.</p>
                  </div>
                ) : (
                  <div className="w-full">
                    {pronosticsPublics.map((item) => <CartePronostic key={item.id} item={item} isBonus={false} />)}
                  </div>
                )}
              </div>

            </div>

            {/* COLONNE DE DROITE : Statut & Menus */}
            <div className="space-y-4">
              
              {/* Carte de statut */}
              <div className="bg-gradient-to-b from-blue-900/20 to-purple-900/20 border border-white/10 rounded-2xl p-5">
                <h3 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-3">Statut du compte</h3>
                <div className="flex items-center gap-3 mb-3">
                  <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse"></span>
                  <p className="text-lg font-bold text-white">Membre Gratuit</p>
                </div>
                <p className="text-xs text-gray-400 mb-5 leading-relaxed">Passez au VIP pour débloquer toutes les analyses payantes.</p>
                <button onClick={() => router.push('/vip')} className="w-full py-3 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-sm font-bold transition-all shadow-[0_0_15px_rgba(59,130,246,0.3)] hover:shadow-[0_0_25px_rgba(168,85,247,0.6)] transform hover:scale-[1.02]">
                  Passer VIP
                </button>
              </div>

              {/* Carte Accès Rapide */}
              <div className="bg-white/5 border border-white/10 rounded-2xl p-5">
                <h3 className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-4">Accès rapide</h3>
                <div className="space-y-2">
                  <button onClick={() => router.push('/pronostics-gratuits')} className="w-full relative group overflow-hidden rounded-xl p-[1px]">
                    <span className="absolute inset-0 bg-gradient-to-r from-blue-500 to-cyan-400 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <div className="relative flex items-center justify-between px-4 py-3 bg-[#0a0a10] rounded-[11px] transition-all group-hover:bg-transparent">
                      <span className="text-sm font-bold text-white">Pronostics gratuits</span>
                      <span className="text-blue-400 group-hover:text-white transition-colors">→</span>
                    </div>
                  </button>

                  <button onClick={() => router.push('/matchs-du-jour')} className="w-full relative group overflow-hidden rounded-xl p-[1px]">
                    <span className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <div className="relative flex items-center justify-between px-4 py-3 bg-[#0a0a10] rounded-[11px] transition-all group-hover:bg-transparent">
                      <span className="text-sm font-bold text-white">Matchs du jour</span>
                      <span className="text-purple-400 group-hover:text-white transition-colors">→</span>
                    </div>
                  </button>

                  <button onClick={() => router.push('/resultats-historique')} className="w-full relative group overflow-hidden rounded-xl p-[1px]">
                    <span className="absolute inset-0 bg-gradient-to-r from-orange-500 to-yellow-400 opacity-70 group-hover:opacity-100 transition-opacity duration-300"></span>
                    <div className="relative flex items-center justify-between px-4 py-3 bg-[#0a0a10] rounded-[11px] transition-all group-hover:bg-transparent">
                      <span className="text-sm font-bold text-white">Historique</span>
                      <span className="text-orange-400 group-hover:text-white transition-colors">→</span>
                    </div>
                  </button>
                </div>
              </div>

            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}