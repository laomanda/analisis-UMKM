import {
  BUSINESS_TYPE_OPTIONS,
  SALES_CHANNEL_OPTIONS,
  WEEKLY_SALES_CONDITION_OPTIONS,
  MONEY_SEPARATION_OPTIONS,
  SLOW_MOVING_STOCK_OPTIONS,
  COMPLAINT_LEVEL_OPTIONS,
  REPEAT_CUSTOMER_OPTIONS,
  PROMO_USAGE_OPTIONS,
  MAIN_PROBLEM_OPTIONS,
} from '../data/checkupQuestions';

export function getOptionLabel(fieldName: string, value: string): string {
  let options: Array<{ label: string; value: string }> = [];

  switch (fieldName) {
    case 'businessType':
      options = BUSINESS_TYPE_OPTIONS;
      break;
    case 'weeklySalesCondition':
      options = WEEKLY_SALES_CONDITION_OPTIONS;
      break;
    case 'moneySeparation':
      options = MONEY_SEPARATION_OPTIONS;
      break;
    case 'slowMovingStock':
      options = SLOW_MOVING_STOCK_OPTIONS;
      break;
    case 'complaintLevel':
      options = COMPLAINT_LEVEL_OPTIONS;
      break;
    case 'repeatCustomer':
      options = REPEAT_CUSTOMER_OPTIONS;
      break;
    case 'promoUsage':
      options = PROMO_USAGE_OPTIONS;
      break;
    default:
      return value;
  }

  const option = options.find((opt) => opt.value === value);
  return option ? option.label : value;
}

export function formatCurrency(value?: number): string {
  if (value === undefined || value === null || isNaN(value)) return '-';
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatSalesChannels(values?: string[]): string {
  if (!values || values.length === 0) return '-';
  return values
    .map((val) => {
      const opt = SALES_CHANNEL_OPTIONS.find((o) => o.value === val);
      return opt ? opt.label : val;
    })
    .join(', ');
}

export function getMainProblemLabel(value?: string): string {
  if (!value) return '-';
  const option = MAIN_PROBLEM_OPTIONS.find((opt) => opt.value === value);
  return option ? option.label : value;
}

/** Alias for getOptionLabel('businessType', value) */
export function getBusinessTypeLabel(value?: string): string {
  if (!value) return '-';
  return getOptionLabel('businessType', value);
}
