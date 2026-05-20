import { z } from 'zod';

export const areaKeySchema = z.enum(['money', 'stock', 'customer', 'dailySales', 'promo']);
export const businessStatusSchema = z.enum(['sehat', 'waspada', 'kritis', 'bahaya']);
export const areaStatusSchema = z.enum(['aman', 'waspada', 'bahaya']);

const businessTypeSchema = z.enum(
  ['makanan_minuman', 'fashion', 'kebutuhan_harian', 'jasa', 'produk_digital', 'lainnya'],
  {
    errorMap: () => ({ message: 'Jenis usaha wajib dipilih.' }),
  }
);

const mainProblemSchema = z.enum(
  ['uang', 'stok', 'pelanggan', 'jualan_sepi', 'promo', 'catatan', 'bingung', 'lainnya'],
  {
    errorMap: () => ({ message: 'Masalah utama wajib dipilih.' }),
  }
);

export const baseCheckupInputSchema = z.object({
  businessName: z
    .string({
      required_error: 'Nama usaha wajib diisi.',
      invalid_type_error: 'Nama usaha wajib diisi.',
    })
    .trim()
    .min(1, 'Nama usaha wajib diisi.')
    .min(2, 'Nama usaha minimal 2 karakter.'),
  businessType: businessTypeSchema,
  businessTypeOther: z.string().trim().optional(),
  salesChannels: z
    .array(z.string().trim().min(1, 'Channel jualan tidak valid.'), {
      required_error: 'Pilih minimal satu tempat jualan.',
      invalid_type_error: 'Pilih minimal satu tempat jualan.',
    })
    .min(1, 'Pilih minimal satu tempat jualan.'),
  weeklySalesCondition: z.enum(['rame', 'biasa', 'sepi', 'tidak_yakin'], {
    errorMap: () => ({ message: 'Kondisi jualan wajib dipilih.' }),
  }),
  weeklyRevenue: z
    .number({
      required_error: 'Omzet minggu ini wajib diisi.',
      invalid_type_error: 'Omzet minggu ini wajib diisi.',
    })
    .finite('Omzet minggu ini wajib berupa angka.')
    .min(0, 'Omzet tidak boleh kurang dari 0.'),
  weeklyCost: z
    .number({
      required_error: 'Biaya minggu ini wajib diisi.',
      invalid_type_error: 'Biaya minggu ini wajib diisi.',
    })
    .finite('Biaya minggu ini wajib berupa angka.')
    .min(0, 'Biaya tidak boleh kurang dari 0.'),
  moneySeparation: z.enum(['terpisah', 'kadang', 'sering', 'tidak_tahu'], {
    errorMap: () => ({ message: 'Status pemisahan uang wajib dipilih.' }),
  }),
  bestSellingProduct: z
    .string({
      required_error: 'Produk paling laku wajib diisi.',
      invalid_type_error: 'Produk paling laku wajib diisi.',
    })
    .trim()
    .min(1, 'Produk paling laku wajib diisi.')
    .min(2, 'Produk paling laku minimal 2 karakter.'),
  slowMovingStock: z.enum(['tidak_ada', 'sedikit', 'banyak', 'tidak_tahu'], {
    errorMap: () => ({ message: 'Status stok susah laku wajib dipilih.' }),
  }),
  slowMovingProduct: z.string().trim().optional(),
  complaintLevel: z.enum(['tidak_ada', 'sedikit', 'banyak', 'tidak_tahu'], {
    errorMap: () => ({ message: 'Tingkat komplain wajib dipilih.' }),
  }),
  repeatCustomer: z.enum(['sering', 'kadang', 'jarang', 'tidak_tahu'], {
    errorMap: () => ({ message: 'Status pelanggan lama wajib dipilih.' }),
  }),
  promoUsage: z.enum(['tidak', 'sedikit', 'sering', 'tidak_tahu'], {
    errorMap: () => ({ message: 'Penggunaan promo wajib dipilih.' }),
  }),
  mainProblem: mainProblemSchema,
  mainProblemOther: z.string().trim().optional(),
  problemNote: z.string().trim().max(500, 'Cerita masalah maksimal 500 karakter.').optional(),
});

export const checkupInputSchema = baseCheckupInputSchema.superRefine((data, ctx) => {
  if (data.businessType === 'lainnya') {
    const value = data.businessTypeOther ?? '';
    if (value.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Jenis usaha lainnya wajib diisi.',
        path: ['businessTypeOther'],
      });
    } else if (value.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Jenis usaha lainnya minimal 2 karakter.',
        path: ['businessTypeOther'],
      });
    }
  }

  if (data.mainProblem === 'lainnya') {
    const value = data.mainProblemOther ?? '';
    if (value.length === 0) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Masalah lainnya wajib diisi.',
        path: ['mainProblemOther'],
      });
    } else if (value.length < 2) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: 'Masalah lainnya minimal 2 karakter.',
        path: ['mainProblemOther'],
      });
    }
  }
});

export type CheckupInput = z.infer<typeof checkupInputSchema>;
