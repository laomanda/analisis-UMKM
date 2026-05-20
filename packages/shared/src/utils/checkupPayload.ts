const optionalStringFields = [
  'businessTypeOther',
  'slowMovingProduct',
  'mainProblemOther',
  'problemNote',
] as const;

const stringFields = [
  'businessName',
  'businessType',
  'weeklySalesCondition',
  'moneySeparation',
  'bestSellingProduct',
  'slowMovingStock',
  'complaintLevel',
  'repeatCustomer',
  'promoUsage',
  'mainProblem',
  ...optionalStringFields,
] as const;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function cleanNumber(value: unknown): unknown {
  if (typeof value === 'number') {
    return value;
  }

  if (typeof value === 'string') {
    const trimmed = value.trim();
    if (trimmed.length === 0) {
      return undefined;
    }

    const parsed = Number(trimmed);
    return Number.isFinite(parsed) ? parsed : value;
  }

  return value;
}

export function buildCleanCheckupPayload(input: unknown): unknown {
  const clean: Record<string, unknown> = isRecord(input) ? { ...input } : {};
  const optionalFields = new Set<string>(optionalStringFields);

  for (const field of stringFields) {
    const value = clean[field];
    if (typeof value !== 'string') {
      continue;
    }

    const trimmed = value.trim();
    if (optionalFields.has(field) && trimmed.length === 0) {
      delete clean[field];
    } else {
      clean[field] = trimmed;
    }
  }

  if (Array.isArray(clean.salesChannels)) {
    clean.salesChannels = clean.salesChannels
      .filter((value): value is string => typeof value === 'string')
      .map((value) => value.trim())
      .filter((value) => value.length > 0);
  } else {
    clean.salesChannels = [];
  }

  clean.weeklyRevenue = cleanNumber(clean.weeklyRevenue);
  clean.weeklyCost = cleanNumber(clean.weeklyCost);

  if (clean.businessType !== 'lainnya') {
    delete clean.businessTypeOther;
  }

  if (clean.mainProblem !== 'lainnya') {
    delete clean.mainProblemOther;
  }

  if (clean.slowMovingStock !== 'sedikit' && clean.slowMovingStock !== 'banyak') {
    delete clean.slowMovingProduct;
  }

  return clean;
}
