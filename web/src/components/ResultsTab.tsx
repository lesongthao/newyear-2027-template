import { CheckCircle2, Maximize2 } from "lucide-react";
import { GREETING_RESULTS, TEMPLATE_META, formatVnNumber } from "../data/newyearData";

interface ResultsTabProps {
  onOpenLightbox: (url: string, title: string, caption: string) => void;
}

export function ResultsTab({ onOpenLightbox }: ResultsTabProps) {
  return (
    <div className="space-y-5">
      <div className="nb-card p-5">
        <h2 className="text-xl font-extrabold">Kết quả chạy thật trên 3 thương hiệu khác ngành</h2>
        <p className="mt-1 text-sm" style={{ color: "var(--muted-foreground)" }}>
          Cả 3 tấm thiệp dưới đây đều xuất từ cùng một phiên bản template duy nhất, không chỉnh sửa bất kỳ nút hay câu lệnh nào bên trong. Kích thước gốc {TEMPLATE_META.ratio}.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {GREETING_RESULTS.map((item) => (
          <article key={item.id} className="nb-card flex min-w-0 flex-col p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <div className="min-w-0">
                <h3 className="truncate text-lg font-extrabold">{item.brand}</h3>
                <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                  {item.industry}
                </p>
              </div>
              <span
                className="nb-badge"
                style={{ backgroundColor: "var(--surface-muted)", color: "var(--foreground)" }}
              >
                {formatVnNumber(item.creditTotal)} cr
              </span>
            </div>

            <button
              type="button"
              onClick={() =>
                onOpenLightbox(
                  item.imagePath,
                  `Thiệp năm mới 2027 cho ${item.brand}`,
                  `Người nhận: ${item.recipient} | Tổng chi phí: ${formatVnNumber(item.creditTotal)} credit (${item.creditWrite} Viết, ${item.creditImage} Hình ảnh).`
                )
              }
              className="group relative block w-full overflow-hidden rounded border-2 focus-visible:outline-2"
              style={{ borderColor: "var(--border)" }}
            >
              <img
                src={item.imagePath}
                alt={`Thiệp chúc mừng năm mới 2027 thương hiệu ${item.brand}`}
                className="aspect-[4/5] w-full object-cover"
              />
              <span
                className="nb-badge absolute right-2 bottom-2"
                style={{ backgroundColor: "var(--secondary-background)", color: "var(--foreground)" }}
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Xem lớn
              </span>
            </button>

            <div className="mt-3 flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span>Màu brand:</span>
              {[item.primaryColor, item.secondaryColor, item.accentColor].map((hex) => (
                <span
                  key={hex}
                  className="inline-flex items-center gap-1 rounded border px-1.5 py-0.5"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span
                    className="h-3 w-3 rounded-sm border"
                    style={{ backgroundColor: hex, borderColor: "var(--border)" }}
                  />
                  {hex}
                </span>
              ))}
            </div>

            <div className="nb-card-flat mt-3 space-y-2 p-3 text-xs leading-relaxed">
              <p>
                <strong className="font-bold">Người nhận:</strong> {item.recipient}
              </p>
              <p>
                <strong className="font-bold">Lời chúc:</strong> {item.message}
              </p>
              <p>
                <strong className="font-bold">Chữ ký:</strong> {item.signature}
              </p>
            </div>

            <ul className="mt-3 space-y-1.5 text-xs">
              {item.checks.map((check) => (
                <li key={check} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                  <span>{check}</span>
                </li>
              ))}
            </ul>

            <div className="mt-auto pt-4">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    item.canvasPath,
                    `Bằng chứng lượt chạy ${item.brand} trên Vita Dream`,
                    `Ảnh chụp canvas hoàn tất cho ${item.brand} (${formatVnNumber(item.creditTotal)} credit).`
                  )
                }
                className="nb-btn w-full px-3 py-2 text-xs"
                style={{ backgroundColor: "var(--surface-muted)", color: "var(--foreground)" }}
              >
                Xem ảnh chụp canvas lượt chạy
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
