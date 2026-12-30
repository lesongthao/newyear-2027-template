import { Download, ExternalLink, Maximize2 } from "lucide-react";
import { INPUT_FIELDS, TEMPLATE_META, formatVnNumber } from "../data/newyearData";

interface OverviewTabProps {
  onOpenLightbox: (url: string, title: string, caption: string) => void;
}

export function OverviewTab({ onOpenLightbox }: OverviewTabProps) {
  return (
    <div className="space-y-6">
      <section className="nb-card p-5 sm:p-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              <span
                className="nb-badge"
                style={{ backgroundColor: "var(--main)", color: "var(--main-foreground)" }}
              >
                Chạy 3 thương hiệu
              </span>
              <span
                className="nb-badge"
                style={{ backgroundColor: "var(--surface-muted)", color: "var(--foreground)" }}
              >
                0 lần sửa nội bộ
              </span>
              <span
                className="nb-badge"
                style={{ backgroundColor: "var(--accent-gold)", color: "#0b1220" }}
              >
                Chuẩn dấu tiếng Việt
              </span>
            </div>
            <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
              Một luồng dùng chung cho mọi thương hiệu dịp năm mới Dương lịch
            </h2>
            <p className="text-sm leading-relaxed sm:text-base" style={{ color: "var(--muted-foreground)" }}>
              {TEMPLATE_META.subtitle}
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href={TEMPLATE_META.workflowUrl}
                target="_blank"
                rel="noreferrer"
                className="nb-btn px-4 py-2.5 text-sm"
                style={{ backgroundColor: "var(--main)", color: "var(--main-foreground)" }}
              >
                <ExternalLink className="h-4 w-4" />
                Mở template trên Vita Dream
              </a>
              <a
                href={TEMPLATE_META.jsonPath}
                download="newyear-greeting-card-template.json"
                className="nb-btn px-4 py-2.5 text-sm"
                style={{ backgroundColor: "var(--secondary-background)", color: "var(--foreground)" }}
              >
                <Download className="h-4 w-4" />
                Tải tệp JSON luồng
              </a>
            </div>
            <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              {TEMPLATE_META.workspaceNote}
            </p>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <div className="nb-card-flat overflow-hidden p-2">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(
                    TEMPLATE_META.canvasPath,
                    "Cấu trúc 3 bước trên Vita Dream",
                    "Hỏi (7 trường nhập liệu) nối sang Viết (khóa dấu tiếng Việt) và Hình ảnh (4:5)."
                  )
                }
                className="group relative block w-full overflow-hidden rounded border-2 focus-visible:outline-2"
                style={{ borderColor: "var(--border)" }}
              >
                <img
                  src={TEMPLATE_META.canvasPath}
                  alt="Cấu trúc luồng tạo thiệp năm mới 2027 trên Vita Dream"
                  className="w-full object-cover"
                />
                <span
                  className="nb-badge absolute right-2 bottom-2"
                  style={{ backgroundColor: "var(--secondary-background)", color: "var(--foreground)" }}
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Phóng to
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="nb-card p-4">
          <p className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
            Thương hiệu kiểm thử
          </p>
          <p className="mt-1 text-2xl font-extrabold">{TEMPLATE_META.totalBrands} ngành</p>
        </div>
        <div className="nb-card p-4">
          <p className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
            Sửa bên trong luồng
          </p>
          <p className="mt-1 text-2xl font-extrabold">{TEMPLATE_META.editsInside} lần</p>
        </div>
        <div className="nb-card p-4">
          <p className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
            Trung bình mỗi thiệp
          </p>
          <p className="mt-1 text-2xl font-extrabold">{formatVnNumber(TEMPLATE_META.avgCredits)} cr</p>
        </div>
        <div className="nb-card p-4">
          <p className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
            Tổng 3 lượt chạy thật
          </p>
          <p className="mt-1 text-2xl font-extrabold">{formatVnNumber(TEMPLATE_META.totalCredits)} cr</p>
        </div>
      </section>

      <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="nb-card min-w-0 p-5 lg:col-span-5">
          <h2 className="text-lg font-extrabold">Ai sẽ dùng và vì sao không tự làm?</h2>
          <div className="mt-3 space-y-3 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
            {TEMPLATE_META.whoAndWhy.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="nb-card min-w-0 p-5 lg:col-span-7">
          <h2 className="text-lg font-extrabold">7 trường nhập cho người mới dùng lần đầu</h2>
          <p className="mt-1 text-xs" style={{ color: "var(--muted-foreground)" }}>
            Mỗi câu hỏi ghi rõ định dạng và ví dụ mẫu ngay trong nút Hỏi trên canvas.
          </p>
          <div className="mt-3 overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr className="border-b-2" style={{ borderColor: "var(--border)" }}>
                  <th className="py-2 pr-2 font-bold">Mục</th>
                  <th className="py-2 pr-3 font-bold">Thông tin cần điền</th>
                  <th className="py-2 pr-3 font-bold">Loại ô</th>
                  <th className="py-2 font-bold">Ví dụ mẫu</th>
                </tr>
              </thead>
              <tbody>
                {INPUT_FIELDS.map((field) => (
                  <tr
                    key={field.key}
                    className="border-b last:border-b-0"
                    style={{ borderColor: "color-mix(in srgb, var(--border) 25%, transparent)" }}
                  >
                    <td className="py-2 pr-2 font-bold">{field.order}</td>
                    <td className="py-2 pr-3 font-semibold">{field.label}</td>
                    <td className="py-2 pr-3 whitespace-nowrap">{field.type}</td>
                    <td className="py-2" style={{ color: "var(--muted-foreground)" }}>
                      {field.example}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
