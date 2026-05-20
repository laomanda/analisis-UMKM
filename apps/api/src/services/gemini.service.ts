import { GoogleGenAI, Type, type Schema } from '@google/genai';
import {
  AREA_LABELS,
  aiDiagnosisSchema,
  recoveryNarrativeSchema,
  type AiDiagnosis,
  type AreaKey,
  type CheckupInput,
  type RecoveryNarrative,
  type RecoveryPlan,
  type ScoringResult,
} from '@warasusaha/shared';
import { env } from '../config/env';

const GEMINI_TIMEOUT_MS = 10_000;
const LOG_PREFIX = '[geminiDiagnosis]';

const areaKeyResponseSchema: Schema = {
  type: Type.STRING,
  format: 'enum',
  enum: ['money', 'stock', 'customer', 'dailySales', 'promo'],
  description: 'Kunci area yang sudah dihitung oleh rule-based scoring.',
};

const aiDiagnosisResponseSchema: Schema = {
  type: Type.OBJECT,
  description: 'Diagnosis ringkas hasil check-up UMKM WarasUsaha.',
  properties: {
    summary: {
      type: Type.STRING,
      description: 'Ringkasan kondisi usaha dalam 1-2 kalimat Bahasa Indonesia.',
    },
    mainInsight: {
      type: Type.STRING,
      description: 'Insight utama dari hasil scan dalam bahasa UMKM yang sederhana.',
    },
    leakExplanations: {
      type: Type.ARRAY,
      minItems: '1',
      maxItems: '3',
      description: 'Penjelasan untuk 1-3 area yang ada di leakAreaKeys.',
      items: {
        type: Type.OBJECT,
        properties: {
          areaKey: areaKeyResponseSchema,
          title: {
            type: Type.STRING,
            description: 'Judul pendek area bocor.',
          },
          explanation: {
            type: Type.STRING,
            description: 'Penjelasan praktis maksimal 2 kalimat.',
          },
          practicalHint: {
            type: Type.STRING,
            description: 'Saran kecil yang mudah dilakukan.',
          },
        },
        required: ['areaKey', 'title', 'explanation', 'practicalHint'],
        propertyOrdering: ['areaKey', 'title', 'explanation', 'practicalHint'],
      },
    },
    recommendedFocus: {
      type: Type.OBJECT,
      description: 'Fokus perbaikan pertama yang wajib memakai primaryLeakKey.',
      properties: {
        areaKey: areaKeyResponseSchema,
        title: {
          type: Type.STRING,
          description: 'Judul fokus perbaikan pertama.',
        },
        reason: {
          type: Type.STRING,
          description: 'Alasan fokus ini diprioritaskan berdasarkan skor yang diberikan.',
        },
        firstAction: {
          type: Type.STRING,
          description: 'Langkah pertama yang kecil dan realistis.',
        },
      },
      required: ['areaKey', 'title', 'reason', 'firstAction'],
      propertyOrdering: ['areaKey', 'title', 'reason', 'firstAction'],
    },
    cautionNote: {
      type: Type.STRING,
      description: 'Catatan bahwa hasil ini panduan awal, bukan penilaian mutlak.',
    },
  },
  required: ['summary', 'mainInsight', 'leakExplanations', 'recommendedFocus', 'cautionNote'],
  propertyOrdering: [
    'summary',
    'mainInsight',
    'leakExplanations',
    'recommendedFocus',
    'cautionNote',
  ],
};

const recoveryNarrativeResponseSchema: Schema = {
  type: Type.OBJECT,
  description: 'Narasi pendamping untuk recovery plan 7 hari WarasUsaha.',
  properties: {
    opening: {
      type: Type.STRING,
      description: 'Narasi pembuka recovery plan dalam Bahasa Indonesia sederhana.',
    },
    whyThisFocus: {
      type: Type.STRING,
      description: 'Alasan area fokus utama dipilih berdasarkan recoveryPlan.primaryFocusAreaKey.',
    },
    weeklyStrategy: {
      type: Type.STRING,
      description: 'Strategi besar menjalankan rencana 7 hari tanpa mengubah isi hariannya.',
    },
    personalTips: {
      type: Type.ARRAY,
      minItems: '2',
      maxItems: '4',
      description: 'Dua sampai empat tips ringan yang relevan dengan fokus utama.',
      items: {
        type: Type.STRING,
        description: 'Tips kecil, praktis, dan realistis.',
      },
    },
    encouragement: {
      type: Type.STRING,
      description: 'Kalimat penyemangat realistis untuk menjalankan rencana.',
    },
    cautionNote: {
      type: Type.STRING,
      description: 'Catatan bahwa rencana ini panduan awal, bukan jaminan hasil tertentu.',
    },
  },
  required: [
    'opening',
    'whyThisFocus',
    'weeklyStrategy',
    'personalTips',
    'encouragement',
    'cautionNote',
  ],
  propertyOrdering: [
    'opening',
    'whyThisFocus',
    'weeklyStrategy',
    'personalTips',
    'encouragement',
    'cautionNote',
  ],
};

function logGeminiDebug(details: Record<string, unknown>): void {
  console.warn(LOG_PREFIX, JSON.stringify(details));
}

function getErrorLogDetails(error: unknown): { errorName: string; errorMessage: string } {
  const truncateMessage = (message: string): string => {
    const normalized = message.replace(/\s+/g, ' ').trim();
    return normalized.length > 240 ? `${normalized.slice(0, 237)}...` : normalized;
  };

  if (error instanceof Error) {
    return {
      errorName: error.name,
      errorMessage: truncateMessage(error.message),
    };
  }

  return {
    errorName: 'UnknownError',
    errorMessage: truncateMessage(String(error)),
  };
}

async function withTimeout<T>(promise: Promise<T>, timeoutMs: number): Promise<T> {
  let timeoutId: ReturnType<typeof setTimeout> | undefined;
  const timeoutPromise = new Promise<never>((_, reject) => {
    timeoutId = setTimeout(() => reject(new Error('Gemini timeout')), timeoutMs);
  });

  try {
    return await Promise.race([promise, timeoutPromise]);
  } finally {
    if (timeoutId !== undefined) {
      clearTimeout(timeoutId);
    }
  }
}

const STATUS_SUMMARIES: Record<ScoringResult['status'], string> = {
  sehat:
    'Usaha kamu terlihat cukup sehat. Tetap pantau area yang mulai melemah agar kondisi tetap stabil.',
  waspada:
    'Usaha kamu masih berjalan, tapi ada beberapa bagian yang perlu dirapikan agar tidak bocor pelan-pelan.',
  kritis:
    'Ada beberapa sinyal penting yang perlu segera diperhatikan. Mulai dari area yang paling lemah dulu.',
  bahaya:
    'Kondisi usaha perlu perhatian serius. Mulai dari langkah kecil yang paling aman dan mudah dijalankan.',
};

const AREA_INSIGHTS: Record<
  AreaKey,
  { title: string; explanation: string; practicalHint: string; firstAction: string }
> = {
  money: {
    title: 'Uang usaha perlu dirapikan',
    explanation:
      'Bagian uang menjadi titik yang perlu dijaga karena omzet, biaya, dan sisa untung harus terlihat jelas.',
    practicalHint: 'Pisahkan catatan uang usaha dan uang pribadi mulai dari transaksi berikutnya.',
    firstAction: 'Catat omzet, biaya, dan sisa uang setiap hari selama 7 hari.',
  },
  stock: {
    title: 'Stok perlu lebih dipantau',
    explanation:
      'Ada tanda modal bisa tertahan di stok yang lambat laku atau produk yang belum cukup jelas perputarannya.',
    practicalHint: 'Pisahkan produk cepat laku dan lambat laku supaya keputusan belanja stok lebih mudah.',
    firstAction: 'Tulis tiga produk paling laku dan tiga produk paling lama habis minggu ini.',
  },
  customer: {
    title: 'Pelanggan perlu dijaga lagi',
    explanation:
      'Area pelanggan perlu diperhatikan agar komplain tidak berulang dan pembeli lama tetap kembali.',
    practicalHint: 'Cari pola dari komplain kecil dan tanyakan alasan pembeli lama jarang kembali.',
    firstAction: 'Catat komplain atau masukan pelanggan yang paling sering muncul minggu ini.',
  },
  dailySales: {
    title: 'Jualan harian perlu dibaca lebih jelas',
    explanation:
      'Kondisi ramai atau sepi perlu dipantau agar kamu tahu hari dan channel mana yang paling membantu jualan.',
    practicalHint: 'Bandingkan penjualan per hari dan channel supaya pola ramai lebih mudah terlihat.',
    firstAction: 'Catat jumlah transaksi harian dan dari mana pembeli datang selama 7 hari.',
  },
  promo: {
    title: 'Promo perlu dihitung ulang',
    explanation:
      'Promo bisa membantu menarik pembeli, tapi perlu dijaga agar ramai pembeli tetap menyisakan untung.',
    practicalHint: 'Hitung biaya promo dan sisa untung sebelum mengulang promo yang sama.',
    firstAction: 'Pilih satu promo kecil dan tentukan batas diskon yang masih menyisakan untung.',
  },
};

const RECOVERY_NARRATIVE_FALLBACKS: Record<
  AreaKey,
  Omit<RecoveryNarrative, 'generatedBy'>
> = {
  money: {
    opening:
      'Rencana ini membantu kamu membaca aliran uang usaha dengan lebih jelas, mulai dari catatan sederhana dulu.',
    whyThisFocus:
      'Area uang menjadi fokus karena sisa untung dan biaya perlu terlihat agar keputusan harian lebih aman.',
    weeklyStrategy:
      'Selama 7 hari, fokusnya adalah mencatat uang masuk, uang keluar, dan melihat biaya yang paling sering menggerus untung.',
    personalTips: [
      'Mulai dari catatan harian sederhana, tidak perlu laporan rumit.',
      'Pisahkan uang usaha dan uang pribadi meski sementara memakai amplop atau rekening berbeda.',
      'Cek ulang harga produk yang paling sering terjual.',
    ],
    encouragement:
      'Mulai kecil saja. Yang penting kamu jadi lebih tahu uang usaha bergerak ke mana.',
    cautionNote:
      'Rencana ini adalah panduan awal berdasarkan jawaban kamu, bukan jaminan hasil tertentu.',
  },
  stock: {
    opening:
      'Rencana ini membantu kamu melihat stok mana yang cepat bergerak dan mana yang menahan modal terlalu lama.',
    whyThisFocus:
      'Area stok menjadi fokus karena produk yang lambat laku bisa membuat modal tertahan dan ruang jualan terasa berat.',
    weeklyStrategy:
      'Selama 7 hari, fokusnya adalah memilah stok, mengutamakan produk laku, dan menggerakkan produk yang lama diam.',
    personalTips: [
      'Pisahkan produk cepat laku dan lambat laku di catatan sederhana.',
      'Tahan dulu restock produk yang belum terbukti bergerak.',
      'Coba bundling ringan sebelum memberi diskon besar.',
    ],
    encouragement:
      'Tidak perlu langsung beres semua. Satu produk yang mulai bergerak sudah jadi kemajuan.',
    cautionNote:
      'Rencana ini adalah panduan awal berdasarkan jawaban kamu, bukan jaminan hasil tertentu.',
  },
  customer: {
    opening:
      'Rencana ini membantu kamu menjaga pelanggan lama dan membaca masukan pelanggan dengan lebih tenang.',
    whyThisFocus:
      'Area pelanggan menjadi fokus karena pembeli yang kembali dan komplain yang ditangani baik bisa membantu usaha lebih stabil.',
    weeklyStrategy:
      'Selama 7 hari, fokusnya adalah mencatat komplain, menyapa pelanggan lama, dan memperbaiki satu pengalaman kecil.',
    personalTips: [
      'Tanyakan satu feedback ringan setelah pembeli menerima pesanan.',
      'Balas komplain dengan cepat dan singkat dulu sebelum menjelaskan panjang.',
      'Simpan nama pelanggan yang sering beli agar mudah difollow-up.',
    ],
    encouragement:
      'Hubungan pelanggan dibangun pelan-pelan. Respons kecil yang konsisten bisa terasa besar.',
    cautionNote:
      'Rencana ini adalah panduan awal berdasarkan jawaban kamu, bukan jaminan hasil tertentu.',
  },
  dailySales: {
    opening:
      'Rencana ini membantu kamu membaca pola jualan harian supaya tidak hanya menebak kapan usaha sedang ramai atau sepi.',
    whyThisFocus:
      'Area jualan harian menjadi fokus karena pola waktu dan channel jualan perlu terlihat agar energi jualan tidak terbuang.',
    weeklyStrategy:
      'Selama 7 hari, fokusnya adalah mencatat jam pesanan, channel yang aktif, dan mengulang hal yang terbukti membawa pembeli.',
    personalTips: [
      'Catat waktu pesanan masuk dengan pembagian sederhana: pagi, siang, sore, malam.',
      'Fokus dulu ke channel yang paling sering menghasilkan pesanan.',
      'Ulangi posting atau penawaran di jam yang mulai terlihat ramai.',
    ],
    encouragement:
      'Data kecil dari jualan harian bisa membantu kamu mengambil keputusan dengan lebih tenang.',
    cautionNote:
      'Rencana ini adalah panduan awal berdasarkan jawaban kamu, bukan jaminan hasil tertentu.',
  },
  promo: {
    opening:
      'Rencana ini membantu kamu memakai promo dengan lebih sehat, supaya ramai pembeli tetap menyisakan untung.',
    whyThisFocus:
      'Area promo menjadi fokus karena promo yang terlalu sering atau kurang dihitung bisa membuat untung menipis.',
    weeklyStrategy:
      'Selama 7 hari, fokusnya adalah mencatat promo, menghitung margin, menghentikan promo rugi, dan mencoba promo yang lebih aman.',
    personalTips: [
      'Hitung biaya produk sebelum menentukan diskon.',
      'Pilih produk dengan margin aman untuk promo pertama.',
      'Tanya pembeli dari mana mereka tahu promo agar kamu tahu channel yang efektif.',
    ],
    encouragement:
      'Promo tidak harus besar. Promo kecil yang dihitung bisa lebih sehat untuk usaha.',
    cautionNote:
      'Rencana ini adalah panduan awal berdasarkan jawaban kamu, bukan jaminan hasil tertentu.',
  },
};

function getAreaLabel(areaKey: AreaKey): string {
  return AREA_LABELS[areaKey] ?? areaKey;
}

function buildMainInsight(primaryLeakKey: AreaKey): string {
  const label = getAreaLabel(primaryLeakKey);
  return `Fokus paling dekat adalah area ${label}. Kalau area ini mulai rapi, keputusan harian biasanya jadi lebih ringan.`;
}

export function buildFallbackDiagnosis(
  _input: CheckupInput,
  scoringResult: ScoringResult
): AiDiagnosis {
  const leakAreaKeys = scoringResult.leakAreaKeys.slice(0, 3);
  const primaryLeakKey = scoringResult.primaryLeakKey;
  const primaryInsight = AREA_INSIGHTS[primaryLeakKey];

  return {
    summary: STATUS_SUMMARIES[scoringResult.status],
    mainInsight: buildMainInsight(primaryLeakKey),
    leakExplanations: leakAreaKeys.map((areaKey) => {
      const insight = AREA_INSIGHTS[areaKey];
      return {
        areaKey,
        title: insight.title,
        explanation: insight.explanation,
        practicalHint: insight.practicalHint,
      };
    }),
    recommendedFocus: {
      areaKey: primaryLeakKey,
      title: `Mulai dari ${getAreaLabel(primaryLeakKey)}`,
      reason: `Area ${getAreaLabel(primaryLeakKey)} menjadi titik bocor utama dari hasil check-up ini.`,
      firstAction: primaryInsight.firstAction,
    },
    cautionNote: 'Hasil ini adalah panduan awal berdasarkan jawaban kamu, bukan penilaian mutlak.',
    generatedBy: 'fallback',
  };
}

function createGeminiPrompt(input: CheckupInput, scoringResult: ScoringResult): string {
  const payload = {
    input: {
      businessName: input.businessName,
      businessType: input.businessType,
      salesChannels: input.salesChannels,
      weeklySalesCondition: input.weeklySalesCondition,
      weeklyRevenue: input.weeklyRevenue,
      weeklyCost: input.weeklyCost,
      moneySeparation: input.moneySeparation,
      bestSellingProduct: input.bestSellingProduct,
      slowMovingStock: input.slowMovingStock,
      complaintLevel: input.complaintLevel,
      repeatCustomer: input.repeatCustomer,
      promoUsage: input.promoUsage,
      mainProblem: input.mainProblem,
      problemNote: input.problemNote,
    },
    scoringResult: {
      totalScore: scoringResult.totalScore,
      status: scoringResult.status,
      areas: scoringResult.areas.map((area) => ({
        key: area.key,
        label: area.label,
        percentage: area.percentage,
        status: area.status,
      })),
      leakAreaKeys: scoringResult.leakAreaKeys,
      primaryLeakKey: scoringResult.primaryLeakKey,
    },
    areaLabels: AREA_LABELS,
  };

  return [
    'Jelaskan hasil check-up UMKM WarasUsaha dalam Bahasa Indonesia sederhana dan praktis.',
    'Jangan menghitung skor baru. Jangan mengubah status, primaryLeakKey, atau leakAreaKeys.',
    `recommendedFocus.areaKey wajib sama dengan primaryLeakKey: ${scoringResult.primaryLeakKey}.`,
    `leakExplanations hanya boleh memakai areaKey dari leakAreaKeys: ${scoringResult.leakAreaKeys
      .slice(0, 3)
      .join(', ')}.`,
    'Gunakan maksimal 2 kalimat untuk field panjang. Jangan pakai markdown.',
    'Gunakan data input dan scoringResult berikut.',
    JSON.stringify(payload),
  ].join('\n\n');
}

function createRecoveryNarrativePrompt(args: {
  input: CheckupInput;
  scoringResult: ScoringResult;
  aiDiagnosis: AiDiagnosis;
  recoveryPlan: RecoveryPlan;
}): string {
  const payload = {
    input: {
      businessName: args.input.businessName,
      businessType: args.input.businessType,
      weeklySalesCondition: args.input.weeklySalesCondition,
      weeklyRevenue: args.input.weeklyRevenue,
      weeklyCost: args.input.weeklyCost,
      moneySeparation: args.input.moneySeparation,
      bestSellingProduct: args.input.bestSellingProduct,
      slowMovingStock: args.input.slowMovingStock,
      complaintLevel: args.input.complaintLevel,
      repeatCustomer: args.input.repeatCustomer,
      promoUsage: args.input.promoUsage,
      mainProblem: args.input.mainProblem,
      problemNote: args.input.problemNote,
    },
    scoringResult: {
      totalScore: args.scoringResult.totalScore,
      status: args.scoringResult.status,
      primaryLeakKey: args.scoringResult.primaryLeakKey,
      leakAreaKeys: args.scoringResult.leakAreaKeys,
      areas: args.scoringResult.areas.map((area) => ({
        key: area.key,
        label: area.label,
        percentage: area.percentage,
        status: area.status,
      })),
    },
    aiDiagnosis: {
      summary: args.aiDiagnosis.summary,
      mainInsight: args.aiDiagnosis.mainInsight,
      recommendedFocus: args.aiDiagnosis.recommendedFocus,
    },
    recoveryPlan: args.recoveryPlan,
    areaLabels: AREA_LABELS,
  };

  return [
    'Buat narasi pendamping untuk recoveryPlan 7 hari WarasUsaha.',
    'Jangan mengubah daftar hari, actionItems, estimatedTime, skor, status, primaryLeakKey, atau area fokus.',
    `whyThisFocus harus sesuai primaryFocusAreaKey: ${args.recoveryPlan.primaryFocusAreaKey}.`,
    'personalTips harus ringan, realistis, dan relevan dengan primaryFocusAreaKey.',
    'Gunakan Bahasa Indonesia sederhana. Gunakan kata usaha, untung, stok, dan pelanggan.',
    'Jangan janji hasil pasti dan jangan menyebut AI berlebihan.',
    JSON.stringify(payload),
  ].join('\n\n');
}

function extractJsonObject(text: string): unknown {
  const trimmed = text.trim();
  const withoutFence = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();

  try {
    return JSON.parse(withoutFence);
  } catch {
    const firstBrace = withoutFence.indexOf('{');
    const lastBrace = withoutFence.lastIndexOf('}');

    if (firstBrace < 0 || lastBrace <= firstBrace) {
      throw new Error('Gemini response did not contain JSON.');
    }

    return JSON.parse(withoutFence.slice(firstBrace, lastBrace + 1));
  }
}

function isDiagnosisAlignedWithScoring(
  diagnosis: AiDiagnosis,
  scoringResult: ScoringResult
): boolean {
  const allowedLeakKeys = new Set(scoringResult.leakAreaKeys.slice(0, 3));

  return (
    diagnosis.recommendedFocus.areaKey === scoringResult.primaryLeakKey &&
    diagnosis.leakExplanations.every((item) => allowedLeakKeys.has(item.areaKey))
  );
}

export async function generateAiDiagnosis(args: {
  input: CheckupInput;
  scoringResult: ScoringResult;
}): Promise<AiDiagnosis> {
  const fallbackDiagnosis = buildFallbackDiagnosis(args.input, args.scoringResult);
  const hasGeminiKey = Boolean(env.GEMINI_API_KEY);

  logGeminiDebug({
    event: 'START',
    hasGeminiKey,
    geminiModel: env.GEMINI_MODEL,
  });

  if (!hasGeminiKey) {
    logGeminiDebug({
      fallbackReason: 'MISSING_GEMINI_API_KEY',
      generatedBy: 'fallback',
    });
    return fallbackDiagnosis;
  }

  let responseText = '';

  try {
    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
    const response = await withTimeout(
      ai.models.generateContent({
        model: env.GEMINI_MODEL,
        contents: createGeminiPrompt(args.input, args.scoringResult),
        config: {
          systemInstruction:
            'Kamu adalah asisten analisis usaha untuk WarasUsaha. Tugasmu menjelaskan hasil check-up UMKM dalam Bahasa Indonesia yang sederhana, praktis, dan tidak menggurui. Output harus JSON valid saja.',
          responseMimeType: 'application/json',
          responseSchema: aiDiagnosisResponseSchema,
          thinkingConfig: {
            thinkingBudget: 0,
          },
          temperature: 0.2,
          maxOutputTokens: 900,
        },
      }),
      GEMINI_TIMEOUT_MS
    );

    responseText = response.text ?? '';
  } catch (error) {
    logGeminiDebug({
      fallbackReason: 'GEMINI_CALL_FAILED',
      generatedBy: 'fallback',
      ...getErrorLogDetails(error),
    });
    return fallbackDiagnosis;
  }

  let parsedJson: unknown;
  try {
    parsedJson = extractJsonObject(responseText);
  } catch (error) {
    logGeminiDebug({
      fallbackReason: 'JSON_PARSE_FAILED',
      generatedBy: 'fallback',
      responseTextLength: responseText.length,
      ...getErrorLogDetails(error),
    });
    return fallbackDiagnosis;
  }

  const validationResult = aiDiagnosisSchema.safeParse({
    ...(typeof parsedJson === 'object' && parsedJson !== null ? parsedJson : {}),
    generatedBy: 'gemini',
  });

  if (!validationResult.success) {
    logGeminiDebug({
      fallbackReason: 'SCHEMA_VALIDATION_FAILED',
      generatedBy: 'fallback',
      issuePaths: validationResult.error.issues.slice(0, 6).map((issue) => issue.path.join('.')),
    });
    return fallbackDiagnosis;
  }

  if (!isDiagnosisAlignedWithScoring(validationResult.data, args.scoringResult)) {
    logGeminiDebug({
      fallbackReason: 'ALIGNMENT_FAILED',
      generatedBy: 'fallback',
      expectedPrimaryLeakKey: args.scoringResult.primaryLeakKey,
      expectedLeakAreaKeys: args.scoringResult.leakAreaKeys.slice(0, 3),
      generatedFocus: validationResult.data.recommendedFocus.areaKey,
      generatedLeakKeys: validationResult.data.leakExplanations.map((item) => item.areaKey),
    });
    return fallbackDiagnosis;
  }

  logGeminiDebug({
    generatedBy: 'gemini',
    geminiModel: env.GEMINI_MODEL,
  });

  return validationResult.data;
}

export function buildFallbackRecoveryNarrative(args: {
  recoveryPlan: RecoveryPlan;
}): RecoveryNarrative {
  const fallback = RECOVERY_NARRATIVE_FALLBACKS[args.recoveryPlan.primaryFocusAreaKey];

  return {
    ...fallback,
    generatedBy: 'fallback',
  };
}

export async function generateRecoveryNarrative(args: {
  input: CheckupInput;
  scoringResult: ScoringResult;
  aiDiagnosis: AiDiagnosis;
  recoveryPlan: RecoveryPlan;
}): Promise<RecoveryNarrative> {
  const fallbackNarrative = buildFallbackRecoveryNarrative({ recoveryPlan: args.recoveryPlan });
  const hasGeminiKey = Boolean(env.GEMINI_API_KEY);

  logGeminiDebug({
    event: 'RECOVERY_START',
    hasGeminiKey,
    geminiModel: env.GEMINI_MODEL,
  });

  if (!hasGeminiKey) {
    logGeminiDebug({
      event: 'RECOVERY_FALLBACK',
      fallbackReason: 'MISSING_GEMINI_API_KEY',
      generatedBy: 'fallback',
    });
    return fallbackNarrative;
  }

  let responseText = '';

  try {
    const ai = new GoogleGenAI({ apiKey: env.GEMINI_API_KEY });
    const response = await withTimeout(
      ai.models.generateContent({
        model: env.GEMINI_MODEL,
        contents: createRecoveryNarrativePrompt(args),
        config: {
          systemInstruction:
            'Kamu adalah asisten WarasUsaha untuk membantu UMKM menjalankan rencana pulih 7 hari. Kamu hanya membuat narasi pendamping, bukan mengganti rencana.',
          responseMimeType: 'application/json',
          responseSchema: recoveryNarrativeResponseSchema,
          thinkingConfig: {
            thinkingBudget: 0,
          },
          temperature: 0.25,
          maxOutputTokens: 900,
        },
      }),
      GEMINI_TIMEOUT_MS
    );

    responseText = response.text ?? '';
  } catch (error) {
    logGeminiDebug({
      event: 'RECOVERY_FALLBACK',
      fallbackReason: getErrorLogDetails(error).errorMessage === 'Gemini timeout'
        ? 'GEMINI_TIMEOUT'
        : 'GEMINI_CALL_FAILED',
      generatedBy: 'fallback',
      ...getErrorLogDetails(error),
    });
    return fallbackNarrative;
  }

  let parsedJson: unknown;
  try {
    parsedJson = extractJsonObject(responseText);
  } catch (error) {
    logGeminiDebug({
      event: 'RECOVERY_FALLBACK',
      fallbackReason: 'JSON_PARSE_FAILED',
      generatedBy: 'fallback',
      responseTextLength: responseText.length,
      ...getErrorLogDetails(error),
    });
    return fallbackNarrative;
  }

  const validationResult = recoveryNarrativeSchema.safeParse({
    ...(typeof parsedJson === 'object' && parsedJson !== null ? parsedJson : {}),
    generatedBy: 'gemini',
  });

  if (!validationResult.success) {
    logGeminiDebug({
      event: 'RECOVERY_FALLBACK',
      fallbackReason: 'SCHEMA_VALIDATION_FAILED',
      generatedBy: 'fallback',
      issuePaths: validationResult.error.issues.slice(0, 6).map((issue) => issue.path.join('.')),
    });
    return fallbackNarrative;
  }

  logGeminiDebug({
    event: 'RECOVERY_SUCCESS',
    generatedBy: 'gemini',
    geminiModel: env.GEMINI_MODEL,
  });

  return validationResult.data;
}
