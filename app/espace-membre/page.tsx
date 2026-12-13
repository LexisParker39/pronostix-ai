"use client";

import { useState, useMemo } from 'react'; // Ajout de useMemo
import { useRouter } from 'next/navigation';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import { createClient } from '../../utils/supabase/client';

export default function EspaceMembre() {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nom, setNom] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  const router = useRouter();

  // ✅ On crée le client Supabase à l'intérieur du composant, avec useMemo
  // Il ne sera créé qu'une seule fois, côté navigateur, avec les bonnes variables.
  const supabase = useMemo(() => createClient(), []);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
        
        setMessage({ type: 'success', text: 'Connexion réussie ! Redirection...' });
        window.location.href = '/dashboard'; // Force le rechargement pour le middleware
        
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: nom },
          },
        });
        if (error) throw error;
        
        setMessage({ type: 'success', text: 'Compte créé avec succès ! Redirection...' });
        window.location.href = '/dashboard';
      }
    } catch (error: any) {
      console.error("❌ ERREUR :", error);
      setMessage({ type: 'error', text: error.message || 'Une erreur est survenue' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#05050A] text-white font-sans selection:bg-purple-500 selection:text-white flex flex-col">
      <Navbar />
      <main className="flex-grow pt-32 pb-16 relative overflow-hidden flex items-center justify-center">
        <div className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/20 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="relative z-10 w-full max-w-md mx-auto px-4">
          <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-md shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-3xl font-black text-white mb-2">
                {isLogin ? 'Bon retour !' : 'Créer un compte'}
              </h1>
              <p className="text-gray-400 text-sm">
                {isLogin ? 'Connectez-vous pour accéder à vos pronostics VIP.' : 'Rejoignez PRONOSTIX AI et passez au niveau supérieur.'}
              </p>
            </div>

            {message.text && (
              <div className={`p-3 rounded-xl mb-4 text-sm font-medium ${message.type === 'success' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 'bg-red-500/20 text-red-400 border border-red-500/30'}`}>
                {message.text}
              </div>
            )}

            <form className="space-y-5" onSubmit={handleAuth}>
              {!isLogin && (
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-1">Nom complet</label>
                  <input 
                    type="text" 
                    placeholder="Votre nom" 
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required={!isLogin}
                    className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                  />
                </div>
              )}

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Adresse Email</label>
                <input 
                  type="email" 
                  placeholder="vous@exemple.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-1">Mot de passe</label>
                <input 
                  type="password" 
                  placeholder="••••••••" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-black/50 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all"
                />
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className={`w-full py-3 rounded-xl text-sm font-bold transition-all mt-2 ${loading ? 'bg-gray-600 cursor-not-allowed text-gray-300' : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 shadow-[0_0_20px_rgba(59,130,246,0.4)]'}`}
              >
                {loading ? 'Chargement...' : (isLogin ? 'Se connecter' : "S'inscrire")}
              </button>
            </form>

            <div className="my-6 flex items-center">
              <div className="flex-grow border-t border-white/10"></div>
              <span className="px-3 text-xs text-gray-500 uppercase">Ou</span>
              <div className="flex-grow border-t border-white/10"></div>
            </div>

            <div className="text-center text-sm text-gray-400">
              {isLogin ? "Pas encore de compte ? " : "Déjà un compte ? "}
              <button 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setMessage({ type: '', text: '' });
                }} 
                className="font-bold text-white hover:text-blue-400 transition-colors"
              >
                {isLogin ? "S'inscrire gratuitement" : "Se connecter"}
              </button>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}