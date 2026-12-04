import { useState } from "react";
import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Download, FileText, Calendar, HardDrive, ShieldCheck, Eye, X, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";
import { getDownloadById } from "../lib/data/downloads";

export const Route = createFileRoute("/downloads/$downloadId")({
  loader: ({ params }) => {
    const download = getDownloadById(params.downloadId);
    if (!download) {
      throw new Error("Download not found");
    }
    return download;
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData.title} — Orient Star Downloads` },
      { name: "description", content: loaderData.description },
      { property: "og:title", content: `${loaderData.title} — Orient Star Downloads` },
      { property: "og:description", content: loaderData.description },
      { property: "og:type", content: "article" },
      ...(loaderData.thumbnailUrl ? [{ property: "og:image", content: loaderData.thumbnailUrl }] : []),
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  errorComponent: () => (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-display text-4xl text-brand">Document not found</h1>
        <p className="mt-2 text-sm text-muted-foreground">
          The requested document could not be found or has been removed.
        </p>
        <Link
          to="/downloads"
          className="mt-6 inline-flex items-center h-11 px-6 rounded-full bg-brand text-white text-sm font-semibold hover:bg-brand-deep transition-colors"
        >
          Back to Downloads
        </Link>
      </div>
    </div>
  ),
  component: DownloadDetailPage,
});

// ── PDF Preview Modal ─────────────────────────────────────────────────────────
function PdfPreviewModal({
  fileUrl,
  title,
  thumbnailUrl,
  onClose,
}: {
  fileUrl: string;
  title: string;
  thumbnailUrl?: string;
  onClose: () => void;
}) {
  // Since the mock fileUrl is "#", we show the thumbnail/placeholder in an iframe-like container.
  // In production with real PDF URLs, the <iframe> will render the PDF natively.
  const isRealPdf = fileUrl !== "#" && fileUrl.endsWith(".pdf");

  return (
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8"
      style={{ backgroundColor: "rgba(0,0,0,0.75)", backdropFilter: "blur(6px)" }}
      onClick={onClose}
    >
      {/* Modal panel */}
      <div
        className="relative w-full max-w-4xl bg-white rounded-2xl overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.5)] flex flex-col"
        style={{ height: "85vh" }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Toolbar */}
        <div className="flex items-center justify-between px-5 py-3 border-b hairline bg-surface shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="grid place-items-center size-8 rounded-lg bg-brand/10 text-brand shrink-0">
              <FileText className="size-4" />
            </div>
            <span className="font-semibold text-sm text-ink truncate">{title}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0 ml-4">
            <a
              href={fileUrl}
              download
              className="flex items-center gap-2 h-9 px-4 rounded-full bg-brand text-white text-xs font-semibold hover:bg-brand-deep transition-colors"
            >
              <Download className="size-3.5" />
              <span className="hidden sm:inline">Download</span>
            </a>
            <button
              onClick={onClose}
              className="grid place-items-center size-9 rounded-full hover:bg-ink/10 transition-colors"
              aria-label="Close preview"
            >
              <X className="size-4" />
            </button>
          </div>
        </div>

        {/* PDF Viewer */}
        <div className="flex-1 overflow-hidden bg-zinc-100 relative">
          {isRealPdf ? (
            <iframe
              src={`${fileUrl}#toolbar=1&navpanes=0&scrollbar=1`}
              title={title}
              className="w-full h-full border-0"
            />
          ) : (
            /* Placeholder shown when fileUrl is a mock "#" */
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-6 p-8">
              {thumbnailUrl ? (
                <img
                  src={thumbnailUrl}
                  alt={title}
                  className="h-full w-auto max-h-full object-contain rounded-xl shadow-elevated"
                />
              ) : (
                <div className="flex flex-col items-center text-zinc-400 gap-4">
                  <FileText className="size-24" />
                  <div className="text-center">
                    <p className="text-lg font-semibold text-zinc-500">PDF Preview</p>
                    <p className="text-sm mt-1 text-zinc-400 max-w-xs">
                      The embedded viewer is available for real PDF files. Please download to view.
                    </p>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ── Detail Page ───────────────────────────────────────────────────────────────
function DownloadDetailPage() {
  const download = Route.useLoaderData();
  const router = useRouter();
  const [previewOpen, setPreviewOpen] = useState(false);

  const isPreviewable = ["Catalogue", "Manual"].includes(download.category);

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    headline: download.title,
    description: download.description,
    datePublished: download.date,
    publisher: {
      "@type": "Organization",
      name: "Orient Star International",
    },
    ...(download.thumbnailUrl ? { image: download.thumbnailUrl } : {}),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />

      {/* PDF Preview Modal */}
      {previewOpen && (
        <PdfPreviewModal
          fileUrl={download.fileUrl}
          title={download.title}
          thumbnailUrl={download.thumbnailUrl}
          onClose={() => setPreviewOpen(false)}
        />
      )}

      <section className="pt-32 pb-16 bg-surface border-b hairline">
        <div className="container-x max-w-5xl">
          <button
            onClick={() => router.history.back()}
            className="group flex items-center gap-2 text-sm font-medium text-steel hover:text-ink transition-colors mb-8"
          >
            <span className="grid place-items-center size-8 rounded-full bg-white border hairline group-hover:bg-ink group-hover:text-white transition-colors">
              <ArrowLeft className="size-4" />
            </span>
            Back to previous page
          </button>

          <div className="flex flex-col lg:flex-row gap-12 items-start">
            {/* Preview Area */}
            <div className="w-full lg:w-[400px] shrink-0">
              <div
                className="aspect-[3/4] bg-white rounded-2xl border hairline overflow-hidden shadow-elevated relative flex items-center justify-center p-8 group cursor-pointer"
                onClick={() => isPreviewable && setPreviewOpen(true)}
              >
                {download.thumbnailUrl ? (
                  <img
                    src={download.thumbnailUrl}
                    alt={download.title}
                    className="w-full h-full object-cover rounded-md shadow-sm group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="flex flex-col items-center text-steel/30">
                    <FileText className="size-24 mb-4" />
                    <span className="font-medium tracking-widest uppercase text-sm">PDF Preview</span>
                  </div>
                )}

                {/* Hover overlay */}
                {isPreviewable && (
                  <div className="absolute inset-0 bg-ink/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-3">
                    <div className="grid place-items-center size-14 rounded-full bg-white/15 backdrop-blur-sm">
                      <Eye className="size-6 text-white" />
                    </div>
                    <span className="text-white text-sm font-semibold">Preview Document</span>
                  </div>
                )}
              </div>

              {/* Preview trigger button below thumbnail (for non-hoverable devices) */}
              {isPreviewable && (
                <button
                  onClick={() => setPreviewOpen(true)}
                  className="mt-4 w-full h-11 flex items-center justify-center gap-2 rounded-xl border hairline bg-white text-sm font-medium text-ink hover:bg-surface hover:border-ink transition-colors"
                >
                  <Eye className="size-4" />
                  Preview in viewer
                </button>
              )}
            </div>

            {/* Details Area */}
            <div className="flex-1 py-4">
              <div className="text-[11px] tracking-widest uppercase text-brand font-semibold px-3 py-1.5 rounded-md bg-brand/10 inline-block mb-4">
                {download.category}
              </div>
              <h1 className="text-display text-4xl md:text-5xl mb-6">{download.title}</h1>
              <p className="text-lg text-steel leading-relaxed mb-10 max-w-2xl">{download.description}</p>

              <div className="grid sm:grid-cols-2 gap-4 mb-10">
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white border hairline">
                  <div className="grid place-items-center size-10 rounded-lg bg-surface text-ink">
                    <Calendar className="size-5" />
                  </div>
                  <div>
                    <div className="text-[10px] tracking-widest uppercase text-steel font-medium">Published</div>
                    <div className="font-semibold text-ink">{download.date}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4 p-4 rounded-xl bg-white border hairline">
                  <div className="grid place-items-center size-10 rounded-lg bg-surface text-ink">
                    <HardDrive className="size-5" />
                  </div>
                  <div>
                    <div className="text-[10px] tracking-widest uppercase text-steel font-medium">File Size</div>
                    <div className="font-semibold text-ink">{download.size}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 border-t hairline pt-8">
                {isPreviewable && (
                  <button
                    onClick={() => setPreviewOpen(true)}
                    className="w-full sm:w-auto h-14 px-8 rounded-full bg-ink text-white font-semibold flex items-center justify-center gap-3 hover:bg-ink/85 transition-colors"
                  >
                    <Eye className="size-5" />
                    Preview PDF
                  </button>
                )}
                <a
                  href={download.fileUrl}
                  download
                  className="w-full sm:w-auto h-14 px-8 rounded-full bg-brand text-white font-semibold flex items-center justify-center gap-3 hover:bg-brand-deep transition-colors shadow-[0_10px_30px_-10px_var(--brand)]"
                >
                  <Download className="size-5" />
                  Download Document
                </a>

                <div className="flex items-center gap-2 text-sm text-steel ml-auto">
                  <ShieldCheck className="size-4 text-green-500" />
                  Official verified document
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
