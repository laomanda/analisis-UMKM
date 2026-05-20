import { PartialCheckupInput } from '../schemas/checkup.schema';

type ValidationResult = {
  valid: boolean;
  errors: Record<string, string>;
};

export function validateStep(step: number, data: PartialCheckupInput): ValidationResult {
  const errors: Record<string, string> = {};

  switch (step) {
    case 1:
      if (!data.businessName || data.businessName.trim().length === 0) {
        errors.businessName = "Nama usaha wajib diisi.";
      } else if (data.businessName.trim().length < 2) {
        errors.businessName = "Nama usaha minimal 2 karakter.";
      } else if (!/[a-zA-Z]/.test(data.businessName)) {
        errors.businessName = "Nama usaha harus mengandung huruf.";
      }
      if (!data.businessType) {
        errors.businessType = "Jenis usaha wajib dipilih.";
      }
      if (data.businessType === 'lainnya') {
        if (!data.businessTypeOther || data.businessTypeOther.trim().length === 0) {
          errors.businessTypeOther = "Jenis usaha lainnya wajib diisi.";
        } else if (data.businessTypeOther.trim().length < 2) {
          errors.businessTypeOther = "Jenis usaha minimal 2 karakter.";
        } else if (!/[a-zA-Z]/.test(data.businessTypeOther)) {
          errors.businessTypeOther = "Jenis usaha harus mengandung huruf.";
        }
      }
      if (!data.salesChannels || data.salesChannels.length === 0) {
        errors.salesChannels = "Pilih minimal satu tempat jualan.";
      }
      break;

    case 2:
      if (!data.weeklySalesCondition) {
        errors.weeklySalesCondition = "Kondisi jualan wajib dipilih.";
      }
      if (data.weeklyRevenue === undefined || data.weeklyRevenue === null) {
        errors.weeklyRevenue = "Omzet minggu ini wajib diisi.";
      } else if (typeof data.weeklyRevenue !== 'number' || data.weeklyRevenue < 0) {
        errors.weeklyRevenue = "Omzet tidak boleh kurang dari 0.";
      }
      if (data.weeklyCost === undefined || data.weeklyCost === null) {
        errors.weeklyCost = "Biaya minggu ini wajib diisi.";
      } else if (typeof data.weeklyCost !== 'number' || data.weeklyCost < 0) {
        errors.weeklyCost = "Biaya tidak boleh kurang dari 0.";
      }
      if (!data.moneySeparation) {
        errors.moneySeparation = "Status pemisahan uang wajib dipilih.";
      }
      break;

    case 3:
      if (!data.bestSellingProduct || data.bestSellingProduct.trim().length === 0) {
        errors.bestSellingProduct = "Produk paling laku wajib diisi.";
      } else if (data.bestSellingProduct.trim().length < 2) {
        errors.bestSellingProduct = "Produk paling laku minimal 2 karakter.";
      } else if (!/[a-zA-Z]/.test(data.bestSellingProduct)) {
        errors.bestSellingProduct = "Nama produk harus mengandung huruf.";
      }
      if (!data.slowMovingStock) {
        errors.slowMovingStock = "Status stok susah laku wajib dipilih.";
      }
      // slowMovingProduct is always optional
      break;

    case 4:
      if (!data.complaintLevel) {
        errors.complaintLevel = "Tingkat komplain wajib dipilih.";
      }
      if (!data.repeatCustomer) {
        errors.repeatCustomer = "Status pelanggan lama wajib dipilih.";
      }
      if (!data.promoUsage) {
        errors.promoUsage = "Penggunaan promo wajib dipilih.";
      }
      break;

    case 5:
      if (!data.mainProblem) {
        errors.mainProblem = "Pilih satu masalah utama yang paling terasa.";
      }
      if (data.mainProblem === 'lainnya') {
        if (!data.mainProblemOther || data.mainProblemOther.trim().length === 0) {
          errors.mainProblemOther = "Masalah lainnya wajib diisi.";
        } else if (data.mainProblemOther.trim().length < 2) {
          errors.mainProblemOther = "Masalah lainnya minimal 2 karakter.";
        } else if (!/[a-zA-Z]/.test(data.mainProblemOther)) {
          errors.mainProblemOther = "Masalah lainnya harus mengandung huruf.";
        }
      }
      if (data.problemNote && data.problemNote.length > 500) {
        errors.problemNote = "Cerita masalah maksimal 500 karakter.";
      }
      break;
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateFullCheckup(data: PartialCheckupInput): ValidationResult {
  // Validate all steps
  const allErrors: Record<string, string> = {};

  for (let step = 1; step <= 5; step++) {
    const { errors } = validateStep(step, data);
    Object.assign(allErrors, errors);
  }

  return {
    valid: Object.keys(allErrors).length === 0,
    errors: allErrors,
  };
}
