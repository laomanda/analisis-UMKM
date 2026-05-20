import { ArrowLeft, ArrowRight, Save, ClipboardCheck } from 'lucide-react';
import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import { WizardStepHeader } from './WizardStepHeader';
import { StepProgress } from './StepProgress';
import { QuestionCard } from './QuestionCard';
import { OptionCard } from './OptionCard';
import { CurrencyInput } from './CurrencyInput';
import { ExitConfirmModal } from './ExitConfirmModal';
import { useCheckupWizard } from '../hooks/useCheckupWizard';
import { ReviewStep } from './ReviewStep';
import { SubmitErrorAlert } from './SubmitErrorAlert';
import { ScanningOverlay } from '../../scanning/components/ScanningOverlay';
import { CheckupInput } from '../schemas/checkup.schema';
import {
  BUSINESS_TYPE_OPTIONS,
  COMPLAINT_LEVEL_OPTIONS,
  MAIN_PROBLEM_OPTIONS,
  MONEY_SEPARATION_OPTIONS,
  PROMO_USAGE_OPTIONS,
  REPEAT_CUSTOMER_OPTIONS,
  SALES_CHANNEL_OPTIONS,
  SLOW_MOVING_STOCK_OPTIONS,
  WEEKLY_SALES_CONDITION_OPTIONS,
  WIZARD_STEPS,
} from '../data/checkupQuestions';

export function CheckupWizard() {
  const {
    currentStep,
    formData,
    errors,
    submitError,
    updateFields,
    nextStep,
    prevStep,
    goToStep,
    submitCheckup,
    isScanning,
    showExitModal,
    confirmExit,
    cancelExit,
    showReview,
  } = useCheckupWizard();

  const handleMultiChoice = (field: 'salesChannels', value: string) => {
    let currentList = (formData[field] as string[]) || [];
    if (typeof currentList === 'string') {
      currentList = [currentList];
    }
    if (currentList.includes(value)) {
      updateFields({ [field]: currentList.filter(item => item !== value) });
    } else {
      updateFields({ [field]: [...currentList, value] });
    }
  };

  const handleMainProblemChoice = (value: CheckupInput['mainProblem']) => {
    updateFields({
      mainProblem: formData.mainProblem === value ? undefined : value,
      mainProblemOther: value === 'lainnya' ? formData.mainProblemOther : undefined,
    });
  };

  // If showReview is true, render ReviewStep instead of form steps
  if (showReview) {
    return (
      <div className="w-full relative">
        <div className="rounded-[28px] sm:rounded-[36px] border border-[var(--border)] bg-white/95 shadow-[0_12px_48px_rgba(15,23,42,0.07)] backdrop-blur-xl overflow-hidden">
          <div className="grid lg:grid-cols-[300px_1fr]">

            {/* Sidebar Progress */}
            <div className="w-full bg-gradient-to-b from-[var(--mint-soft)] via-[var(--mint-soft)]/60 to-white/30 border-b lg:border-b-0 lg:border-r border-[var(--border)]/60 p-5 sm:p-6 lg:p-8">
              <div className="lg:sticky lg:top-8">
                <StepProgress
                  currentStep={currentStep}
                  totalSteps={WIZARD_STEPS.length}
                  steps={WIZARD_STEPS}
                />
                {/* Review indicator */}
                <div className="hidden lg:flex mt-5 pt-5 border-t border-slate-200/60 items-center gap-2 text-[var(--primary)] font-semibold text-sm">
                  <ClipboardCheck className="w-4 h-4" />
                  <span>Review Jawaban</span>
                </div>
              </div>
            </div>

            {/* Review Content */}
            <div className="w-full p-5 sm:p-8 lg:p-10">
              <ReviewStep data={formData} goToStep={goToStep} />
              {submitError && (
                <div className="mt-6">
                  <SubmitErrorAlert kind={submitError.kind} message={submitError.message} />
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center gap-3 sm:justify-between">
                <Button
                  variant="outline"
                  onClick={prevStep}
                  className="rounded-2xl h-12 w-full sm:w-auto px-7 gap-2 border-slate-200 hover:border-[var(--primary)]/40 hover:bg-[var(--mint)]/40"
                >
                  <ArrowLeft className="size-4" />
                  Kembali
                </Button>

                <Button
                  onClick={submitCheckup}
                  disabled={isScanning}
                  className="bg-[linear-gradient(135deg,var(--primary),var(--primary-dark))] hover:opacity-90 hover:-translate-y-0.5 text-white rounded-2xl h-12 w-full sm:w-auto px-8 shadow-lg shadow-[var(--primary)]/20 transition-all gap-2"
                >
                  <Save className="size-4" />
                  Lihat Hasil Scan
                </Button>
              </div>
            </div>
          </div>
        </div>

        {isScanning && <ScanningOverlay />}

        <ExitConfirmModal
          isOpen={showExitModal}
          onConfirm={confirmExit}
          onCancel={cancelExit}
        />
      </div>
    );
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <WizardStepHeader
              currentStep={1}
              totalSteps={WIZARD_STEPS.length}
              title="Profil Usaha"
              description="Kenalan sedikit biar WarasUsaha tahu jenis usahamu."
            />

            <QuestionCard label="1. Nama usaha kamu apa?" required error={errors.businessName}>
              <Input
                placeholder="Contoh: Warung Bu Sari"
                value={formData.businessName || ''}
                onChange={e => updateFields({ businessName: e.target.value })}
                className={`h-12 text-base rounded-xl ${errors.businessName ? 'border-red-300 focus-visible:ring-red-500' : ''}`}
              />
            </QuestionCard>

            <QuestionCard label="2. Usaha kamu jualan apa?" required error={errors.businessType}>
              <div className="grid sm:grid-cols-2 gap-3">
                {BUSINESS_TYPE_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.businessType === opt.value}
                    onClick={() => updateFields({ businessType: opt.value as CheckupInput['businessType'] })}
                  />
                ))}
              </div>
              {formData.businessType === 'lainnya' && (
                <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                  <Input
                    placeholder="Ceritakan jenis usahamu"
                    value={formData.businessTypeOther || ''}
                    onChange={e => updateFields({ businessTypeOther: e.target.value })}
                    className={`h-12 text-base rounded-xl ${errors.businessTypeOther ? 'border-red-300 focus-visible:ring-red-500' : ''}`}
                  />
                  {errors.businessTypeOther && (
                    <p className="text-sm font-semibold text-red-500 mt-2">{errors.businessTypeOther}</p>
                  )}
                </div>
              )}
            </QuestionCard>

            <QuestionCard label="3. Biasanya jualan lewat mana?" description="Bisa pilih lebih dari satu." required error={errors.salesChannels}>
              <div className="grid sm:grid-cols-2 gap-3">
                {SALES_CHANNEL_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    type="multi"
                    selected={(formData.salesChannels || []).includes(opt.value)}
                    onClick={() => handleMultiChoice('salesChannels', opt.value)}
                  />
                ))}
              </div>
            </QuestionCard>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <WizardStepHeader
              currentStep={2}
              totalSteps={WIZARD_STEPS.length}
              title="Penjualan & Uang"
              description="Yuk, cek sekilas perputaran uang usaha minggu ini."
            />

            <QuestionCard label="4. Minggu ini jualan kamu terasa gimana?" required error={errors.weeklySalesCondition}>
              <div className="grid sm:grid-cols-2 gap-3">
                {WEEKLY_SALES_CONDITION_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.weeklySalesCondition === opt.value}
                    onClick={() => updateFields({ weeklySalesCondition: opt.value as CheckupInput['weeklySalesCondition'] })}
                  />
                ))}
              </div>
            </QuestionCard>

            <QuestionCard label="5. Perkiraan omzet minggu ini berapa?" description="Isi perkiraan saja, tidak harus angka yang benar-benar presisi." required error={errors.weeklyRevenue}>
              <CurrencyInput
                value={formData.weeklyRevenue}
                onChange={val => updateFields({ weeklyRevenue: val })}
                placeholder="Contoh: 1.000.000"
              />
            </QuestionCard>

            <QuestionCard label="6. Perkiraan modal/biaya minggu ini berapa?" description="Termasuk bahan, stok, ongkir, sewa, atau biaya lain yang terasa keluar minggu ini." required error={errors.weeklyCost}>
              <CurrencyInput
                value={formData.weeklyCost}
                onChange={val => updateFields({ weeklyCost: val })}
                placeholder="Contoh: 800.000"
              />
            </QuestionCard>

            <QuestionCard label="7. Uang usaha dan uang pribadi masih sering kecampur?" required error={errors.moneySeparation}>
              <div className="grid sm:grid-cols-2 gap-3">
                {MONEY_SEPARATION_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.moneySeparation === opt.value}
                    onClick={() => updateFields({ moneySeparation: opt.value as CheckupInput['moneySeparation'] })}
                  />
                ))}
              </div>
            </QuestionCard>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <WizardStepHeader
              currentStep={3}
              totalSteps={WIZARD_STEPS.length}
              title="Stok & Produk"
              description="Mari kita cek mana yang laku dan mana yang mandek."
            />

            <QuestionCard label="8. Produk apa yang paling laku minggu ini?" required error={errors.bestSellingProduct}>
              <Input
                placeholder="Contoh: Es kopi susu, nasi ayam, kaos polos"
                value={formData.bestSellingProduct || ''}
                onChange={e => updateFields({ bestSellingProduct: e.target.value })}
                className={`h-12 text-base rounded-xl ${errors.bestSellingProduct ? 'border-red-300 focus-visible:ring-red-500' : ''}`}
              />
            </QuestionCard>

            <QuestionCard label="9. Ada produk yang susah laku atau stoknya numpuk?" required error={errors.slowMovingStock}>
              <div className="grid sm:grid-cols-2 gap-3">
                {SLOW_MOVING_STOCK_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.slowMovingStock === opt.value}
                    onClick={() => updateFields({ slowMovingStock: opt.value as CheckupInput['slowMovingStock'] })}
                  />
                ))}
              </div>
              {(formData.slowMovingStock === 'sedikit' || formData.slowMovingStock === 'banyak') && (
                <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                  <label className="text-sm font-semibold text-[var(--ink)] block mb-2">Produk apa yang susah laku?</label>
                  <Input
                    placeholder="Sebutkan produknya (opsional)"
                    value={formData.slowMovingProduct || ''}
                    onChange={e => updateFields({ slowMovingProduct: e.target.value })}
                    className="h-12 text-base rounded-xl"
                  />
                </div>
              )}
            </QuestionCard>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <WizardStepHeader
              currentStep={4}
              totalSteps={WIZARD_STEPS.length}
              title="Pelanggan & Promo"
              description="Cek apakah pelanggan setia dan apakah promo berhasil."
            />

            <QuestionCard label="10. Minggu ini ada pelanggan komplain?" required error={errors.complaintLevel}>
              <div className="grid sm:grid-cols-2 gap-3">
                {COMPLAINT_LEVEL_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.complaintLevel === opt.value}
                    onClick={() => updateFields({ complaintLevel: opt.value as CheckupInput['complaintLevel'] })}
                  />
                ))}
              </div>
            </QuestionCard>

            <QuestionCard label="11. Pelanggan lama masih sering beli lagi?" required error={errors.repeatCustomer}>
              <div className="grid sm:grid-cols-2 gap-3">
                {REPEAT_CUSTOMER_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.repeatCustomer === opt.value}
                    onClick={() => updateFields({ repeatCustomer: opt.value as CheckupInput['repeatCustomer'] })}
                  />
                ))}
              </div>
            </QuestionCard>

            <QuestionCard label="12. Minggu ini kamu pakai promo atau diskon?" required error={errors.promoUsage}>
              <div className="grid sm:grid-cols-2 gap-3">
                {PROMO_USAGE_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.promoUsage === opt.value}
                    onClick={() => updateFields({ promoUsage: opt.value as CheckupInput['promoUsage'] })}
                  />
                ))}
              </div>
            </QuestionCard>
          </div>
        );

      case 5:
        return (
          <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-300">
            <WizardStepHeader
              currentStep={5}
              totalSteps={WIZARD_STEPS.length}
              title="Masalah Utama"
              description="Satu langkah lagi! Beri tahu kami apa yang paling mengganggu usahamu."
            />

            <QuestionCard label="13. Masalah paling bikin pusing sekarang apa?" required error={errors.mainProblem}>
              <div className="grid sm:grid-cols-2 gap-3">
                {MAIN_PROBLEM_OPTIONS.map(opt => (
                  <OptionCard
                    key={opt.value}
                    label={opt.label}
                    selected={formData.mainProblem === opt.value}
                    onClick={() => handleMainProblemChoice(opt.value as CheckupInput['mainProblem'])}
                  />
                ))}
              </div>
              {formData.mainProblem === 'lainnya' && (
                <div className="mt-4 animate-in fade-in slide-in-from-top-2">
                  <Input
                    placeholder="Tulis masalah utamanya"
                    value={formData.mainProblemOther || ''}
                    onChange={e => updateFields({ mainProblemOther: e.target.value })}
                    className={`h-12 text-base rounded-xl ${errors.mainProblemOther ? 'border-red-300 focus-visible:ring-red-500' : ''}`}
                  />
                  {errors.mainProblemOther && (
                    <p className="text-sm font-semibold text-red-500 mt-2">{errors.mainProblemOther}</p>
                  )}
                </div>
              )}
            </QuestionCard>

            <QuestionCard label="14. Ceritakan sedikit masalahnya, kalau mau." error={errors.problemNote}>
              <Textarea
                placeholder="Contoh: Jualan masih ada, tapi uangnya cepat habis dan stok tertentu susah keluar."
                value={formData.problemNote || ''}
                onChange={e => updateFields({ problemNote: e.target.value })}
                className={`min-h-[120px] text-base rounded-xl resize-y ${errors.problemNote ? 'border-red-300 focus-visible:ring-red-500' : ''}`}
              />
            </QuestionCard>

            <div className="bg-[var(--mint-soft)] rounded-2xl p-5 border border-[var(--primary)]/20 mt-8 flex gap-4 items-start">
              <div className="mt-0.5 text-[var(--primary-dark)]">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"></circle>
                  <line x1="12" y1="16" x2="12" y2="12"></line>
                  <line x1="12" y1="8" x2="12.01" y2="8"></line>
                </svg>
              </div>
              <p className="text-sm font-medium text-[var(--ink)]">
                Hasil ini bukan penilaian mutlak. Ini panduan awal agar kamu tahu harus mulai memperbaiki dari mana.
              </p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="w-full relative">
      <div className="rounded-[28px] sm:rounded-[36px] border border-[var(--border)] bg-white/95 shadow-[0_12px_48px_rgba(15,23,42,0.07)] backdrop-blur-xl overflow-hidden">
        <div className="grid lg:grid-cols-[300px_1fr]">

          {/* Sidebar Progress (Desktop) / Top Progress (Mobile) */}
          <div className="w-full bg-gradient-to-b from-[var(--mint-soft)] via-[var(--mint-soft)]/60 to-white/30 border-b lg:border-b-0 lg:border-r border-[var(--border)]/60 p-5 sm:p-6 lg:p-8">
            <div className="lg:sticky lg:top-8">
              <StepProgress
                currentStep={currentStep}
                totalSteps={WIZARD_STEPS.length}
                steps={WIZARD_STEPS}
              />
            </div>
          </div>

          {/* Form Area */}
          <div className="w-full p-5 sm:p-8 lg:p-10">
            {renderStep()}
            {submitError && (
              <div className="mt-6">
                <SubmitErrorAlert kind={submitError.kind} message={submitError.message} />
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col-reverse sm:flex-row items-center gap-3 sm:justify-between">
              {currentStep > 1 ? (
                <Button
                  variant="outline"
                  onClick={prevStep}
                  className="rounded-2xl h-12 w-full sm:w-auto px-7 gap-2 border-slate-200 hover:border-[var(--primary)]/40 hover:bg-[var(--mint)]/40"
                >
                  <ArrowLeft className="size-4" />
                  Kembali
                </Button>
              ) : (
                <div className="hidden sm:block" />
              )}

              <Button
                onClick={nextStep}
                className="bg-[linear-gradient(135deg,var(--primary),var(--primary-dark))] hover:opacity-90 hover:-translate-y-0.5 text-white rounded-2xl h-12 w-full sm:w-auto px-8 shadow-lg shadow-[var(--primary)]/20 transition-all gap-2 sm:ml-auto"
              >
                {currentStep === 5 ? (
                  <>
                    <ClipboardCheck className="size-4" />
                    Cek Ringkasan
                  </>
                ) : (
                  <>
                    Lanjut
                    <ArrowRight className="size-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {isScanning && <ScanningOverlay />}

      <ExitConfirmModal
        isOpen={showExitModal}
        onConfirm={confirmExit}
        onCancel={cancelExit}
      />
    </div>
  );
}
