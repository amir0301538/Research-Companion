import { ChevronLeft, ChevronRight, Download, Maximize2, Printer, X, ZoomIn, ZoomOut } from 'lucide-react';
import { GlobalWorkerOptions, getDocument, type PDFDocumentProxy, type RenderTask } from 'pdfjs-dist';
import workerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';
import { useEffect, useRef, useState } from 'react';
import { api } from '../../services/api';
import type { TeamMember } from '../../types';
import { useModal } from '../../hooks/useModal';

GlobalWorkerOptions.workerSrc = workerUrl;

export function CvViewerModal({ member, onClose, onEmail }: { member: TeamMember; onClose: () => void; onEmail: () => void }) {
  useModal(onClose);
  const documentLabel = member.id === 'syed-agha-shah-hussain' ? 'Professional Profile' : 'Professional CV';
  const [zoom, setZoom] = useState(() => (window.innerWidth < 680 ? 50 : 100));
  const [pageNumber, setPageNumber] = useState(1);
  const [pdf, setPdf] = useState<PDFDocumentProxy | null>(null);
  const [error, setError] = useState('');
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const preview = api.cvPreviewUrl(member.id);

  useEffect(() => {
    let active = true;
    const task = getDocument(preview);
    task.promise.then((document) => {
      if (active) { setPdf(document); setPageNumber(1); }
    }).catch(() => active && setError('Unable to load this profile document.'));
    return () => { active = false; void task.destroy(); };
  }, [preview]);

  useEffect(() => {
    if (!pdf || !canvasRef.current) return;
    let renderTask: RenderTask | undefined;
    let cancelled = false;
    void pdf.getPage(pageNumber).then((page) => {
      if (cancelled || !canvasRef.current) return;
      const viewport = page.getViewport({ scale: (zoom / 100) * 1.2 });
      const canvas = canvasRef.current;
      const context = canvas.getContext('2d');
      if (!context) return;
      canvas.width = Math.floor(viewport.width);
      canvas.height = Math.floor(viewport.height);
      renderTask = page.render({ canvas, canvasContext: context, viewport });
      return renderTask.promise;
    }).catch((reason: { name?: string }) => {
      if (reason?.name !== 'RenderingCancelledException') setError('Unable to render this profile page.');
    });
    return () => { cancelled = true; renderTask?.cancel(); };
  }, [pdf, pageNumber, zoom]);

  async function printDocument() {
    if (!pdf) return;
    const printWindow = window.open('', '_blank');
    if (!printWindow) { setError('Allow the print window to print this document.'); return; }
    printWindow.document.title = member.name + ' — ' + documentLabel;
    const style = printWindow.document.createElement('style');
    style.textContent = '@page{margin:0}body{margin:0}img{width:100%;display:block;break-after:page}';
    printWindow.document.head.appendChild(style);
    for (let number=1; number<=pdf.numPages; number++) {
      const page = await pdf.getPage(number);
      const canvas = document.createElement('canvas');
      const viewport = page.getViewport({scale:1.5});
      canvas.width=viewport.width; canvas.height=viewport.height;
      await page.render({canvas,canvasContext:canvas.getContext('2d')!,viewport}).promise;
      const image = printWindow.document.createElement('img');
      image.src=canvas.toDataURL();
      printWindow.document.body.appendChild(image);
      await image.decode();
    }
    printWindow.focus();
    printWindow.print();
  }

  function fullscreen() { void document.querySelector('.viewer-modal')?.requestFullscreen?.(); }

  return <div className="modal-backdrop"><div className="modal viewer-modal" role="dialog" aria-modal="true" aria-label={`${member.name} professional profile viewer`}>
    <div className="viewer-toolbar"><div><b>{member.name}</b><small>{documentLabel} · PDF</small></div><div className="toolbar-actions">
      <button onClick={() => setPageNumber(Math.max(1, pageNumber - 1))} disabled={pageNumber === 1} aria-label="Previous page"><ChevronLeft /></button><span>{pageNumber}/{pdf?.numPages ?? '…'}</span><button onClick={() => setPageNumber(Math.min(pdf?.numPages ?? 1, pageNumber + 1))} disabled={!pdf || pageNumber === pdf.numPages} aria-label="Next page"><ChevronRight /></button>
      <button onClick={() => setZoom(Math.max(30, zoom - 10))} aria-label="Zoom out"><ZoomOut /></button><span>{zoom}%</span><button onClick={() => setZoom(Math.min(160, zoom + 10))} aria-label="Zoom in"><ZoomIn /></button><button onClick={fullscreen} aria-label="Fullscreen"><Maximize2 /></button><button onClick={() => void printDocument()} aria-label="Print"><Printer /></button><a href={api.cvDownloadUrl(member.id)} download aria-label="Download"><Download /></a><button onClick={onEmail}>Email</button><button onClick={onClose} aria-label="Close"><X /></button>
    </div></div>
    <div className="pdf-stage">{error ? <div className="pdf-state error">{error}</div> : !pdf ? <div className="pdf-state">Loading profile document…</div> : <div className="pdf-canvas-shell"><canvas ref={canvasRef} aria-label={`Page ${pageNumber} of ${pdf.numPages}`} /></div>}</div>
  </div></div>;
}
