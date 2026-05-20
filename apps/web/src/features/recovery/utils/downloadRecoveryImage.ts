import { toPng } from 'html-to-image';
import { RECOVERY_CARD_SIZE } from './recoveryDownloadLabels';

export async function downloadRecoveryCardAsPng(
  node: HTMLElement | null,
  filename: string,
): Promise<void> {
  if (!node) {
    throw new Error('Kartu rencana pulih belum siap. Coba lagi.');
  }

  if ('fonts' in document) {
    await document.fonts.ready;
  }

  const dataUrl = await toPng(node, {
    cacheBust: true,
    pixelRatio: 2,
    backgroundColor: '#F8FAFC',
    width: RECOVERY_CARD_SIZE.width,
    height: RECOVERY_CARD_SIZE.height,
    canvasWidth: RECOVERY_CARD_SIZE.width / 2,
    canvasHeight: RECOVERY_CARD_SIZE.height / 2,
    style: {
      width: `${RECOVERY_CARD_SIZE.width}px`,
      height: `${RECOVERY_CARD_SIZE.height}px`,
      transform: 'none',
    },
  });

  const link = document.createElement('a');
  link.href = dataUrl;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
}
