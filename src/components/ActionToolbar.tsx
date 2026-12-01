"use client";

import { useState } from "react";
import { Check, Copy, Download, Printer } from "lucide-react";

interface ActionToolbarProps {
  name: string;
  email: string;
  pdfPath: string;
  pdfDownloadName: string;
}

export function ActionToolbar({
  name,
  email,
  pdfPath,
  pdfDownloadName,
}: ActionToolbarProps) {
  const [copied, setCopied] = useState(false);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  function handlePrint() {
    window.print();
  }

  return (
    <header className="toolbar print:hidden">
      <div className="toolbar-inner">
        <div className="toolbar-brand">
          <span className="toolbar-title">{name}</span>
          <span className="toolbar-subtitle">Resume</span>
        </div>

        <nav aria-label="Resume actions" className="toolbar-actions">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="toolbar-btn toolbar-btn-secondary"
          >
            {copied ? (
              <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
            <span>
              {copied ? (
                <>
                  <span className="toolbar-label-extra">Email </span>Copied
                </>
              ) : (
                <>
                  <span className="toolbar-label-extra">Copy </span>Email
                </>
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={handlePrint}
            className="toolbar-btn toolbar-btn-secondary"
          >
            <Printer className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Print<span className="toolbar-label-extra"> / Save PDF</span>
            </span>
          </button>

          <a
            href={pdfPath}
            download={pdfDownloadName}
            className="toolbar-btn toolbar-btn-primary"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              <span className="toolbar-label-extra">Download </span>PDF
            </span>
          </a>
        </nav>
      </div>

      <div aria-live="polite" className="visually-hidden">
        {copied ? `Copied ${email} to clipboard.` : ""}
      </div>
    </header>
  );
}
