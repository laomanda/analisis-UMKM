import { z } from 'zod';

export const baseCheckupInputSchema = z
  .object({
    // Step 1: Profil Usaha
    businessName: z.string().trim().min(2, "Nama usaha minimal 2 karakter.").regex(/[a-zA-Z]/, "Nama usaha harus mengandung huruf."),
    businessType: z.enum(
      ['makanan_minuman', 'fashion', 'kebutuhan_harian', 'jasa', 'produk_digital', 'lainnya'],
      { errorMap: () => ({ message: "Jenis usaha wajib dipilih." }) }
    ),
    businessTypeOther: z.string().optional(),
    salesChannels: z.array(z.string()).min(1, "Pilih minimal satu tempat jualan."),

    // Step 2: Penjualan & Uang
    weeklySalesCondition: z.enum(['rame', 'biasa', 'sepi', 'tidak_yakin'], {
      errorMap: () => ({ message: "Kondisi jualan wajib dipilih." }),
    }),
    weeklyRevenue: z.number({
      required_error: "Omzet minggu ini wajib diisi.",
      invalid_type_error: "Omzet minggu ini wajib diisi.",
    }).min(0, "Omzet tidak boleh kurang dari 0."),
    weeklyCost: z.number({
      required_error: "Biaya minggu ini wajib diisi.",
      invalid_type_error: "Biaya minggu ini wajib diisi.",
    }).min(0, "Biaya tidak boleh kurang dari 0."),
    moneySeparation: z.enum(['terpisah', 'kadang', 'sering', 'tidak_tahu'], {
      errorMap: () => ({ message: "Status pemisahan uang wajib dipilih." }),
    }),

    // Step 3: Stok & Produk
    bestSellingProduct: z.string().trim().min(2, "Produk paling laku minimal 2 karakter.").regex(/[a-zA-Z]/, "Nama produk harus mengandung huruf."),
    slowMovingStock: z.enum(['tidak_ada', 'sedikit', 'banyak', 'tidak_tahu'], {
      errorMap: () => ({ message: "Status stok susah laku wajib dipilih." }),
    }),
    slowMovingProduct: z.string().optional(),

    // Step 4: Pelanggan & Promo
    complaintLevel: z.enum(['tidak_ada', 'sedikit', 'banyak', 'tidak_tahu'], {
      errorMap: () => ({ message: "Tingkat komplain wajib dipilih." }),
    }),
    repeatCustomer: z.enum(['sering', 'kadang', 'jarang', 'tidak_tahu'], {
      errorMap: () => ({ message: "Status pelanggan lama wajib dipilih." }),
    }),
    promoUsage: z.enum(['tidak', 'sedikit', 'sering', 'tidak_tahu'], {
      errorMap: () => ({ message: "Penggunaan promo wajib dipilih." }),
    }),

    // Step 5: Masalah Utama
    mainProblem: z.enum([
      'uang', 'stok', 'pelanggan', 'jualan_sepi', 
      'promo', 'catatan', 'bingung', 'lainnya'
    ], {
      errorMap: () => ({ message: "Pilih satu masalah utama yang paling terasa." }),
    }),
    mainProblemOther: z.string().optional(),
    problemNote: z.string().max(500, "Cerita masalah maksimal 500 karakter.").optional(),
  });

export const checkupInputSchema = baseCheckupInputSchema.superRefine((data, ctx) => {
    // Conditional: businessTypeOther wajib jika businessType === "lainnya"
    if (data.businessType === 'lainnya') {
      const val = data.businessTypeOther?.trim() || "";
      if (val.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: val.length === 0 ? "Jenis usaha lainnya wajib diisi." : "Jenis usaha minimal 2 karakter.",
          path: ['businessTypeOther'],
        });
      } else if (!/[a-zA-Z]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Jenis usaha harus mengandung huruf.",
          path: ['businessTypeOther'],
        });
      }
    }

    // Conditional: mainProblemOther wajib jika mainProblem === "lainnya"
    if (data.mainProblem === 'lainnya') {
      const val = data.mainProblemOther?.trim() || "";
      if (val.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: val.length === 0 ? "Masalah lainnya wajib diisi." : "Masalah lainnya minimal 2 karakter.",
          path: ['mainProblemOther'],
        });
      } else if (!/[a-zA-Z]/.test(val)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: "Masalah lainnya harus mengandung huruf.",
          path: ['mainProblemOther'],
        });
      }
    }
  });

export type CheckupInput = z.infer<typeof checkupInputSchema>;
export type PartialCheckupInput = Partial<CheckupInput>;

// Partial schema for draft validation (no required fields)
export const partialCheckupInputSchema = baseCheckupInputSchema.partial();
