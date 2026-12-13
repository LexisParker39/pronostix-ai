import { io } from 'next/cache';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { createClient } from '../../utils/supabase/server';

const formatHeure = (dateString: string) => {
  if (!dateString) return '--:--';
  const parts = dateString.split('T');
  if (parts.length > 1) {
    return parts[1].substring(0, 5);
  }
  return '--:--';
};

export default async function MatchsDuJour() {
  await io();
  const supabase = await createClient();

  const { data: matchs, error } = await supabase
    .from('matches')
    .select('*')
    .order('date_match', { ascending: true });

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />
      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <h2 className="text-sm font-bold text-blue-500 uppercase tracking-widest mb-2">Football en direct</h2>
              <h1 className="text-4xl md:text-5xl font-black text-white">Matchs du jour</h1>
              <p className="text-gray-400 mt-4 text-lg">Retrouvez toutes les rencontres de la journée et nos analyses générées par l'IA.</p>
            </div>
            <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-sm font-medium text-gray-300 backdrop-blur-sm">
              Aujourd'hui
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {(!matchs || matchs.length === 0) && (
              <div className="col-span-3 text-center p-12 rounded-3xl bg-white/5 border border-white/10">
                <p className="text-gray-400">Aucun match n'est programmé pour le moment. Revenez plus tard !</p>
                {error && <p className="text-red-400 text-sm mt-2">Erreur: {error.message}</p>}
              </div>
            )}

            {matchs?.map((match) => (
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
                  <button className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 text-blue-400 border border-blue-500/30 hover:from-blue-600/40 hover:to-purple-600/40 transition-all font-semibold text-sm">
                    Voir l'analyse
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}