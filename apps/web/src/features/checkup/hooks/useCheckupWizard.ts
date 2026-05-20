import { useState, useEffect, useCallback } from 'react';
import type { CheckupInput as WizardCheckupInput } from '../schemas/checkup.schema';
import { useNavigate } from 'react-router-dom';
import { useCheckupDraftStore } from '../../../stores/checkupDraft.store';
import { validateStep, validateFullCheckup } from '../utils/checkupValidation';
import { buildCleanCheckupPayload } from '../utils/checkupPayload';
import { useResultStore } from '../../result/result.store';
import { checkupInputSchema } from '../schemas/checkup.schema';
import { ApiError } from '../../../lib/apiClient';
import { createCheckup } from '../api/checkups.api';
import type { SubmitErrorKind } from '../components/SubmitErrorAlert';

type SubmitErrorState = {
  kind: SubmitErrorKind;
  message?: string;
} | null;

const fieldStepMap: Record<string, number> = {
  businessName: 1,
  businessType: 1,
  businessTypeOther: 1,
  salesChannels: 1,
  weeklySalesCondition: 2,
  weeklyRevenue: 2,
  weeklyCost: 2,
  moneySeparation: 2,
  bestSellingProduct: 3,
  slowMovingStock: 3,
  slowMovingProduct: 3,
  complaintLevel: 4,
  repeatCustomer: 4,
  promoUsage: 4,
  mainProblem: 5,
  mainProblemOther: 5,
  problemNote: 5,
};

function getStepFromField(fieldName: string): number {
  const rootField = fieldName.split('.')[0] ?? fieldName;
  return fieldStepMap[rootField] ?? 1;
}

function getFirstErrorStep(errors: Record<string, string>): number {
  const firstField = Object.keys(errors)[0];
  return firstField ? getStepFromField(firstField) : 1;
}

function zodErrorToFieldErrors(error: { issues: Array<{ path: Array<string | number>; message: string }> }) {
  const fields: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = issue.path.length > 0 ? issue.path.join('.') : 'form';
    if (fields[key] === undefined) {
      fields[key] = issue.message;
    }
  }

  return fields;
}

export function useCheckupWizard() {
  const [currentStep, setCurrentStep] = useState(1);
  const { draft: formData, updateDraft: setFormData, resetDraft, setLatestGuestPayload } = useCheckupDraftStore();
  const [isScanning, setIsScanning] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitError, setSubmitError] = useState<SubmitErrorState>(null);
  const [showReview, setShowReview] = useState(false);
  const navigate = useNavigate();
  const { setLatestApiResult } = useResultStore();

  // Check if form has any meaningful data
  const isDirty = useCallback(() => {
    if (isSubmitted) return false;
    const hasName = !!formData.businessName?.trim();
    const hasType = !!formData.businessType;
    const hasRevenue = formData.weeklyRevenue !== undefined;
    return currentStep > 1 || hasName || hasType || hasRevenue;
  }, [currentStep, isSubmitted, formData]);

  // 1. Handle Browser Refresh / Tab Close
  useEffect(() => {
    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (isDirty()) {
        e.preventDefault();
        e.returnValue = '';
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [isDirty]);

  // 2. Custom Internal Navigation Guard (Intercept Link Clicks)
  const [showExitModal, setShowExitModal] = useState(false);
  const [pendingPath, setPendingPath] = useState<string | null>(null);

  useEffect(() => {
    const handleLinkClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const anchor = target.closest('a');

      if (anchor && anchor.href) {
        if (anchor.target === '_blank') return;

        const path = anchor.href;
        const currentOrigin = window.location.origin;

        if (path.startsWith(currentOrigin)) {
          const originalPath = path.replace(currentOrigin, '');
          let newPath = originalPath;

          // Fix for anchor links like #contoh-hasil that point to landing page
          if (newPath.startsWith('/checkup#') || newPath.startsWith('#')) {
            const hash = newPath.split('#')[1];
            newPath = `/#${hash}`;
          }

          // If form IS dirty -> block and show modal
          if (isDirty()) {
            if (newPath === window.location.pathname) return;

            e.preventDefault();
            e.stopPropagation();
            setPendingPath(newPath);
            setShowExitModal(true);
            return;
          }

          // If form IS NOT dirty -> rewrite hash links
          if (newPath !== originalPath) {
            e.preventDefault();
            e.stopPropagation();
            navigate(newPath);

            if (newPath.includes('#')) {
              const hash = newPath.split('#')[1];
              setTimeout(() => {
                const element = document.getElementById(hash);
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }, 100);
            }
          }
        }
      }
    };

    document.addEventListener('click', handleLinkClick, { capture: true });
    return () => document.removeEventListener('click', handleLinkClick, { capture: true });
  }, [isDirty, navigate]);

  const confirmExit = () => {
    setShowExitModal(false);
    if (pendingPath) {
      if (pendingPath.startsWith('http')) {
        window.location.href = pendingPath;
      } else {
        navigate(pendingPath);

        if (pendingPath.includes('#')) {
          const hash = pendingPath.split('#')[1];
          setTimeout(() => {
            const element = document.getElementById(hash);
            if (element) {
              element.scrollIntoView({ behavior: 'smooth' });
            }
          }, 100);
        }
      }
    }
  };

  const cancelExit = () => {
    setShowExitModal(false);
    setPendingPath(null);
  };

  const updateFields = (fields: Partial<WizardCheckupInput>) => {
    setFormData(fields);
    // Clear error for updated fields
    const newErrors = { ...errors };
    Object.keys(fields).forEach(key => {
      delete newErrors[key];
    });
    setErrors(newErrors);
    setSubmitError(null);
  };

  const nextStep = () => {
    const { valid, errors: stepErrors } = validateStep(currentStep, formData);
    if (valid) {
      setErrors({});
      setSubmitError(null);
      if (currentStep === 5) {
        // Step 5 complete -> show review
        setShowReview(true);
      } else {
        setCurrentStep(prev => prev + 1);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setErrors(stepErrors);
    }
  };

  const prevStep = () => {
    if (showReview) {
      setShowReview(false);
    } else {
      setCurrentStep(prev => Math.max(1, prev - 1));
    }
    setErrors({});
    setSubmitError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToStep = (step: number) => {
    setCurrentStep(step);
    setShowReview(false);
    setErrors({});
    setSubmitError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToErrorStep = (fieldErrors: Record<string, string>) => {
    setCurrentStep(getFirstErrorStep(fieldErrors));
    setShowReview(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const submitCheckup = async () => {
    const { valid, errors: validationErrors } = validateFullCheckup(formData);
    setSubmitError(null);

    if (valid) {
      const cleanPayload = buildCleanCheckupPayload(formData);
      
      const parseResult = checkupInputSchema.safeParse(cleanPayload);
      if (!parseResult.success) {
        const fieldErrors = zodErrorToFieldErrors(parseResult.error);
        setErrors(fieldErrors);
        setSubmitError({ kind: 'validation' });
        goToErrorStep(fieldErrors);
        return;
      }
      
      const finalPayload = parseResult.data;

      setIsScanning(true);

      try {
        const apiResult = await createCheckup(finalPayload);
        setIsSubmitted(true);
        setLatestGuestPayload(finalPayload);
        setLatestApiResult(apiResult);
        resetDraft();
        navigate(`/result/${apiResult.checkupId}`);
      } catch (error) {
        setIsSubmitted(false);
        setIsScanning(false);

        if (error instanceof ApiError && error.fields) {
          setErrors(error.fields);
          setSubmitError({ kind: 'validation' });
          goToErrorStep(error.fields);
          return;
        }

        setSubmitError({
          kind: error instanceof ApiError && error.code === 'NETWORK_ERROR' ? 'network' : 'server',
        });
      }
    } else {
      setErrors(validationErrors);
      setSubmitError({ kind: 'validation' });
      goToErrorStep(validationErrors);
    }
  };

  return {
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
  };
}
