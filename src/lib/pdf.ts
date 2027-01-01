export const MAX_PDF_BYTES = 5 * 1024 * 1024;
export async function inspectPdf(file: File): Promise<number> {
  if (!file.name.toLowerCase().endsWith('.pdf') || (file.type && file.type !== 'application/pdf')) throw new Error('Please select a PDF document.');
  if (file.size === 0 || file.size > MAX_PDF_BYTES) throw new Error('The PDF must be between 1 byte and 5 MB.');
  const bytes = await file.arrayBuffer();
  if (new TextDecoder().decode(bytes.slice(0, 5)) !== '%PDF-') throw new Error('This file does not have a valid PDF signature.');
  try {
    const [pdfjs, workerModule] = await Promise.all([
      import('pdfjs-dist'),
      import('pdfjs-dist/build/pdf.worker.min.mjs?url'),
    ]);
    pdfjs.GlobalWorkerOptions.workerSrc = workerModule.default;
    const loadingTask = pdfjs.getDocument({ data: new Uint8Array(bytes) });
    let pageCount = 0;
    try {
      const document = await loadingTask.promise;
      pageCount = document.numPages;
    } finally {
      await loadingTask.destroy();
    }
    if (pageCount < 1 || pageCount > 200) throw new Error('This document must contain between 1 and 200 pages.');
    return pageCount;
  } catch (error) {
    if (error instanceof Error && error.message.includes('between 1 and 200')) throw error;
    throw new Error('The PDF could not be opened. Try a valid, non-password-protected PDF.');
  }
}
export async function sha256Hex(file: File): Promise<string> {
  const digest = await crypto.subtle.digest('SHA-256', await file.arrayBuffer());
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('');
}
export function parsePageSelection(value: string, pageCount: number): number[] {
  const input = value.trim().toLowerCase();
  if (!input || input === 'all') return Array.from({ length: pageCount }, (_, index) => index + 1);
  const selected = new Set<number>();
  for (const part of input.split(',')) {
    const match = part.trim().match(/^(\d+)(?:\s*-\s*(\d+))?$/);
    if (!match) throw new Error('Use page numbers such as 1-3,5,8.');
    const start = Number(match[1]);
    const end = Number(match[2] || match[1]);
    if (start < 1 || end < start || end > pageCount || end - start > 199) throw new Error('Choose pages between 1 and ' + pageCount + '.');
    for (let page = start; page <= end; page += 1) selected.add(page);
  }
  if (!selected.size) throw new Error('Select at least one page.');
  return Array.from(selected).sort((a, b) => a - b);
}
