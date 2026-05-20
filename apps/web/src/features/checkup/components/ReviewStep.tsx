import { PartialCheckupInput } from '../schemas/checkup.schema';
import { ReviewItem } from './ReviewItem';
import {
  formatCurrency,
  formatSalesChannels,
  getMainProblemLabel,
  getBusinessTypeLabel,
  getOptionLabel,
} from '../utils/checkupLabels';
import { Button } from '../../../components/ui/button';
import { Pencil, Store, Coins, Package, Users, AlertCircle, ClipboardList } from 'lucide-react';
import { ReactNode } from 'react';

type ReviewStepProps = {
  data: PartialCheckupInput;
  goToStep: (step: number) => void;
};

type ReviewSectionProps = {
  stepNum: number;
  title: string;
  icon: ReactNode;
  onEdit: () => void;
  children: ReactNode;
};

function ReviewSection({ stepNum, title, icon, onEdit, children }: ReviewSectionProps) {
  return (
    <div className="bg-white rounded-[20px] overflow-hidden border border-slate-100 shadow-[0_2px_12px_rgba(15,23,42,0.04)]">
      <div className="p-5 sm:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2.5">
            <div className="grid size-8 place-items-center rounded-xl bg-[var(--mint)] text-[var(--primary-dark)] shrink-0">
              {icon}
            </div>
            <h4 className="font-bold text-[var(--ink)] text-sm">
              {stepNum}. {title}
            </h4>
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={onEdit}
            className="h-8 px-3 text-slate-600 hover:text-[var(--primary)] hover:bg-[var(--mint)] rounded-xl gap-1.5 text-xs font-semibold"
          >
            <Pencil className="size-3.5" />
            Ubah
          </Button>
        </div>
        <div className="flex flex-col">{children}</div>
      </div>
    </div>
  );
}

export function ReviewStep({ data, goToStep }: ReviewStepProps) {
  const businessTypeDisplay =
    data.businessType === 'lainnya' && data.businessTypeOther
      ? `Lainnya (${data.businessTypeOther})`
      : getBusinessTypeLabel(data.businessType);

  const mainProblemDisplay =
    data.mainProblem === 'lainnya' && data.mainProblemOther
      ? `Lainnya (${data.mainProblemOther})`
      : getMainProblemLabel(data.mainProblem);

  return (
    <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Header */}
      <div className="flex items-start gap-3 mb-2">
        <div className="grid size-10 place-items-center rounded-xl bg-[var(--mint)] text-[var(--primary-dark)] shrink-0">
          <ClipboardList className="size-5" />
        </div>
        <div>
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink)]">Ringkasan Jawaban</h3>
          <p className="text-sm text-slate-600 font-medium mt-0.5">
            Cek sebentar sebelum WarasUsaha membaca kondisi usaha kamu.
          </p>
        </div>
      </div>

      {/* Sections */}
      <ReviewSection
        stepNum={1}
        title="Profil Usaha"
        icon={<Store className="size-4" />}
        onEdit={() => goToStep(1)}
      >
        <ReviewItem label="Nama Usaha" value={data.businessName} />
        <ReviewItem label="Jenis Usaha" value={businessTypeDisplay} />
        <ReviewItem label="Tempat Jualan" value={formatSalesChannels(data.salesChannels)} />
      </ReviewSection>

      <ReviewSection
        stepNum={2}
        title="Penjualan & Uang"
        icon={<Coins className="size-4" />}
        onEdit={() => goToStep(2)}
      >
        <ReviewItem label="Kondisi Jualan" value={getOptionLabel('weeklySalesCondition', data.weeklySalesCondition || '')} />
        <ReviewItem label="Omzet Minggu Ini" value={formatCurrency(data.weeklyRevenue)} />
        <ReviewItem label="Biaya Minggu Ini" value={formatCurrency(data.weeklyCost)} />
        <ReviewItem label="Pemisahan Uang" value={getOptionLabel('moneySeparation', data.moneySeparation || '')} />
      </ReviewSection>

      <ReviewSection
        stepNum={3}
        title="Stok & Produk"
        icon={<Package className="size-4" />}
        onEdit={() => goToStep(3)}
      >
        <ReviewItem label="Produk Paling Laku" value={data.bestSellingProduct} />
        <ReviewItem label="Stok Susah Laku" value={getOptionLabel('slowMovingStock', data.slowMovingStock || '')} />
        {(data.slowMovingStock === 'sedikit' || data.slowMovingStock === 'banyak') && (
          <ReviewItem label="Produk Susah Laku" value={data.slowMovingProduct || '-'} />
        )}
      </ReviewSection>

      <ReviewSection
        stepNum={4}
        title="Pelanggan & Promo"
        icon={<Users className="size-4" />}
        onEdit={() => goToStep(4)}
      >
        <ReviewItem label="Komplain Pelanggan" value={getOptionLabel('complaintLevel', data.complaintLevel || '')} />
        <ReviewItem label="Pelanggan Lama" value={getOptionLabel('repeatCustomer', data.repeatCustomer || '')} />
        <ReviewItem label="Penggunaan Promo" value={getOptionLabel('promoUsage', data.promoUsage || '')} />
      </ReviewSection>

      <ReviewSection
        stepNum={5}
        title="Masalah Utama"
        icon={<AlertCircle className="size-4" />}
        onEdit={() => goToStep(5)}
      >
        <ReviewItem label="Masalah Utama" value={mainProblemDisplay} />
        <ReviewItem label="Catatan Tambahan" value={data.problemNote} />
      </ReviewSection>
    </div>
  );
}
