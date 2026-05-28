interface PrintPageProps {
  content: string; // HTML string to print
}

const PrintPage = ({ content }: PrintPageProps) => {
  return (
    <>
      {/* Inject print-specific Tailwind styles */}
      <style>{`
        @media print {
          @page {
            size: A4;
            margin: 2cm;
          }

          /* Hide non-printable elements */
          .generalTopNav,
          .organization_header,
          .dont-print {
            display: none !important;
          }

          /* Avoid page breaks in headings */
          h1, h2, h3, h4, h5, h6 {
            page-break-after: avoid;
          }

          /* Prevent breaking tables, images, etc. */
          table, img, pre, figure, svg, hr, .page-break {
            page-break-inside: avoid;
          }

          /* Printable content container */
          .printable-content {
            page-break-inside: avoid;
            page-break-before: auto;
            width: 100%;
            padding: 20px;
            font-size: 12pt;
            line-height: 1.5;
            color: #000;
          }

          /* Ensure body is print-optimized */
          body {
            -webkit-print-color-adjust: exact;
            print-color-adjust: exact;
          }

          /* Optional: Add header/footer via JS or keep minimal */
        }
      `}</style>

      <div
        className="printable-content"
        dangerouslySetInnerHTML={{ __html: content }}
      />
    </>
  );
};

export default PrintPage;