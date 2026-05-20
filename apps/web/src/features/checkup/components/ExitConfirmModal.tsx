import { AlertCircle } from 'lucide-react';
import { Button } from '../../../components/ui/button';

type ExitConfirmModalProps = {
  isOpen: boolean;
  onConfirm: () => void;
  onCancel: () => void;
};

export function ExitConfirmModal({ isOpen, onConfirm, onCancel }: ExitConfirmModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl sm:rounded-[24px] w-full max-w-md shadow-xl overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 sm:p-8 flex flex-col items-center text-center">
          <div className="w-16 h-16 rounded-full bg-red-50 text-red-500 flex items-center justify-center mb-5">
            <AlertCircle className="w-8 h-8" />
          </div>
          
          <h3 className="text-xl sm:text-2xl font-bold text-[var(--ink)] mb-3">Yakin Ingin Keluar?</h3>
          
          <p className="text-slate-600 font-medium text-sm sm:text-base leading-relaxed mb-8">
            Data check-up kamu belum tersimpan. Jika kamu keluar sekarang, semua progress pengisian akan hilang.
          </p>

          <div className="w-full max-w-[280px] sm:max-w-none mx-auto flex flex-col-reverse sm:flex-row gap-3.5 sm:gap-4 mt-4">
            <Button 
              variant="outline"
              onClick={onConfirm}
              className="w-full sm:flex-1 rounded-xl h-11 sm:h-12 text-sm sm:text-base font-semibold text-red-500 hover:text-red-600 hover:bg-red-50 border-red-200 transition-all duration-200"
            >
              Ya, Keluar
            </Button>
            <Button 
              onClick={onCancel}
              className="w-full sm:flex-1 rounded-xl h-11 sm:h-12 text-sm sm:text-base font-semibold bg-[var(--primary)] hover:bg-[var(--primary-dark)] text-white shadow-sm transition-all duration-200"
            >
              Kembali Lanjut Isi
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
