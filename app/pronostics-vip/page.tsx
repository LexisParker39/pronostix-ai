import { io } from 'next/cache';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { createClient } from '../../utils/supabase/server';

// MODIFICATION ICI : searchParams est maintenant une Promise en Next.js 16
export default async function PronosticsVip(props: { searchParams: Promise<{ preview?: string }> }) {
  await io();
  
  // ON ATTEND QUE LES PARAMÈTRES DE L'URL SOIENT CHARGÉS
  const searchParams = await props.searchParams;
  
  const supabase = await createClient();

  const { data: { user } } = await supabase.auth.getUser();
  
  let userPlan = 'gratuit';
  if (user && user.user_metadata?.plan) {
    userPlan = user.user_metadata.plan;
  }

  // LOGIQUE MAGIQUE : Si c'est l'admin et qu'il a demandé un aperçu
  if (user?.email === 'lexisparker39@gmail.com' && searchParams?.preview) {
    userPlan = searchParams.preview; // On écrase son rôle avec celui demandé
  }

  let query = supabase
    .from('predictions')
    .select(`
      id, prediction, confiance, analyse_texte, visibilite,
      matches!match_id (equipe_domicile, logo_domicile, equipe_exterieur, logo_exterieur, competition, date_match)
    `)
    .order('created_at', { ascending: false });

  if (userPlan === 'vip_premium') {
    // Le Premium voit tout : VIP, VIP Premium ET les partagés
    query = query.in('visibilite', ['vip', 'vip_premium', 'vip_both']);
  } else if (userPlan === 'vip') {
    // Le VIP Standard voit les VIP et les partagés (limité à 10)
    query = query.in('visibilite', ['vip', 'vip_both']).limit(10); 
  } else {
    // Visiteur non abonné : aperçu très limité (1 match)
    query = query.in('visibilite', ['vip', 'vip_both']).limit(1);
  }

  const { data: pronostics } = await query;

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />
      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-purple-600/10 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="mb-12 text-center md:text-left flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 mb-4 backdrop-blur-sm">
                <span className="text-xs font-semibold tracking-wide text-purple-400 uppercase">Expérience Premium</span>
              </div>
              <h1 className="text-4xl md:text-5xl font-black text-white">Pronostics VIP</h1>
              
              {/* Indicateur visuel Admin */}
              {user?.email === 'lexisparker39@gmail.com' && searchParams?.preview && (
                <div className="mt-4 inline-block bg-red-500/20 text-red-400 text-sm px-4 py-2 rounded-lg border border-red-500/30">
                  👁️ Mode Aperçu Admin : Vous voyez la page en tant que <strong>{userPlan.toUpperCase()}</strong>. <Link href="/pronostics-vip" className="underline ml-2">Quitter l'aperçu</Link>
                </div>
              )}

              <p className="text-gray-400 mt-4 text-lg max-w-2xl">
                {userPlan === 'vip_premium' 
                  ? "Accès illimité à toutes nos analyses d'élite." 
                  : userPlan === 'vip' 
                    ? "Vos meilleures analyses du jour (Sélection Standard)." 
                    : "Découvrez un aperçu de nos analyses VIP."}
              </p>
            </div>
          </div>

          {userPlan !== 'vip' && userPlan !== 'vip_premium' && (
            <div className="mb-8 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-xl text-yellow-400 text-sm">
              ⚠️ Vous voyez actuellement un aperçu limité. <Link href="/vip" className="underline font-bold">Abonnez-vous</Link> pour débloquer plus de pronostics.
            </div>
          )}

          <div className="grid md:grid-cols-2 gap-6">
            {(!pronostics || pronostics.length === 0) && (
              <div className="col-span-2 text-center p-12 rounded-3xl bg-white/5 border border-white/10">
                <p className="text-gray-400">Aucun pronostic VIP n'est disponible pour le moment.</p>
              </div>
            )}

            {pronostics?.map((item: any) => {
              const match = Array.isArray(item.matches) ? item.matches[0] : item.matches;
              if (!match) return null;
              
              const dateFormatee = match.date_match ? match.date_match.split('T')[0].split('-').reverse().slice(0,2).join('/') : '';
              const isPremiumPrediction = item.visibilite === 'vip_premium';
              const isShared = item.visibilite === 'vip_both';

              return (
                <div key={item.id} className={`p-6 rounded-3xl bg-gradient-to-b ${isPremiumPrediction ? 'from-yellow-900/20 border-yellow-500/30' : isShared ? 'from-green-900/20 border-green-500/30' : 'from-purple-900/20 border-purple-500/30'} to-transparent border hover:border-white/50 transition-all backdrop-blur-md group relative overflow-hidden flex flex-col justify-between`}>
                  
                  <div className={`absolute top-0 right-0 text-white text-[10px] font-bold px-4 py-1 rounded-bl-xl uppercase tracking-wider ${isPremiumPrediction ? 'bg-gradient-to-r from-yellow-500 to-orange-500' : isShared ? 'bg-gradient-to-r from-green-500 to-teal-500' : 'bg-gradient-to-r from-blue-500 to-purple-500'}`}>
                    {isPremiumPrediction ? 'Premium' : isShared ? 'Standard & Premium' : 'VIP'}
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-6 border-b border-white/10 pb-4 mt-2">
                      <span className="text-xs font-bold text-blue-400 bg-blue-400/10 px-3 py-1.5 rounded-full">{match.competition}</span>
                      <span className="text-xs text-gray-400 pr-12">{dateFormatee}</span>
                    </div>

                    <div className="flex justify-between items-center mb-6">
                      <div className="flex flex-col items-center w-2/5 gap-3">
                        {match.logo_domicile ? (
                          <img src={match.logo_domicile} alt={match.equipe_domicile} className="w-16 h-16 object-contain drop-shadow-md" />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-gray-800 flex items-center justify-center font-bold text-xl border border-white/10">{match.equipe_domicile.charAt(0)}</div>
                        )}
                        <div className="text-sm font-bold text-center leading-tight">{match.equipe_domicile}</div>
                      </div>
                      
                      <div className="flex flex-col items-center justify-center w-1/5">
                        <div className="text-sm font-black text-gray-500 bg-white/5 w-10 h-10 flex items-center justify-center rounded-full">VS</div>
                      </div>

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

                  <div>
                    <div className="bg-black/40 rounded-2xl p-4 mb-4 flex justify-between items-center border border-white/5 group-hover:bg-black/60 transition-all">
                      <div>
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Pronostic de l'IA</p>
                        <p className={`text-lg font-bold text-transparent bg-clip-text ${isPremiumPrediction ? 'bg-gradient-to-r from-yellow-400 to-orange-400' : isShared ? 'bg-gradient-to-r from-green-400 to-teal-400' : 'bg-gradient-to-r from-blue-400 to-purple-400'}`}>{item.prediction}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Confiance</p>
                        <p className="text-xl font-black text-green-400">{item.confiance}%</p>
                      </div>
                    </div>
                    <p className="text-sm text-gray-300 italic line-clamp-2">"{item.analyse_texte}"</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-16 text-center p-8 rounded-3xl bg-gradient-to-r from-blue-900/30 to-purple-900/30 border border-white/10">
            <h3 className="text-2xl font-bold text-white mb-2">Passez au niveau supérieur</h3>
            <p className="text-gray-400 mb-6">Débloquez plus d'analyses avec nos offres VIP et Premium.</p>
            <Link href="/vip" className="inline-block text-center px-8 py-3 rounded-xl text-base font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(168,85,247,0.4)]">
              Voir les offres VIP
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}