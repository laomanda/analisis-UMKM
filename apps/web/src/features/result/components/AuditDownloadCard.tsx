import { forwardRef } from 'react';
import type { AiDiagnosis, CheckupInput, ScoringResult } from '@warasusaha/shared';
import {
  AUDIT_CARD_SIZE,
  FALLBACK_SUMMARY,
  STATUS_STYLE,
  formatAuditDate,
  getAuditAreaLabel,
  truncateAuditText,
} from '../utils/auditCardLabels';

type AuditDownloadCardProps = {
  checkupId?: string | null;
  submittedAt?: string | null;
  input: CheckupInput;
  scoringResult: ScoringResult;
  aiDiagnosis?: AiDiagnosis | null;
};

export const AuditDownloadCard = forwardRef<HTMLDivElement, AuditDownloadCardProps>(
  ({ checkupId, submittedAt, input, scoringResult, aiDiagnosis }, ref) => {
    const statusStyle = STATUS_STYLE[scoringResult.status];
    const leakAreaKeys = scoringResult.leakAreaKeys.slice(0, 3);
    const focusAreaKey = aiDiagnosis?.recommendedFocus.areaKey ?? scoringResult.primaryLeakKey;
    const focusAreaLabel = getAuditAreaLabel(focusAreaKey);
    const focusAction = truncateAuditText(
      aiDiagnosis?.recommendedFocus.firstAction ??
        'Mulai dari satu langkah kecil yang paling mudah dijalankan hari ini.',
      145,
    );
    const summary = truncateAuditText(
      aiDiagnosis?.summary ?? FALLBACK_SUMMARY[scoringResult.status],
      170,
    );

    return (
      <div
        ref={ref}
        style={{
          width: AUDIT_CARD_SIZE.width,
          height: AUDIT_CARD_SIZE.height,
          background:
            'linear-gradient(rgba(4,120,87,0.028) 1px, transparent 1px), linear-gradient(90deg, rgba(4,120,87,0.028) 1px, transparent 1px), linear-gradient(180deg, #F8FAFC 0%, #F1F5F9 100%)',
          backgroundSize: '48px 48px, 48px 48px, auto',
          color: '#0F172A',
          fontFamily:
            'Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
          overflow: 'hidden',
          padding: 72,
        }}
        aria-label="Kartu hasil audit WarasUsaha"
      >
        <div
          style={{
            display: 'flex',
            height: '100%',
            flexDirection: 'column',
            border: '1px solid #DDE7E3',
            borderRadius: 40,
            background: '#FFFFFF',
            padding: '50px 54px',
            boxShadow: '0 22px 70px rgba(15,23,42,0.055)',
          }}
        >
          <header
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: 32,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  display: 'grid',
                  width: 58,
                  height: 58,
                  placeItems: 'center',
                  borderRadius: 18,
                  background: '#F0FDF4',
                  border: '1px solid #DCFCE7',
                  color: '#047857',
                  fontSize: 28,
                  fontWeight: 800,
                }}
              >
                W
              </div>
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: 38,
                    fontWeight: 800,
                    lineHeight: 1,
                    letterSpacing: 0,
                  }}
                >
                  WarasUsaha
                </p>
                <p
                  style={{
                    margin: '8px 0 0',
                    color: '#64748B',
                    fontSize: 20,
                    fontWeight: 600,
                  }}
                >
                  Audit Snapshot
                </p>
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, color: '#64748B', fontSize: 18, fontWeight: 600 }}>
                Tanggal scan
              </p>
              <p style={{ margin: '7px 0 0', color: '#0F172A', fontSize: 22, fontWeight: 700 }}>
                {formatAuditDate(submittedAt)}
              </p>
            </div>
          </header>

          <div style={{ height: 1, margin: '38px 0 36px', background: '#E2E8F0' }} />

          <main style={{ display: 'flex', flex: 1, flexDirection: 'column' }}>
            <section>
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 32 }}>
                <div style={{ minWidth: 0 }}>
                  <p style={{ margin: 0, color: '#64748B', fontSize: 19, fontWeight: 600 }}>
                    Nama usaha
                  </p>
                  <h1
                    style={{
                      margin: '10px 0 0',
                      color: '#0F172A',
                      fontSize: 50,
                      fontWeight: 800,
                      lineHeight: 1.08,
                      letterSpacing: 0,
                      maxWidth: 620,
                    }}
                  >
                    {input.businessName || 'Usaha kamu'}
                  </h1>
                </div>

                <div
                  style={{
                    flex: '0 0 auto',
                    borderRadius: 999,
                    border: `1px solid ${statusStyle.border}`,
                    background: statusStyle.background,
                    padding: '13px 22px',
                    color: statusStyle.color,
                    fontSize: 22,
                    fontWeight: 750,
                  }}
                >
                  {statusStyle.label}
                </div>
              </div>
            </section>

            <section
              style={{
                display: 'grid',
                gridTemplateColumns: '300px 1fr',
                gap: 28,
                alignItems: 'stretch',
                marginTop: 38,
              }}
            >
              <div
                style={{
                  border: '1px solid #DCFCE7',
                  borderRadius: 30,
                  background: '#F0FDF4',
                  padding: '30px 32px',
                }}
              >
                <p style={{ margin: 0, color: '#047857', fontSize: 20, fontWeight: 650 }}>
                  Skor Usaha
                </p>
                <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 20 }}>
                  <p
                    style={{
                      margin: 0,
                      color: '#047857',
                      fontSize: 138,
                      fontWeight: 800,
                      letterSpacing: -2,
                      lineHeight: 0.86,
                    }}
                  >
                    {scoringResult.totalScore}
                  </p>
                  <p
                    style={{
                      margin: '0 0 12px',
                      color: '#64748B',
                      fontSize: 28,
                      fontWeight: 700,
                    }}
                  >
                    /100
                  </p>
                </div>
              </div>

              <div
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: 30,
                  background: '#FFFFFF',
                  padding: '30px 34px',
                }}
              >
                <p style={{ margin: 0, color: '#64748B', fontSize: 20, fontWeight: 650 }}>
                  Ringkasan audit
                </p>
                <p
                  style={{
                    margin: '18px 0 0',
                    color: '#334155',
                    fontSize: 28,
                    fontWeight: 500,
                    lineHeight: 1.38,
                  }}
                >
                  {summary}
                </p>
              </div>
            </section>

            <section style={{ marginTop: 34 }}>
              <p style={{ margin: '0 0 16px', color: '#0F172A', fontSize: 26, fontWeight: 750 }}>
                3 Titik Bocor Utama
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 16 }}>
                {leakAreaKeys.map((areaKey, index) => (
                  <div
                    key={areaKey}
                    style={{
                      display: 'flex',
                      minHeight: 94,
                      alignItems: 'center',
                      gap: 16,
                      borderRadius: 24,
                      border: '1px solid #E2E8F0',
                      background: '#F8FAFC',
                      padding: '18px 20px',
                    }}
                  >
                    <span
                      style={{
                        display: 'grid',
                        width: 44,
                        height: 44,
                        flex: '0 0 auto',
                        placeItems: 'center',
                        borderRadius: 14,
                        background: '#FFFFFF',
                        border: '1px solid #DCFCE7',
                        color: '#047857',
                        fontSize: 18,
                        fontWeight: 750,
                      }}
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span
                      style={{
                        color: '#0F172A',
                        fontSize: 25,
                        fontWeight: 700,
                        lineHeight: 1.12,
                      }}
                    >
                      {getAuditAreaLabel(areaKey)}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section
              style={{
                marginTop: 32,
                borderRadius: 30,
                border: '1px solid #BBF7D0',
                background: '#F0FDF4',
                padding: '30px 34px',
              }}
            >
              <div style={{ display: 'flex', gap: 24, alignItems: 'flex-start' }}>
                <div
                  style={{
                    width: 6,
                    minHeight: 132,
                    borderRadius: 999,
                    background: '#10B981',
                    flex: '0 0 auto',
                  }}
                />
                <div>
                  <p style={{ margin: 0, color: '#047857', fontSize: 21, fontWeight: 700 }}>
                    Fokus Pertama
                  </p>
                  <h2
                    style={{
                      margin: '10px 0 0',
                      color: '#0F172A',
                      fontSize: 32,
                      fontWeight: 750,
                      lineHeight: 1.18,
                    }}
                  >
                    {focusAreaLabel}
                  </h2>
                  <p
                    style={{
                      margin: '12px 0 0',
                      color: '#334155',
                      fontSize: 25,
                      fontWeight: 500,
                      lineHeight: 1.36,
                    }}
                  >
                    {focusAction}
                  </p>
                </div>
              </div>
            </section>
          </main>

          <footer
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 24,
              borderTop: '1px solid #E2E8F0',
              paddingTop: 26,
            }}
          >
            <div>
              <p style={{ margin: 0, color: '#0F172A', fontSize: 23, fontWeight: 750 }}>
                Dibuat dengan WarasUsaha
              </p>
              <p style={{ margin: '6px 0 0', color: '#64748B', fontSize: 18, fontWeight: 500 }}>
                Cek usaha dalam 5 menit
              </p>
            </div>

            <div style={{ textAlign: 'right' }}>
              <p style={{ margin: 0, color: '#047857', fontSize: 18, fontWeight: 700 }}>
                WarasUsaha Check-Up
              </p>
              {checkupId && (
                <p style={{ margin: '7px 0 0', color: '#94A3B8', fontSize: 15, fontWeight: 500 }}>
                  {checkupId}
                </p>
              )}
            </div>
          </footer>
        </div>
      </div>
    );
  },
);

AuditDownloadCard.displayName = 'AuditDownloadCard';
