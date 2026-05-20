import { forwardRef } from 'react';
import type {
  CheckupInput,
  RecoveryNarrative,
  RecoveryPlan,
  ScoringResult,
} from '@warasusaha/shared';
import {
  DEFAULT_WEEKLY_STRATEGY,
  FALLBACK_RECOVERY_TIPS,
  RECOVERY_CARD_SIZE,
  formatRecoveryDate,
  getRecoveryAreaLabel,
  truncateRecoveryText,
} from '../utils/recoveryDownloadLabels';

type RecoveryDownloadCardProps = {
  checkupId?: string | null;
  submittedAt?: string | null;
  input: CheckupInput;
  scoringResult: ScoringResult;
  recoveryPlan: RecoveryPlan;
  recoveryNarrative?: RecoveryNarrative | null;
};

export const RecoveryDownloadCard = forwardRef<HTMLDivElement, RecoveryDownloadCardProps>(
  ({ submittedAt, input, scoringResult, recoveryPlan, recoveryNarrative }, ref) => {
    const focusAreaLabel = getRecoveryAreaLabel(recoveryPlan.primaryFocusAreaKey);
    const opening = truncateRecoveryText(
      recoveryNarrative?.opening ?? recoveryPlan.description,
      230,
    );
    const weeklyStrategy = truncateRecoveryText(
      recoveryNarrative?.weeklyStrategy ?? DEFAULT_WEEKLY_STRATEGY,
      220,
    );
    const tips = (
      recoveryNarrative?.personalTips?.length
        ? recoveryNarrative.personalTips
        : FALLBACK_RECOVERY_TIPS[recoveryPlan.primaryFocusAreaKey]
    )
      .slice(0, 3)
      .map((tip) => truncateRecoveryText(tip, 118));
    const statusCopy =
      scoringResult.status === 'sehat'
        ? 'Berdasarkan hasil scan, kondisi usaha cukup sehat untuk dirapikan bertahap.'
        : `Berdasarkan hasil scan, area ${focusAreaLabel} jadi fokus paling dekat minggu ini.`;

    return (
      <div
        ref={ref}
        style={{
          width: RECOVERY_CARD_SIZE.width,
          height: RECOVERY_CARD_SIZE.height,
          background:
            'linear-gradient(rgba(4,120,87,0.022) 1px, transparent 1px), linear-gradient(90deg, rgba(4,120,87,0.022) 1px, transparent 1px), linear-gradient(180deg, #F8FAFC 0%, #F6FAF8 100%)',
          backgroundSize: '54px 54px, 54px 54px, auto',
          color: '#0F172A',
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          overflow: 'hidden',
          padding: 64,
        }}
        aria-label="Kartu rencana pulih WarasUsaha"
      >
        <div
          style={{
            display: 'flex',
            height: '100%',
            flexDirection: 'column',
            border: '1px solid #DDE7E3',
            borderRadius: 40,
            background: '#FFFFFF',
            padding: '52px 56px',
            boxShadow: '0 24px 76px rgba(15,23,42,0.06)',
          }}
        >
          <header
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 40,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  display: 'grid',
                  width: 56,
                  height: 56,
                  placeItems: 'center',
                  borderRadius: 18,
                  background: '#F0FDF4',
                  border: '1px solid #DCFCE7',
                  color: '#047857',
                  fontSize: 27,
                  fontWeight: 800,
                }}
              >
                W
              </div>
              <div>
                <p style={{ margin: 0, fontSize: 34, fontWeight: 800, lineHeight: 1 }}>
                  WarasUsaha
                </p>
                <p
                  style={{
                    margin: '8px 0 0',
                    color: '#64748B',
                    fontSize: 18,
                    fontWeight: 600,
                  }}
                >
                  Rencana Pulih Usaha
                </p>
                <p
                  style={{
                    margin: '16px 0 0',
                    color: '#0F172A',
                    fontSize: 26,
                    fontWeight: 750,
                    lineHeight: 1.15,
                    maxWidth: 520,
                  }}
                >
                  {input.businessName || 'Usaha kamu'}
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'right', paddingTop: 4 }}>
              <p style={{ margin: 0, color: '#64748B', fontSize: 16, fontWeight: 600 }}>
                Tanggal scan
              </p>
              <p style={{ margin: '8px 0 0', color: '#0F172A', fontSize: 21, fontWeight: 700 }}>
                {formatRecoveryDate(submittedAt)}
              </p>
            </div>
          </header>

          <div style={{ height: 1, margin: '34px 0', background: '#E2E8F0' }} />

          <main style={{ display: 'flex', flex: 1, flexDirection: 'column' }}>
            <section
              style={{
                border: '1px solid #BBF7D0',
                borderRadius: 32,
                background: '#F0FDF4',
                padding: '38px 42px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 24,
                }}
              >
                <p style={{ margin: 0, color: '#047857', fontSize: 18, fontWeight: 750 }}>
                  Fokus Minggu Ini
                </p>
              </div>

              <h1
                style={{
                  margin: '18px 0 0',
                  color: '#0F172A',
                  fontSize: 56,
                  fontWeight: 800,
                  lineHeight: 1,
                  letterSpacing: 0,
                }}
              >
                {focusAreaLabel}
              </h1>

              <p
                style={{
                  margin: '18px 0 0',
                  color: '#0F172A',
                  fontSize: 29,
                  fontWeight: 750,
                  lineHeight: 1.2,
                }}
              >
                {truncateRecoveryText(recoveryPlan.title, 105)}
              </p>

              <p
                style={{
                  margin: '18px 0 0',
                  color: '#334155',
                  fontSize: 22,
                  fontWeight: 500,
                  lineHeight: 1.42,
                }}
              >
                {opening}
              </p>

              <div
                style={{
                  height: 1,
                  margin: '28px 0 22px',
                  background: '#BBF7D0',
                }}
              />

              <p style={{ margin: 0, color: '#047857', fontSize: 18, fontWeight: 750 }}>
                Strategi minggu ini
              </p>
              <p
                style={{
                  margin: '10px 0 0',
                  color: '#334155',
                  fontSize: 21,
                  fontWeight: 500,
                  lineHeight: 1.4,
                }}
              >
                {weeklyStrategy}
              </p>
              <p
                style={{
                  margin: '16px 0 0',
                  color: '#64748B',
                  fontSize: 17,
                  fontWeight: 600,
                  lineHeight: 1.32,
                }}
              >
                {statusCopy}
              </p>
            </section>

            <section style={{ marginTop: 40 }}>
              <p style={{ margin: '0 0 18px', color: '#0F172A', fontSize: 27, fontWeight: 750 }}>
                Langkah 7 Hari
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 16 }}>
                {recoveryPlan.days.slice(0, 7).map((day) => (
                  <div
                    key={day.day}
                    style={{
                      display: 'flex',
                      gridColumn: day.day === 7 ? '1 / -1' : undefined,
                      height: 116,
                      alignItems: 'center',
                      gap: 18,
                      borderRadius: 24,
                      border: '1px solid #E2E8F0',
                      background: '#F8FAFC',
                      padding: '18px 20px',
                    }}
                  >
                    <span
                      style={{
                        display: 'grid',
                        width: 58,
                        height: 50,
                        flex: '0 0 auto',
                        placeItems: 'center',
                        borderRadius: 16,
                        background: '#FFFFFF',
                        border: '1px solid #DCFCE7',
                        color: '#047857',
                        fontSize: 15,
                        fontWeight: 800,
                      }}
                    >
                      H{day.day}
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <p
                        style={{
                          margin: 0,
                          color: '#0F172A',
                          fontSize: 20,
                          fontWeight: 700,
                          lineHeight: 1.24,
                        }}
                      >
                        {truncateRecoveryText(day.title, day.day === 7 ? 106 : 58)}
                      </p>
                      <p
                        style={{
                          margin: '8px 0 0',
                          color: '#64748B',
                          fontSize: 14,
                          fontWeight: 600,
                        }}
                      >
                        {day.estimatedTime}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section style={{ marginTop: 38 }}>
              <p style={{ margin: '0 0 18px', color: '#0F172A', fontSize: 27, fontWeight: 750 }}>
                Tips Ringan
              </p>
              <div
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                  alignItems: 'stretch',
                  gap: 16,
                }}
              >
                {tips.map((tip, index) => (
                  <div
                    key={`${tip}-${index}`}
                    style={{
                      display: 'flex',
                      height: 178,
                      minHeight: 178,
                      flexDirection: 'column',
                      alignItems: 'flex-start',
                      justifyContent: 'flex-start',
                      overflow: 'hidden',
                      borderRadius: 24,
                      border: '1px solid #DDE7E3',
                      background: '#F6FEF9',
                      padding: '22px',
                    }}
                  >
                    <p
                      style={{
                        margin: 0,
                        color: '#10B981',
                        fontSize: 15,
                        fontWeight: 800,
                        lineHeight: 1,
                      }}
                    >
                      0{index + 1}
                    </p>
                    <p
                      style={{
                        display: '-webkit-box',
                        WebkitBoxOrient: 'vertical',
                        WebkitLineClamp: 4,
                        margin: '13px 0 0',
                        maxWidth: '100%',
                        overflow: 'hidden',
                        color: '#334155',
                        fontSize: 17,
                        fontWeight: 600,
                        lineHeight: 1.28,
                        overflowWrap: 'anywhere',
                        textOverflow: 'ellipsis',
                        wordBreak: 'break-word',
                      }}
                    >
                      {tip}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </main>
        </div>
      </div>
    );
  },
);

RecoveryDownloadCard.displayName = 'RecoveryDownloadCard';
