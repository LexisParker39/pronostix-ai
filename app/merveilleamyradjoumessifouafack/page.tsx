"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link'; // <-- N'oublie pas cet import pour le mode aperçu
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { createClient } from '../../utils/supabase/client';

export default function AdminPage() {
  const [equipeDomicile, setEquipeDomicile] = useState('');
  const [equipeExterieur, setEquipeExterieur] = useState('');
  const [competition, setCompetition] = useState('');
  const [dateMatch, setDateMatch] = useState('');
  const [logoDomicileFile, setLogoDomicileFile] = useState<File | null>(null);
  const [logoExterieurFile, setLogoExterieurFile] = useState<File | null>(null);
  const [prediction, setPrediction] = useState('');
  const [confiance, setConfiance] = useState('75');
  const [analyseTexte, setAnalyseTexte] = useState('');
  const [typePronostic, setTypePronostic] = useState('tous'); 
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [isAdmin, setIsAdmin] = useState(false);
  const [checkingAuth, setCheckingAuth] = useState(true);
  
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    const checkAdmin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session || session.user.email !== 'lexisparker39@gmail.com') {
        router.push('/espace-membre');
      } else {
        setIsAdmin(true);
      }
      setCheckingAuth(false);
    };
    checkAdmin();
  }, [router, supabase.auth]);

  const uploadImage = async (file: File, folder: string) => {
    const fileExt = file.name.split('.').pop();
    const fileName = `${Math.random()}.${fileExt}`;
    const filePath = `${folder}/${fileName}`;
    const { error: uploadError } = await supabase.storage.from('logos').upload(filePath, file);
    if (uploadError) throw uploadError;
    const { data } = supabase.storage.from('logos').getPublicUrl(filePath);
    return data.publicUrl;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      let finalLogoDomicile = null;
      let finalLogoExterieur = null;
      if (logoDomicileFile) finalLogoDomicile = await uploadImage(logoDomicileFile, 'domicile');
      if (logoExterieurFile) finalLogoExterieur = await uploadImage(logoExterieurFile, 'exterieur');

      const { data: matchData, error: matchError } = await supabase
        .from('matches')
        .insert([{
          equipe_domicile: equipeDomicile,
          equipe_exterieur: equipeExterieur,
          competition: competition,
          date_match: new Date(dateMatch).toISOString(),
          statut: "À venir",
          logo_domicile: finalLogoDomicile,
          logo_exterieur: finalLogoExterieur
        }])
        .select()
        .single();

      if (matchError) throw matchError;

      const { error: predError } = await supabase
        .from('predictions')
        .insert([{
          match_id: matchData.id,
          prediction: prediction,
          confiance: parseInt(confiance),
          analyse_texte: analyseTexte,
          visibilite: typePronostic,
        }]);

      if (predError) throw predError;
      setMessage({ type: 'success', text: 'Match ajouté avec succès !' });
      
      setEquipeDomicile(''); setEquipeExterieur(''); setCompetition(''); setDateMatch('');
      setPrediction(''); setAnalyseTexte(''); setTypePronostic('tous');
      setLogoDomicileFile(null); setLogoExterieurFile(null);
      
    } catch (error: any) {
      console.error(error);
      setMessage({ type: 'error', text: error.message || 'Erreur lors de l\'ajout.' });
    } finally {
      setLoading(false);
    }
  };

  if (checkingAuth) return <div className="min-h-screen bg-[#05050A] flex items-center justify-center text-white">Chargement...</div>;
  if (!isAdmin) return null;

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />
      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden flex items-center justify-center">
        <div className="relative z-10 w-full max-w-3xl mx-auto px-4">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
            
            <div className="mb-6 border-b border-white/10 pb-4">
              <h1 className="text-3xl font-black text-white flex items-center gap-3">
                <span className="text-red-500">🔒</span> Espace Administrateur
              </h1>
            </div>

            {/* BLOC DE PREVIEW POUR L'ADMIN */}
            <div className="mb-8 p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-white font-bold text-sm">👁️ Mode Aperçu (Admin uniquement)</h3>
                <p className="text-xs text-gray-400 mt-1">Vérifiez ce que voient vos abonnés sur la page VIP.</p>
              </div>
              <div className="flex gap-2">
                <Link href="/pronostics-vip?preview=vip" className="px-4 py-2 bg-blue-600/20 border border-blue-500/50 hover:bg-blue-600/40 text-blue-300 text-xs font-bold rounded-lg transition-all text-center">
                  Aperçu VIP (3000)
                </Link>
                <Link href="/pronostics-vip?preview=vip_premium" className="px-4 py-2 bg-purple-600/20 border border-purple-500/50 hover:bg-purple-600/40 text-purple-300 text-xs font-bold rounded-lg transition-all text-center">
                  Aperçu Premium (5000)
                </Link>
              </div>
            </div>
            {/* FIN DU BLOC DE PREVIEW */}

            {message.text && (
              <div className={`p-3 rounded-xl mb-6 text-sm font-medium ${message.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {message.text}
              </div>
            )}

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div>
                <h3 className="text-blue-400 font-bold mb-3 uppercase tracking-wider text-sm">1. Informations du Match</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2 bg-black/20 p-3 rounded-xl border border-white/5">
                    <input type="text" required placeholder="Équipe à domicile" value={equipeDomicile} onChange={(e) => setEquipeDomicile(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-blue-500 transition-all" />
                    <input type="file" accept="image/*" onChange={(e) => setLogoDomicileFile(e.target.files?.[0] || null)} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500/10 file:text-blue-400 hover:file:bg-blue-500/20" />
                  </div>
                  <div className="space-y-2 bg-black/20 p-3 rounded-xl border border-white/5">
                    <input type="text" required placeholder="Équipe à l'extérieur" value={equipeExterieur} onChange={(e) => setEquipeExterieur(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-blue-500 transition-all" />
                    <input type="file" accept="image/*" onChange={(e) => setLogoExterieurFile(e.target.files?.[0] || null)} className="w-full text-sm text-gray-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-500/10 file:text-blue-400 hover:file:bg-blue-500/20" />
                  </div>
                  <input type="text" required placeholder="Compétition (ex: Ligue 1)" value={competition} onChange={(e) => setCompetition(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-blue-500 transition-all" />
                  <input type="datetime-local" required value={dateMatch} onChange={(e) => setDateMatch(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-blue-500 transition-all" />
                </div>
              </div>

              <div className="pt-4 border-t border-white/10">
                <h3 className="text-purple-400 font-bold mb-3 uppercase tracking-wider text-sm">2. Pronostic de l'IA</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" required placeholder="Prédiction (ex: Victoire PSG)" value={prediction} onChange={(e) => setPrediction(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-purple-500 transition-all" />
                  <div className="flex-1">
                    <label className="block text-xs text-gray-400 mb-1">Confiance (%)</label>
                    <input type="number" min="0" max="100" required value={confiance} onChange={(e) => setConfiance(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-purple-500 transition-all" />
                  </div>
                </div>
                <div className="mt-4">
                  <textarea required placeholder="Analyse textuelle..." value={analyseTexte} onChange={(e) => setAnalyseTexte(e.target.value)} rows={3} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-purple-500 transition-all resize-none"></textarea>
                </div>
                
                <div className="mt-4 bg-black/30 p-4 rounded-xl border border-white/5">
                  <label className="block text-sm font-medium text-gray-300 mb-2">Type de pronostic</label>
                  <select value={typePronostic} onChange={(e) => setTypePronostic(e.target.value)} className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:border-purple-500 transition-all cursor-pointer">
                    <option value="tous">🌟 Tout le monde (Visiteurs, Membres et VIP)</option>
                    <option value="public">🌍 Public uniquement (Visiteurs)</option>
                    <option value="membre">🎁 Bonus (Membres inscrits uniquement)</option>
                    <option value="vip">👑 VIP Standard (3 000 FCFA)</option>
                    <option value="vip_premium">💎 VIP Premium (5 000 FCFA)</option>
                    <option value="vip_both">🤝 VIP Standard + Premium (Partagé)</option>
                  </select>
                </div>
              </div>

              <button type="submit" disabled={loading} className={`w-full py-4 rounded-xl text-base font-bold transition-all mt-2 ${loading ? 'bg-gray-600 cursor-not-allowed text-gray-300' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-[0_0_20px_rgba(59,130,246,0.4)]'}`}>
                {loading ? 'Enregistrement en cours...' : "Ajouter le Match"}
              </button>
            </form>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}