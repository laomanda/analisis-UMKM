import { CheckupInput, PartialCheckupInput } from '../schemas/checkup.schema';

export function buildCleanCheckupPayload(data: PartialCheckupInput): CheckupInput {
  const cleanData: Record<string, unknown> = { ...data };

  if (typeof cleanData.businessName === 'string') cleanData.businessName = cleanData.businessName.trim();
  if (typeof cleanData.bestSellingProduct === 'string') cleanData.bestSellingProduct = cleanData.bestSellingProduct.trim();
  if (typeof cleanData.businessTypeOther === 'string') cleanData.businessTypeOther = cleanData.businessTypeOther.trim();
  if (typeof cleanData.slowMovingProduct === 'string') cleanData.slowMovingProduct = cleanData.slowMovingProduct.trim();
  if (typeof cleanData.mainProblemOther === 'string') cleanData.mainProblemOther = cleanData.mainProblemOther.trim();
  if (typeof cleanData.problemNote === 'string') cleanData.problemNote = cleanData.problemNote.trim();

  if (!Array.isArray(cleanData.salesChannels)) {
    cleanData.salesChannels = [];
  }

  const validProblems = [
    'uang',
    'stok',
    'pelanggan',
    'jualan_sepi',
    'promo',
    'catatan',
    'bingung',
    'lainnya',
  ];

  if (Array.isArray(cleanData.mainProblem)) {
    cleanData.mainProblem = cleanData.mainProblem.find((value) =>
      validProblems.includes(String(value))
    );
  }

  if (typeof cleanData.mainProblem !== 'string' || !validProblems.includes(cleanData.mainProblem)) {
    delete cleanData.mainProblem;
  }

  if (typeof cleanData.weeklyRevenue === 'string') cleanData.weeklyRevenue = Number(cleanData.weeklyRevenue);
  if (typeof cleanData.weeklyCost === 'string') cleanData.weeklyCost = Number(cleanData.weeklyCost);

  if (cleanData.businessType !== 'lainnya') {
    delete cleanData.businessTypeOther;
  }

  if (cleanData.slowMovingStock !== 'sedikit' && cleanData.slowMovingStock !== 'banyak') {
    delete cleanData.slowMovingProduct;
  } else if (cleanData.slowMovingProduct === '') {
    delete cleanData.slowMovingProduct;
  }

  if (cleanData.mainProblem !== 'lainnya') {
    delete cleanData.mainProblemOther;
  }

  if (cleanData.problemNote === '') {
    delete cleanData.problemNote;
  }

  return cleanData as CheckupInput;
}
