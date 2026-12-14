import React, { useMemo, useState } from 'react';
import {
  Check,
  ClipboardCheck,
  Copy,
  Download,
  Printer,
  QrCode,
  Upload,
  Trash2,
  Receipt,
} from 'lucide-react';
import { CLIENT_PROJECTS, BRAND_INFO } from '../data/eventData';
import { formatINR } from '../utils/formatters';
import RevealBlock from './RevealBlock';

// Deterministic 21x21 QR-style matrix SVG representing the brand UPI payment intent
function UpiQrGraphic({ upiId }) {
  const size = 21;
  const cells = useMemo(() => {
    const grid = Array.from({ length: size }, () => Array(size).fill(false));
    const drawFinder = (r0, c0) => {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const isOuter = r === 0 || r === 6 || c === 0 || c === 6;
          const isInner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          grid[r0 + r][c0 + c] = isOuter || isInner;
        }
      }
    };
    drawFinder(0, 0);
    drawFinder(0, size - 7);
    drawFinder(size - 7, 0);

    let hash = 7;
    for (let i = 0; i < upiId.length; i++) {
      hash = (hash * 31 + upiId.charCodeAt(i)) % 999983;
    }
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const inFinder =
          (r < 8 && c < 8) || (r < 8 && c >= size - 8) || (r >= size - 8 && c < 8);
        if (!inFinder) {
          hash = (hash * 48271 + r * 17 + c * 31) % 2147483647;
          grid[r][c] = hash % 11 < 5;
        }
      }
    }
    return grid;
  }, [upiId]);

  return (
    <svg
      viewBox={`0 0 ${size + 2} ${size + 2}`}
      width="148"
      height="148"
      role="img"
      aria-label={`UPI Payment QR for ${upiId}`}
      className="rounded-3 border bg-white p-2"
      style={{ borderColor: 'var(--border-warm)' }}
    >
      <rect width={size + 2} height={size + 2} fill="#ffffff" />
      {cells.map((row, r) =>
        row.map((filled, c) =>
          filled ? (
            <rect
              key={`${r}-${c}`}
              x={c + 1}
              y={r + 1}
              width="0.92"
              height="0.92"
              rx="0.15"
              fill="#2A1F1A"
            />
          ) : null
        )
      )}
    </svg>
  );
}

export default function ClientTracker() {
  const [selectedProjectId, setSelectedProjectId] = useState(CLIENT_PROJECTS[0].bookingId);
  const [stageOverrides, setStageOverrides] = useState({});
  const [copiedUpi, setCopiedUpi] = useState(false);
  const [uploadedProof, setUploadedProof] = useState(null);

  const project = useMemo(
    () => CLIENT_PROJECTS.find((p) => p.bookingId === selectedProjectId) || CLIENT_PROJECTS[0],
    [selectedProjectId]
  );

  const currentStageIndex =
    stageOverrides[project.bookingId] ?? project.currentStageIndex;

  const grossTotal =
    project.billing.cateringTotal +
    project.billing.decorTotal +
    project.billing.photographyTotal;
  const netPayable = grossTotal - project.billing.discount;
  const balanceDue = Math.max(0, netPayable - project.billing.paidAdvance);

  const handleCopyUpi = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.upiId);
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    } catch {
      setCopiedUpi(true);
      setTimeout(() => setCopiedUpi(false), 2000);
    }
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedProof({
        name: file.name,
        sizeKB: Math.max(1, Math.round(file.size / 1024)),
        dataUrl: reader.result,
      });
    };
    reader.readAsDataURL(file);
  };

  const handleDownloadSummary = () => {
    const lines = [
      `UTSAV EVENTS & CATERING (by ${BRAND_INFO.studio})`,
      `Client Celebration Summary`,
      `============================================`,
      `Booking Reference : ${project.bookingId}`,
      `Couple            : ${project.coupleName}`,
      `Event Date        : ${project.eventDate}`,
      `Venue             : ${project.venue}`,
      `Guest Count       : ${project.guestCount} guests`,
      `Current Stage     : ${project.stages[currentStageIndex].title} (Stage ${currentStageIndex + 1} of 5)`,
      ``,
      `Billing Breakdown`,
      `--------------------------------------------`,
      `Catering & Service : ${formatINR(project.billing.cateringTotal)}`,
      `Mandap & Floral    : ${formatINR(project.billing.decorTotal)}`,
      `Photography & Film : ${formatINR(project.billing.photographyTotal)}`,
      `Package Savings    : -${formatINR(project.billing.discount)}`,
      `Net Event Total    : ${formatINR(netPayable)}`,
      `Advance Received   : ${formatINR(project.billing.paidAdvance)}`,
      `Balance Due        : ${formatINR(balanceDue)}`,
      ``,
      `UPI Payment ID     : ${BRAND_INFO.upiId}`,
      `Contact            : ${BRAND_INFO.displayPhone}`,
    ];
    const blob = new Blob([lines.join('\n')], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${project.bookingId}-summary.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="tracker" className="section-padding warm-surface">
      <div className="container">
        <RevealBlock className="d-flex flex-column flex-lg-row justify-content-between align-items-lg-end gap-3 mb-4">
          <div>
            <span className="section-kicker mb-2">
              <ClipboardCheck size={14} />
              Self-Service Client Project Tracker
            </span>
            <h2 className="section-title mb-2">Live Wedding Milestone &amp; Billing Portal</h2>
            <p className="section-subtitle mb-0">
              Families can track all 5 execution stages, inspect itemized billing, pay via UPI QR,
              upload payment screenshots, and download receipts anytime.
            </p>
          </div>

          <div className="d-flex flex-wrap gap-2 no-print">
            {CLIENT_PROJECTS.map((item) => (
              <button
                key={item.bookingId}
                type="button"
                className={`filter-tab-btn ${item.bookingId === project.bookingId ? 'active' : ''}`}
                onClick={() => setSelectedProjectId(item.bookingId)}
              >
                {item.coupleName.split('&')[0].trim()} ({item.bookingId.slice(-4)})
              </button>
            ))}
          </div>
        </RevealBlock>

        <div className="row g-4">
          {/* 5-Stage Progress Tracker */}
          <div className="col-lg-7">
            <RevealBlock className="silk-card p-3 p-md-4 h-100">
              <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 pb-3 mb-4 border-bottom" style={{ borderColor: 'var(--border-warm)' }}>
                <div>
                  <div className="small fw-bold text-uppercase" style={{ color: 'var(--terracotta)', letterSpacing: '0.06em' }}>
                    Booking ID: {project.bookingId}
                  </div>
                  <h3 className="h4 fw-bold mb-1">{project.coupleName}</h3>
                  <div className="small" style={{ color: 'var(--sandalwood-muted)' }}>
                    {project.eventDate} • {project.venue} • {project.guestCount} Guests
                  </div>
                </div>
                <span
                  className="badge rounded-pill px-3 py-2"
                  style={{ backgroundColor: 'var(--marigold-soft)', color: 'var(--espresso)' }}
                >
                  Stage {currentStageIndex + 1} of 5
                </span>
              </div>

              <div className="mb-3">
                {project.stages.map((stage, idx) => {
                  const isCompleted = idx < currentStageIndex;
                  const isActive = idx === currentStageIndex;
                  const stateClass = isCompleted ? 'completed' : isActive ? 'active' : '';

                  return (
                    <div key={stage.title} className={`tracker-step ${stateClass}`}>
                      <button
                        type="button"
                        className="tracker-node border-0"
                        onClick={() =>
                          setStageOverrides((prev) => ({ ...prev, [project.bookingId]: idx }))
                        }
                        title={`Preview stage: ${stage.title}`}
                        aria-label={`Set stage preview to ${stage.title}`}
                      >
                        {isCompleted ? <Check size={16} /> : idx + 1}
                      </button>

                      <div className="flex-grow-1">
                        <div className="d-flex flex-wrap justify-content-between align-items-center gap-2">
                          <h4 className="h6 fw-bold mb-0">{stage.title}</h4>
                          <span className="small fw-semibold" style={{ color: 'var(--antique-brass)' }}>
                            {stage.date}
                          </span>
                        </div>
                        <p className="small mb-0 mt-1" style={{ color: 'var(--sandalwood-muted)' }}>
                          {stage.note}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="small pt-2 border-top no-print" style={{ borderColor: 'var(--border-warm)', color: 'var(--sandalwood-muted)' }}>
                Tip: Click any numbered milestone node above to preview stage transitions.
              </div>
            </RevealBlock>
          </div>

          {/* Billing Breakdown, UPI QR, Screenshot Upload & Summary Actions */}
          <div className="col-lg-5">
            <RevealBlock delay={1} className="silk-card p-3 p-md-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex align-items-center gap-2 mb-3">
                  <Receipt size={18} style={{ color: 'var(--terracotta)' }} />
                  <h3 className="h5 fw-bold mb-0">Billing &amp; UPI Payment</h3>
                </div>

                <div
                  className="p-3 rounded-3 mb-3 small"
                  style={{ backgroundColor: 'var(--ivory-cream)', border: '1px solid var(--border-warm)' }}
                >
                  <div className="d-flex justify-content-between py-1">
                    <span style={{ color: 'var(--sandalwood-muted)' }}>Catering &amp; Service</span>
                    <span className="fw-semibold">{formatINR(project.billing.cateringTotal)}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1">
                    <span style={{ color: 'var(--sandalwood-muted)' }}>Stage &amp; Floral Mandap</span>
                    <span className="fw-semibold">{formatINR(project.billing.decorTotal)}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1">
                    <span style={{ color: 'var(--sandalwood-muted)' }}>Photography &amp; Film</span>
                    <span className="fw-semibold">{formatINR(project.billing.photographyTotal)}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1" style={{ color: 'var(--leaf-green)' }}>
                    <span>Combo Privilege Discount</span>
                    <span className="fw-semibold">-{formatINR(project.billing.discount)}</span>
                  </div>
                  <hr className="my-2" style={{ borderColor: 'var(--border-warm)' }} />
                  <div className="d-flex justify-content-between py-1 fw-bold">
                    <span>Net Event Total</span>
                    <span>{formatINR(netPayable)}</span>
                  </div>
                  <div className="d-flex justify-content-between py-1">
                    <span style={{ color: 'var(--sandalwood-muted)' }}>Advance Paid</span>
                    <span className="fw-semibold" style={{ color: 'var(--leaf-green)' }}>
                      {formatINR(project.billing.paidAdvance)}
                    </span>
                  </div>
                  <div className="d-flex justify-content-between pt-2 mt-1 border-top fw-bold fs-6" style={{ borderColor: 'var(--border-warm)' }}>
                    <span>Balance Remaining</span>
                    <span style={{ color: 'var(--terracotta)' }}>{formatINR(balanceDue)}</span>
                  </div>
                </div>

                {/* UPI QR Block + Screenshot Upload */}
                <div className="p-3 rounded-3 border mb-3" style={{ borderColor: 'var(--border-warm)' }}>
                  <div className="d-flex flex-column flex-sm-row align-items-center gap-3">
                    <UpiQrGraphic upiId={BRAND_INFO.upiId} />
                    <div className="flex-grow-1 text-center text-sm-start">
                      <div className="small fw-bold d-inline-flex align-items-center gap-1 mb-1">
                        <QrCode size={14} style={{ color: 'var(--terracotta)' }} />
                        Scan &amp; Pay via UPI
                      </div>
                      <div className="small mb-2" style={{ color: 'var(--sandalwood-muted)', wordBreak: 'break-all' }}>
                        {BRAND_INFO.upiId}
                      </div>
                      <button
                        type="button"
                        onClick={handleCopyUpi}
                        className="btn btn-sm btn-brass-outline px-3 py-1 d-inline-flex align-items-center gap-1"
                      >
                        {copiedUpi ? <Check size={14} /> : <Copy size={14} />}
                        <span>{copiedUpi ? 'UPI ID Copied' : 'Copy UPI ID'}</span>
                      </button>
                    </div>
                  </div>

                  {/* Screenshot Upload Preview */}
                  <div className="mt-3 pt-3 border-top no-print" style={{ borderColor: 'var(--border-warm)' }}>
                    <label
                      htmlFor="payment-proof-upload"
                      className="btn btn-sm w-100 d-inline-flex align-items-center justify-content-center gap-2 rounded-pill py-2"
                      style={{
                        backgroundColor: 'var(--marigold-soft)',
                        border: '1px dashed var(--antique-brass)',
                        color: 'var(--espresso)',
                        cursor: 'pointer',
                      }}
                    >
                      <Upload size={15} />
                      <span>Upload Payment Screenshot Preview</span>
                    </label>
                    <input
                      id="payment-proof-upload"
                      type="file"
                      accept="image/*"
                      className="d-none"
                      onChange={handleFileUpload}
                    />

                    {uploadedProof && (
                      <div className="mt-2 p-2 rounded-3 bg-light border d-flex align-items-center gap-2">
                        <img
                          src={uploadedProof.dataUrl}
                          alt="Uploaded UPI payment confirmation"
                          className="rounded-2"
                          style={{ width: 48, height: 48, objectFit: 'cover' }}
                        />
                        <div className="flex-grow-1 small text-truncate">
                          <div className="fw-semibold text-truncate">{uploadedProof.name}</div>
                          <div style={{ color: 'var(--leaf-green)', fontSize: '0.75rem' }}>
                            Ready to verify ({uploadedProof.sizeKB} KB)
                          </div>
                        </div>
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-danger rounded-circle p-1"
                          aria-label="Remove uploaded screenshot"
                          onClick={() => setUploadedProof(null)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Printable / Downloadable Summary Buttons */}
              <div className="d-flex flex-wrap gap-2 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="btn btn-brass-outline flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <Printer size={16} />
                  <span>Print Summary</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadSummary}
                  className="btn btn-terracotta flex-grow-1 d-inline-flex align-items-center justify-content-center gap-2"
                >
                  <Download size={16} />
                  <span>Download Receipt</span>
                </button>
              </div>
            </RevealBlock>
          </div>
        </div>
      </div>
    </section>
  );
}
