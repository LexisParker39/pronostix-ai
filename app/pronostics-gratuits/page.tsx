import { io } from 'next/cache';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { createClient } from '../../utils/supabase/server';

export default async function PronosticsGratuits() {
  await io(); 

  const supabase = await createClient();

  // On cherche les pronostics 'tous' ET 'public'
  const { data: pronostics } = await supabase
    .from('predictions')
    .select(`
      id, prediction, confiance, analyse_texte,
      matches!match_id (equipe_domicile, logo_domicile, equipe_exterieur, logo_exterieur, competition, date_match)
    `)
    .in('visibilite', ['tous', 'public'])
    .order('created_at', { ascending: false });

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />
      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden">
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="mb-12 text-center md:text-left">
            <h2 className="text-sm font-bold text-purple-500 uppercase tracking-widest mb-2">Accès libre</h2>
            <h1 className="text-4xl md:text-5xl font-black text-white">Pronostics gratuits</h1>
            <p className="text-gray-400 mt-4 text-lg max-w-2xl">
              Découvrez nos analyses générées par l'Intelligence Artificielle. 
              Une sélection quotidienne de pronostics offerts pour vous prouver l'efficacité de notre système.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {(!pronostics || pronostics.length === 0) && (
              <div className="col-span-2 text-center p-12 rounded-3xl bg-white/5 border border-white/10">
                <p className="text-gray-400">Aucun pronostic gratuit n'est disponible pour le moment. Revenez plus tard !</p>
              </div>
            )}

            {pronostics?.map((item: any) => {
              const match = Array.isArray(item.matches) ? item.matches[0] : item.matches;
              if (!match) return null;
              
              const dateFormatee = match.date_match ? match.date_match.split('T')[0].split('-').reverse().slice(0,2).join('/') : '';

              return (
                <div key={item.id} className="p-6 md:p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-purple-500/30 transition-all backdrop-blur-md group">
                  <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4">
                    <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-full">{match.competition}</span>
                    <span className="text-xs text-gray-400">{dateFormatee}</span>
                  </div>

                  <div className="flex justify-between items-center mb-6">
                    <div className="flex flex-col items-center w-2/5 gap-3">
                      {match.logo_domicile ? (
                        <img src={match.logo_domicile} alt={match.equipe_domicile} className="w-14 h-14 object-contain drop-shadow-md" />
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center font-bold text-lg border border-white/10">{match.equipe_domicile.charAt(0)}</div>
                      )}
                      <div className="text-sm font-bold text-center leading-tight">{match.equipe_domicile}</div>
                    </div>
                    
                    <div className="flex flex-col items-center justify-center w-1/5">
                      <div className="text-sm font-black text-gray-500 bg-white/5 w-10 h-10 flex items-center justify-center rounded-full">VS</div>
                    </div>

                    <div className="flex flex-col items-center w-2/5 gap-3">
                      {match.logo_exterieur ? (
                        <img src={match.logo_exterieur} alt={match.equipe_exterieur} className="w-14 h-14 object-contain drop-shadow-md" />
                      ) : (
                        <div className="w-14 h-14 rounded-full bg-gray-800 flex items-center justify-center font-bold text-lg border border-white/10">{match.equipe_exterieur.charAt(0)}</div>
                      )}
                      <div className="text-sm font-bold text-center leading-tight">{match.equipe_exterieur}</div>
                    </div>
                  </div>

                  <div className="bg-black/30 rounded-2xl p-4 mb-4 flex justify-between items-center border border-white/5 group-hover:bg-purple-900/20 transition-all">
                    <div>
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Pronostic de l'IA</p>
                      <p className="text-lg font-bold text-purple-400">{item.prediction}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Confiance</p>
                      <p className="text-xl font-black text-green-400">{item.confiance}%</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-400 italic line-clamp-2">"{item.analyse_texte}"</p>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center p-8 rounded-3xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-2">Envie de plus de pronostics ?</h3>
            <p className="text-gray-400 mb-6">Nos membres VIP reçoivent plus de 10 analyses approfondies chaque jour.</p>
            <Link href="/vip" className="inline-block text-center px-8 py-3 rounded-xl text-base font-bold bg-white text-black hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
              Passer à l'offre VIP
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}