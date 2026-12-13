"use client";

import { useState, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// Liste des pays
const paysDisponibles = [
  { code: "+237", nom: "Cameroun", drapeau: "🇨🇲" },
  { code: "+225", nom: "Côte d'Ivoire", drapeau: "🇨🇮" },
  { code: "+221", nom: "Sénégal", drapeau: "🇸🇳" },
  { code: "+223", nom: "Mali", drapeau: "🇲🇱" },
  { code: "+226", nom: "Burkina Faso", drapeau: "🇧🇫" },
  { code: "+224", nom: "Guinée", drapeau: "🇬🇳" },
  { code: "+243", nom: "RD Congo", drapeau: "🇨🇩" },
  { code: "+242", nom: "Congo", drapeau: "🇨🇬" },
  { code: "+241", nom: "Gabon", drapeau: "🇬🇦" },
  { code: "+228", nom: "Togo", drapeau: "🇹🇬" },
  { code: "+229", nom: "Bénin", drapeau: "🇧🇯" },
  { code: "+233", nom: "Ghana", drapeau: "🇬🇭" },
  { code: "+234", nom: "Nigeria", drapeau: "🇳🇬" },
  { code: "+212", nom: "Maroc", drapeau: "🇲🇦" },
  { code: "+216", nom: "Tunisie", drapeau: "🇹🇳" },
];

// Composant enfant qui lit l'URL
function PaiementContent() {
  const searchParams = useSearchParams();
  const plan = searchParams.get('plan') || 'vip'; // Par défaut, VIP
  
  // Variables dynamiques selon le plan
  const isPremium = plan === 'premium';
  const prix = isPremium ? '5 000' : '3 000';
  const nomFormule = isPremium ? 'VIP Premium (Mensuel)' : 'VIP (Mensuel)';

  const [moyenPaiement, setMoyenPaiement] = useState('CARTE');
  const [indicatif, setIndicatif] = useState('+237');

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white">
      <Navbar />

      <main className="pt-32 pb-16 min-h-screen relative overflow-hidden flex items-center justify-center">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-black text-white mb-4">Finalisez votre abonnement</h1>
            <p className="text-gray-400">Vous êtes à un pas de débloquer la puissance de l'Intelligence Artificielle.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Résumé de la commande */}
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md h-fit">
              <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Résumé de la commande</h2>
              
              <div className="flex justify-between items-center mb-4">
                <span className="text-gray-400">Formule choisie</span>
                <span className="font-bold text-white">{nomFormule}</span>
              </div>
              <div className="flex justify-between items-center mb-6">
                <span className="text-gray-400">Durée</span>
                <span className="font-bold text-white">30 jours</span>
              </div>
              
              <div className="border-t border-white/10 pt-4 mb-6">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-white">Total à payer</span>
                  <span className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
                    {prix} FCFA
                  </span>
                </div>
              </div>

              <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
                <p className="text-xs text-blue-300 leading-relaxed">
                  <strong>Note :</strong> Votre accès {isPremium ? 'Premium' : 'VIP'} sera activé immédiatement après validation de la transaction.
                </p>
              </div>
            </div>

            {/* Formulaire de paiement */}
            <div className="p-8 rounded-3xl bg-gradient-to-b from-blue-900/20 to-purple-900/20 border border-white/10 backdrop-blur-md">
              <h2 className="text-xl font-bold text-white mb-6 border-b border-white/10 pb-4">Moyen de paiement</h2>
              
              <div className="grid grid-cols-3 gap-3 mb-8">
                <button onClick={() => setMoyenPaiement('CARTE')} className={`py-4 rounded-xl flex flex-col items-center justify-center gap-2 border transition-all ${moyenPaiement === 'CARTE' ? 'bg-blue-500/20 border-blue-500 text-white shadow-[0_0_15px_rgba(59,130,246,0.3)]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                  <span className="text-2xl">💳</span>
                  <span className="font-bold text-xs text-center">Carte Bancaire</span>
                </button>
                <button onClick={() => setMoyenPaiement('MTN')} className={`py-4 rounded-xl flex flex-col items-center justify-center gap-2 border transition-all ${moyenPaiement === 'MTN' ? 'bg-yellow-500/20 border-yellow-500 text-white shadow-[0_0_15px_rgba(234,179,8,0.3)]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                  <span className="text-2xl">📱</span>
                  <span className="font-bold text-xs text-center">MTN MoMo</span>
                </button>
                <button onClick={() => setMoyenPaiement('ORANGE')} className={`py-4 rounded-xl flex flex-col items-center justify-center gap-2 border transition-all ${moyenPaiement === 'ORANGE' ? 'bg-orange-500/20 border-orange-500 text-white shadow-[0_0_15px_rgba(249,115,22,0.3)]' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}>
                  <span className="text-2xl">🟧</span>
                  <span className="font-bold text-xs text-center">Orange Money</span>
                </button>
              </div>

              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                {moyenPaiement === 'CARTE' && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Nom sur la carte</label>
                      <input type="text" placeholder="Ex: Jean Dupont" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-blue-500 transition-all" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-1">Numéro de carte</label>
                      <input type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-blue-500 transition-all" />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">Expiration</label>
                        <input type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-blue-500 transition-all" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-300 mb-1">CVC</label>
                        <input type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white focus:outline-none focus:border-blue-500 transition-all" />
                      </div>
                    </div>
                  </>
                )}

                {(moyenPaiement === 'MTN' || moyenPaiement === 'ORANGE') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1">Numéro de téléphone</label>
                    <div className="flex">
                      <select value={indicatif} onChange={(e) => setIndicatif(e.target.value)} className="w-[130px] px-2 py-3 rounded-l-xl border border-r-0 border-white/10 bg-black/50 text-white font-medium focus:outline-none focus:border-blue-500 transition-all cursor-pointer">
                        {paysDisponibles.map((pays) => (
                          <option key={pays.code} value={pays.code} className="bg-[#05050A]">{pays.drapeau} {pays.code}</option>
                        ))}
                      </select>
                      <input type="tel" placeholder="6 XX XX XX XX" className="w-full px-4 py-3 rounded-r-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-all" />
                    </div>
                  </div>
                )}

                <button type="submit" className="w-full py-4 rounded-xl text-base font-bold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 transition-all shadow-[0_0_20px_rgba(59,130,246,0.4)] mt-4">
                  Payer {prix} FCFA
                </button>
              </form>
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

// Le composant principal avec le Suspense obligatoire pour useSearchParams
export default function PaiementPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#05050A] flex items-center justify-center text-white">Chargement du paiement...</div>}>
      <PaiementContent />
    </Suspense>
  );
}