import { FACEBOOK_URL } from "@/lib/site";

export default function ReportButton({
  label = "Báo lỗi qua Facebook",
}: {
  label?: string;
}) {
  return (
    <a
      href={FACEBOOK_URL}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-surface px-4 text-sm font-bold text-ink hover:bg-surface2"
      aria-label={`${label} (mở Facebook trong tab mới)`}
    >
      <span aria-hidden="true">⚠</span>
      {label}
    </a>
  );
}
