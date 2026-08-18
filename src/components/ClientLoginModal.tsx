import React from 'react';
import { X, UserCheck, Shield, ArrowRight } from 'lucide-react';
import { ClientProfile } from '../types/client';
import { CLIENT_PERSONAS } from '../data/clientPersonas';

export interface ClientLoginModalProps {
  clients?: ClientProfile[];
  currentClient?: ClientProfile;
  activeClient?: ClientProfile;
  isOpen: boolean;
  onClose: () => void;
  onSelectClient: (client: ClientProfile) => void;
}

export const ClientLoginModal: React.FC<ClientLoginModalProps> = ({
  clients,
  currentClient,
  activeClient,
  isOpen,
  onClose,
  onSelectClient
}) => {
  const personasList = clients || CLIENT_PERSONAS;
  const activeProfile = activeClient || currentClient || personasList[0];
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-900/75 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn" id="client-login-modal">
      <div className="bg-white rounded-3xl shadow-2xl border border-slate-200 max-w-2xl w-full overflow-hidden">
        
        {/* Header */}
        <div className="px-6 py-5 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
              <UserCheck className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-900">Client Portal Login &amp; Profile Switcher</h2>
              <p className="text-xs text-slate-500">Access personalized portfolio allocations, briefings, and stress tests</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-slate-400 hover:text-slate-700 hover:bg-slate-200/60 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Personas List */}
        <div className="p-6 space-y-4">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider font-mono">
            Select Active Investor Account
          </div>

          <div className="space-y-3">
            {CLIENT_PERSONAS.map(client => {
              const isSelected = activeProfile.id === client.id;

              return (
                <div
                  key={client.id}
                  onClick={() => {
                    onSelectClient(client);
                    onClose();
                  }}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 ${
                    isSelected
                      ? 'bg-blue-50/80 border-blue-300 ring-2 ring-blue-500/20 shadow-sm'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80'
                  }`}
                  id={`client-card-${client.id}`}
                >
                  <div className="flex items-center gap-3.5">
                    <div className={`w-12 h-12 rounded-2xl ${client.avatarColor} text-white flex items-center justify-center text-lg font-bold shadow-sm`}>
                      {client.name.charAt(0)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-bold text-slate-900">{client.name}</span>
                        {client.id === 'jack' && (
                          <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider font-mono">
                            Featured VIP
                          </span>
                        )}
                        {isSelected && (
                          <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full">
                            Active
                          </span>
                        )}
                      </div>
                      <div className="text-xs text-slate-600 mt-0.5">{client.role} • {client.companyOrAffiliation}</div>
                      <div className="flex items-center gap-3 mt-1.5 text-xs text-slate-500 font-mono">
                        <span className="font-semibold text-slate-800">${(client.portfolioValue).toLocaleString()} USD</span>
                        <span>•</span>
                        <span className="text-blue-700 bg-blue-50 px-1.5 py-0.5 rounded text-[11px] font-sans font-medium">{client.riskTolerance}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    className={`px-4 py-2 rounded-xl text-xs font-bold transition-colors shrink-0 flex items-center gap-1.5 ${
                      isSelected
                        ? 'bg-blue-600 text-white shadow-sm'
                        : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                    }`}
                  >
                    <span>{isSelected ? 'Logged In' : 'Log In As'}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              );
            })}
          </div>

          {/* Persona Details Highlight */}
          <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
            <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-blue-600" />
              <span>Personalized Crisis Protection For Jack Sterling:</span>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed font-sans">
              "Jack holds $1.25M in liquid proceeds and requires convex crisis alpha (DBMF) and real asset stores (GLD) to protect his capital from sudden equity down-cycles without losing long-term compounding upside."
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-semibold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
