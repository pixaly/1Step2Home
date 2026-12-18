interface PrintableAppealLetterProps {
  letterText: string;
}

export function PrintableAppealLetter({ letterText }: PrintableAppealLetterProps) {
  return (
    <div
      id="printable-appeal-letter"
      className="hidden print:block bg-white text-[#0F172A] max-w-3xl mx-auto p-6"
    >
      <pre className="whitespace-pre-wrap break-words font-serif text-[12pt] leading-[1.6] text-[#111827] m-0">
        {letterText}
      </pre>
    </div>
  );
}
