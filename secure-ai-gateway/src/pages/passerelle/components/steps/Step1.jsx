import Icon from '../../../../components/common/Icon';
import { PATHS } from '../../../../components/common/icons';
import FileUpload from '../FileUpload.jsx';
import { activeModelLabel, llms } from '../../data/mock.js';

const ICONS = {
  chatgpt: {
    box: 'bg-emerald-100 text-emerald-700 border border-emerald-200/80',
    icon: <Icon d={PATHS.openai} className="w-6 h-6" fill="currentColor" />,
  },
  claude: {
    box: 'bg-amber-100 text-amber-700 border border-amber-200/80',
    icon: <Icon d={PATHS.star} className="w-6 h-6" fill="currentColor" />,
  },
  gemini: {
    box: 'bg-indigo-100 text-indigo-700 border border-indigo-200/80',
    icon: <Icon d={PATHS.sparkles} className="w-6 h-6" strokeWidth="2" />,
  },
  custom: {
    box: 'bg-slate-200 text-slate-700 border border-slate-300',
    icon: <Icon d={PATHS.link} className="w-6 h-6" strokeWidth="2" />,
  },
};

const CARD_ACTIVE =
  'relative text-left p-4 rounded-xl bg-white border-2 border-brand-500 transition-all flex flex-col justify-between';
const CARD =
  'relative text-left p-4 rounded-xl bg-[#f0f4f9] border border-[#dce3ec] hover:bg-white transition-all flex flex-col justify-between';

// Étape « Saisie » : on choisit le modèle cible, puis on écrit le prompt à protéger.
export default function Step1({ prompt, onPromptChange, files, onRemoveFile, onAnalyzePrompt }) {
  const count = files.length;
  return (
    <>
      <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-llm">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Choisissez votre LLM</h3>
            <p className="text-xs text-slate-500">Sélectionnez le modèle cible que vous souhaitez utiliser</p>
          </div>
          <span className="text-xs font-medium text-slate-500">
            Modèle actif : <strong className="font-bold text-brand-700">{activeModelLabel}</strong>
          </span>
        </div>
        <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {llms.map((llm) => {
            const { box, icon } = ICONS[llm.id];
            return (
              <button className={llm.active ? CARD_ACTIVE : CARD} key={llm.id} type="button">
                {llm.active && (
                  <div className="absolute right-3 top-3 flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-white">
                    <Icon d={PATHS.check} className="w-3.5 h-3.5" strokeWidth="3" />
                  </div>
                )}
                <div className={`mb-3 flex h-10 w-10 items-center justify-center rounded-xl ${box}`}>{icon}</div>
                <span className="block text-sm font-bold text-slate-900">{llm.name}</span>
                <span className="text-xs font-medium text-slate-500">{llm.vendor}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-prompt">
        <div className="mb-3">
          <h3 className="text-sm font-bold text-slate-900">Votre prompt</h3>
          <p className="text-xs text-slate-500">Saisissez ou collez la requête : elle sera analysée avant tout envoi.</p>
        </div>
        <textarea
          className="h-40 w-full resize-y rounded-xl border border-[#dce3ec] bg-[#edf2f8] p-3 font-mono text-[12px] leading-relaxed text-slate-800 outline-none focus:border-brand-500"
          onChange={(e) => onPromptChange(e.target.value)}
          value={prompt}
        />
        <div className="mt-3">
          <span className="font-jetbrains text-[11px] text-slate-500">{prompt.length} caractères</span>
        </div>
      </div>

      <div className="silk-card rounded-2xl p-5 scroll-mt-24" id="step-files">
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">Fichiers &amp; documents</h3>
            <p className="text-xs text-slate-500">
              Joignez vos documents d'entreprise à anonymiser et analyser en toute sécurité
            </p>
          </div>
          <span className="flex items-center gap-1.5 rounded-lg border border-brand-200/80 bg-brand-50 px-2.5 py-1 text-xs font-semibold text-brand-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></span>
            {count} {count > 1 ? 'fichiers chargés' : 'fichier chargé'}
          </span>
        </div>
        <FileUpload files={files} onRemoveFile={onRemoveFile} />
      </div>

      <div className="flex justify-end">
        <button className="rounded-xl bg-gradient-to-r from-brand-600 to-indigo-600 px-5 py-2 text-xs font-bold text-white shadow-silk-accent transition active:scale-[0.98]" onClick={onAnalyzePrompt} type="button">
          Analyser le prompt
        </button>
      </div>
    </>
  );
}
