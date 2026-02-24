import React, { useState } from 'react';
import { User, Tooltip, Lock, Phone, BadgeCheck } from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState<'client' | 'tech'>('client');

  return (
    <div className="fixed inset-0 bg-dark flex items-center justify-center p-5">
      <div className="w-full max-w-[420px] bg-card rounded-[24px] p-10 border border-white/5 shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight">
            Men<span className="text-primary">Tex</span>
          </h1>
          <p className="text-slate-400 mt-2">La maintenance, simplifiée.</p>
        </div>

        <div className="flex gap-3 mb-8 bg-input p-1.5 rounded-2xl">
          <button
            onClick={() => setRole('client')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all ${
              role === 'client' ? 'bg-card text-primary shadow-lg' : 'text-slate-400'
            }`}
          >
            <User size={18} /> CLIENT
          </button>
          <button
            onClick={() => setRole('tech')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold transition-all ${
              role === 'tech' ? 'bg-card text-primary shadow-lg' : 'text-slate-400'
            }`}
          >
            <BadgeCheck size={18} /> PRO / STAFF
          </button>
        </div>

        <div className="space-y-5">
          {role === 'client' ? (
            <>
              <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Votre Prénom"
                  className="w-full bg-input border-2 border-transparent focus:border-primary p-4 pl-12 rounded-xl text-white outline-none transition-all"
                />
              </div>
              <div className="relative">
                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Téléphone"
                  className="w-full bg-input border-2 border-transparent focus:border-primary p-4 pl-12 rounded-xl text-white outline-none transition-all"
                />
              </div>
            </>
          ) : (
            <>
              <div className="relative">
                <BadgeCheck className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="text"
                  placeholder="Nom et Prénom"
                  className="w-full bg-input border-2 border-transparent focus:border-primary p-4 pl-12 rounded-xl text-white outline-none transition-all"
                />
              </div>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input
                  type="password"
                  placeholder="Mot de passe"
                  className="w-full bg-input border-2 border-transparent focus:border-primary p-4 pl-12 rounded-xl text-white outline-none transition-all"
                />
              </div>
            </>
          )}

          <button className="btn-primary mt-4">SE CONNECTER</button>
          
          <p className="text-center mt-6 text-slate-400 text-sm">
            Vous êtes un pro ? <span className="text-primary font-bold cursor-pointer">Rejoignez le réseau</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;