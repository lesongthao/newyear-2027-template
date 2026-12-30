import { useEffect, useState } from "react";
import { Moon, RefreshCw, Sun } from "lucide-react";
import { REUSE_STEPS, TEMPLATE_META } from "./data/newyearData";
import { LightboxModal } from "./components/LightboxModal";
import { OverviewTab } from "./components/OverviewTab";
import { ResultsTab } from "./components/ResultsTab";

type ActiveTab = "overview" | "results" | "reuse";

const TABS: { id: ActiveTab; label: string }[] = [
  { id: "overview", label: "Tổng quan và Link" },
  { id: "results", label: "Kết quả 3 thương hiệu" },
  { id: "reuse", label: "Tái sử dụng 2028" },
];

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>("overview");
  const [isDark, setIsDark] = useState(false);
  const [lightbox, setLightbox] = useState<{ url: string; title: string; caption: string } | null>(
    null
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const openLightbox = (url: string, title: string, caption: string) => {
    setLightbox({ url, title, caption });
  };

  return (
    <div className="nb-dot-grid flex min-h-screen flex-col">
      <header
        className="sticky top-0 z-30 border-b-2"
        style={{ backgroundColor: "var(--secondary-background)", borderColor: "var(--border)" }}
      >
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="nb-badge" style={{ backgroundColor: "var(--accent-gold)", color: "#0b1220" }}>
                Tết Dương lịch 2027
              </span>
              <span className="text-xs font-semibold" style={{ color: "var(--muted-foreground)" }}>
                Đề 1 trên 6
              </span>
            </div>
            <h1 className="mt-1 truncate text-base font-extrabold sm:text-xl">
              {TEMPLATE_META.title}
            </h1>
          </div>

          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            className="nb-btn shrink-0 px-3 py-2 text-xs sm:text-sm"
            style={{ backgroundColor: "var(--surface-muted)", color: "var(--foreground)" }}
            aria-label={isDark ? "Chuyển sang nền sáng" : "Chuyển sang nền tối"}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            <span className="hidden sm:inline">{isDark ? "Nền sáng" : "Nền tối"}</span>
          </button>
        </div>

        <nav
          aria-label="Điều hướng chính"
          className="mx-auto flex w-full max-w-6xl gap-2 overflow-x-auto px-4 pb-3 sm:px-6"
        >
          {TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className="nb-btn shrink-0 whitespace-nowrap px-3.5 py-1.5 text-xs sm:text-sm"
                style={{
                  backgroundColor: active ? "var(--main)" : "var(--surface-muted)",
                  color: active ? "var(--main-foreground)" : "var(--foreground)",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        {activeTab === "overview" && <OverviewTab onOpenLightbox={openLightbox} />}
        {activeTab === "results" && <ResultsTab onOpenLightbox={openLightbox} />}
        {activeTab === "reuse" && (
          <div className="space-y-5">
            <section className="nb-card p-5 sm:p-6">
              <div className="flex items-center gap-2.5">
                <RefreshCw className="h-5 w-5 shrink-0" style={{ color: "var(--main)" }} />
                <h2 className="text-xl font-extrabold">Cách tái sử dụng cho năm 2028 và các năm sau</h2>
              </div>
              <p className="mt-2 text-sm" style={{ color: "var(--muted-foreground)" }}>
                Không có số năm cố định nào được viết cứng trong câu lệnh dựng ảnh. Toàn bộ tiêu đề năm mới đều đọc trực tiếp từ ô nhập số 3.
              </p>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                {REUSE_STEPS.map((item) => (
                  <div key={item.step} className="nb-card-flat p-4">
                    <span className="nb-badge" style={{ backgroundColor: "var(--accent-gold)", color: "#0b1220" }}>
                      {item.step}
                    </span>
                    <h3 className="mt-2.5 text-base font-extrabold">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed" style={{ color: "var(--muted-foreground)" }}>
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            <section className="nb-card p-5 sm:p-6">
              <h2 className="text-lg font-extrabold">Quy tắc loại trừ đã khóa cứng trong template</h2>
              <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="nb-card-flat p-4 text-sm">
                  <p className="font-bold">Được phép xuất hiện</p>
                  <p className="mt-1" style={{ color: "var(--muted-foreground)" }}>
                    Pháo hoa mảnh tối giản, ánh sao bokeh nhẹ, hình khối thủy tinh hiện đại, sắc vàng champagne tinh tế hòa với màu nhận diện của thương hiệu.
                  </p>
                </div>
                <div className="nb-card-flat p-4 text-sm">
                  <p className="font-bold">Chặn tuyệt đối (tránh nhầm Tết Nguyên đán)</p>
                  <p className="mt-1" style={{ color: "var(--muted-foreground)" }}>
                    Hoa mai vàng, hoa đào hồng, phong bao lì xì, bánh chưng, dưa hấu đỏ, đèn lồng đỏ, câu đối đỏ và chữ Tết.
                  </p>
                </div>
              </div>
            </section>
          </div>
        )}
      </main>

      <footer
        className="border-t-2"
        style={{ backgroundColor: "var(--secondary-background)", borderColor: "var(--border)" }}
      >
        <div className="mx-auto flex w-full max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-4 text-xs sm:px-6">
          <span className="font-semibold">Tác giả: Lê Sông Thao (Mã HV: 2A202603534)</span>
          <a href={TEMPLATE_META.runUrl} target="_blank" rel="noreferrer" className="font-bold underline underline-offset-4">
            Xem lượt chạy thật trên Vita Dream
          </a>
        </div>
      </footer>

      <LightboxModal
        imageUrl={lightbox?.url ?? null}
        title={lightbox?.title ?? ""}
        caption={lightbox?.caption ?? ""}
        onClose={() => setLightbox(null)}
      />
    </div>
  );
}
