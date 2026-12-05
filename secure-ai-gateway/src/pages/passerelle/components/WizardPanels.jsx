import Step1 from './steps/Step1.jsx';
import Step2 from './steps/Step2.jsx';
import Step3 from './steps/Step3.jsx';
import Step4 from './steps/Step4.jsx';
import Step5 from './steps/Step5.jsx';
import StepRevision from './steps/StepRevision.jsx';

// Les six panneaux restent montés (seul `hidden` bascule) pour que les champs non contrôlés
// (cases à cocher de l'étape 2) gardent leur état.
export default function WizardPanels({
  containerRef,
  currentStep,
  onGoToStep,
  files,
  onRemoveFile,
  rulesFile,
  onRemoveRulesFile,
  onOpenDrawer,
  prompt,
  onPromptChange,
  sensitivity,
  onToggleEntity,
  sensitiveCount,
}) {
  const panelCls = (n) => `wizard-panel${currentStep === n ? '' : ' hidden'} space-y-6`;

  return (
    <div className="flex-1 overflow-y-auto px-6 xl:px-8 pt-4 pb-8 space-y-6" ref={containerRef}>
      <div className={panelCls(1)}>
        <Step1
          files={files}
          onAnalyzePrompt={() => onGoToStep(2)}
          onPromptChange={onPromptChange}
          onRemoveFile={onRemoveFile}
          prompt={prompt}
        />
      </div>
      <div className={panelCls(2)}>
        <Step2
          onContinue={() => onGoToStep(3)}
          onRemoveRulesFile={onRemoveRulesFile}
          onToggleEntity={onToggleEntity}
          rulesFile={rulesFile}
          sensitivity={sensitivity}
        />
      </div>
      <div className={panelCls(3)}>
        <Step3
          files={files}
          onContinue={() => onGoToStep(4)}
          onToggleEntity={onToggleEntity}
          sensitivity={sensitivity}
        />
      </div>
      <div className={panelCls(4)}>
        <StepRevision
          files={files}
          onApprove={() => onGoToStep(5)}
          onReject={() => onGoToStep(3)}
          sensitiveCount={sensitiveCount}
        />
      </div>
      <div className={panelCls(5)}>
        <Step4 files={files} onOpenDrawer={onOpenDrawer} onRemoveFile={onRemoveFile} />
      </div>
      <div className={panelCls(6)}>
        <Step5 />
      </div>
    </div>
  );
}
