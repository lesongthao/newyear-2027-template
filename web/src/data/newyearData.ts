export interface GreetingCardResult {
  id: string;
  brand: string;
  industry: string;
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  styleNote: string;
  year: string;
  recipient: string;
  message: string;
  signature: string;
  imagePath: string;
  canvasPath: string;
  creditWrite: number;
  creditImage: number;
  creditTotal: number;
  checks: string[];
}

export interface InputFieldSpec {
  order: string;
  key: string;
  label: string;
  type: string;
  example: string;
  required: string;
}

export const TEMPLATE_META = {
  title: "Thiệp chúc mừng năm mới 2027 cá nhân hóa",
  subtitle:
    "Nhập 6 dòng thông tin và tải 1 logo thương hiệu để xuất thiệp năm mới Dương lịch đúng màu nhận diện, đúng tên người nhận và đúng dấu tiếng Việt.",
  workflowUrl:
    "https://dream.vita.day/brands/cf89355c-a837-4ec2-be19-15f1a87c0287/workflows/46452872-4519-4112-a453-9fb5b7e6a0ad",
  runUrl:
    "https://dream.vita.day/brands/cf89355c-a837-4ec2-be19-15f1a87c0287/workflows/46452872-4519-4112-a453-9fb5b7e6a0ad?run=c3eb7063-7df6-4efa-937e-39cb9d17747b",
  jsonPath: "./assets/workflow/newyear-greeting-card-template.json",
  canvasPath: "./assets/results/canvas_newyear_2027.png",
  workspaceNote: "Đã chia sẻ trong thương hiệu Vinsmart Future trên Vita Dream (kèm bản xuất JSON để nhập lại bất kỳ lúc nào).",
  ratio: "4:5 (1216 x 1520 px)",
  totalCredits: 1904,
  avgCredits: 635,
  totalBrands: 3,
  editsInside: 0,
  whoAndWhy: [
    "Đội ngũ chăm sóc khách hàng, đối ngoại (PR), kinh doanh B2B và marketing tại doanh nghiệp vừa đến lớn sẽ dùng template này mỗi dịp cuối năm Dương lịch để gửi thiệp riêng cho từng khách hàng VIP và đối tác.",
    "Thay vì tự mở phần mềm thiết kế gõ tay, canh lại màu, kiểm dấu tiếng Việt và sửa bố cục hàng chục lần cho từng người nhận, họ chỉ cần thay tên, lời chúc, logo rồi bấm chạy để nhận ngay ảnh sắc nét chuẩn nhận diện trong khoảng 1 phút mà không cần biết kỹ thuật thiết kế hay câu lệnh AI.",
  ],
};

export const INPUT_FIELDS: InputFieldSpec[] = [
  {
    order: "1",
    key: "brand_name",
    label: "Tên thương hiệu và ngành hàng",
    type: "Văn bản",
    example: "Vinmec - Hệ thống Y tế",
    required: "Bắt buộc",
  },
  {
    order: "2",
    key: "brand_colors",
    label: "Mã màu nhận diện HEX và phong cách",
    type: "Văn bản",
    example: "#005BAA xanh y tế, #FFFFFF trắng, #D4AF37 vàng champagne",
    required: "Bắt buộc",
  },
  {
    order: "3",
    key: "new_year",
    label: "Năm mới Dương lịch (năm sau chỉ đổi ô này)",
    type: "Văn bản",
    example: "2027",
    required: "Bắt buộc",
  },
  {
    order: "4",
    key: "recipient_name",
    label: "Tên và chức danh người nhận thiệp",
    type: "Văn bản",
    example: "TS. BS. Nguyễn Minh Quân - Bệnh viện Đối tác Quốc tế",
    required: "Bắt buộc",
  },
  {
    order: "5",
    key: "greeting_message",
    label: "Lời chúc nguyên văn tiếng Việt (1 đến 2 câu)",
    type: "Văn bản",
    example: "Kính chúc Bác sĩ và gia đình năm mới 2027 dồi dào sức khỏe...",
    required: "Bắt buộc",
  },
  {
    order: "6",
    key: "sender_signature",
    label: "Chữ ký người hoặc đơn vị gửi",
    type: "Văn bản",
    example: "Ban Lãnh đạo Hệ thống Y tế Vinmec",
    required: "Bắt buộc",
  },
  {
    order: "7",
    key: "brand_logo",
    label: "Tệp logo thương hiệu (PNG hoặc JPG)",
    type: "Tải tệp lên",
    example: "vinmec_logo.png (nền sạch, rõ nét)",
    required: "Bắt buộc",
  },
];

export const GREETING_RESULTS: GreetingCardResult[] = [
  {
    id: "vinmec",
    brand: "Vinmec",
    industry: "Y tế và bệnh viện",
    primaryColor: "#005BAA",
    secondaryColor: "#FFFFFF",
    accentColor: "#D4AF37",
    styleNote: "Xanh y tế, trắng tinh khiết, vàng champagne; tối giản sang trọng",
    year: "2027",
    recipient: "TS. BS. Nguyễn Minh Quân - Bệnh viện Đối tác Quốc tế",
    message:
      "Kính chúc Bác sĩ và gia đình năm mới 2027 dồi dào sức khỏe, vững tâm cống hiến và tiếp tục đồng hành vì cộng đồng khỏe mạnh.",
    signature: "Ban Lãnh đạo Hệ thống Y tế Vinmec",
    imagePath: "./assets/results/run1_vinmec_2027.png",
    canvasPath: "./assets/results/canvas_run1_vinmec.png",
    creditWrite: 35,
    creditImage: 603,
    creditTotal: 638,
    checks: [
      "Giữ đúng logo Vinmec ở đỉnh thiệp",
      "Đúng bảng màu #005BAA, #FFFFFF, #D4AF37",
      "Chữ tiếng Việt chuẩn dấu nguyên văn 100%",
      "Đúng năm 2027, không có hoa mai/hoa đào/lì xì",
    ],
  },
  {
    id: "cocoon",
    brand: "Cocoon Vietnam",
    industry: "Mỹ phẩm thuần chay",
    primaryColor: "#6B4C2A",
    secondaryColor: "#F6F0E6",
    accentColor: "#C9A24B",
    styleNote: "Nâu bí đao, kem ấm, vàng đồng; tự nhiên thanh lịch",
    year: "2027",
    recipient: "Chị Trần Thảo Vy - Quản lý Chuỗi Cửa hàng Hasaki",
    message:
      "Chúc chị Thảo Vy một năm mới 2027 rạng rỡ, bình an và cùng Cocoon lan tỏa vẻ đẹp thuần chay bền vững.",
    signature: "Đội ngũ Cocoon Original Vietnam",
    imagePath: "./assets/results/run2_cocoon_2027.png",
    canvasPath: "./assets/results/canvas_run2_cocoon.png",
    creditWrite: 29,
    creditImage: 603,
    creditTotal: 632,
    checks: [
      "Giữ đúng logo Cocoon Original Vietnam",
      "Đúng bảng màu #6B4C2A, #F6F0E6, #C9A24B",
      "Chữ tiếng Việt chuẩn dấu nguyên văn 100%",
      "Đúng năm 2027, không có hoa mai/hoa đào/lì xì",
    ],
  },
  {
    id: "vinfast",
    brand: "VinFast",
    industry: "Ô tô điện và công nghệ xanh",
    primaryColor: "#0B1F3A",
    secondaryColor: "#00A8E8",
    accentColor: "#D8E2EE",
    styleNote: "Xanh navy sâu, xanh điện, bạc chrome; công nghệ hiện đại",
    year: "2027",
    recipient: "Ông Phạm Đức Anh - Giám đốc Đại lý VinFast Miền Nam",
    message:
      "Kính chúc Ông và đội ngũ năm mới 2027 bứt phá mọi giới hạn, cùng VinFast tăng tốc trên hành trình xanh.",
    signature: "Ban Lãnh đạo VinFast Việt Nam",
    imagePath: "./assets/results/run3_vinfast_2027.png",
    canvasPath: "./assets/results/canvas_run3_vinfast.png",
    creditWrite: 31,
    creditImage: 603,
    creditTotal: 634,
    checks: [
      "Giữ đúng biểu tượng chữ V của VinFast",
      "Đúng bảng màu #0B1F3A, #00A8E8, #D8E2EE",
      "Chữ tiếng Việt chuẩn dấu nguyên văn 100%",
      "Đúng năm 2027, không có hoa mai/hoa đào/lì xì",
    ],
  },
];

export const REUSE_STEPS = [
  {
    step: "Bước 1",
    title: "Giữ nguyên toàn bộ luồng 3 bước",
    detail: "Không mở hoặc chỉnh sửa câu lệnh ở bước Viết và bước Hình ảnh. Mọi quy tắc khóa dấu tiếng Việt và loại trừ họa tiết Tết Nguyên đán đều giữ cố định.",
  },
  {
    step: "Bước 2",
    title: "Đổi duy nhất ô số 3 từ 2027 sang 2028",
    detail: "Khi chạy cho mùa lễ năm sau, chỉ nhập số năm mới vào câu hỏi số 3 và cập nhật lời chúc có chứa năm mới ở câu hỏi số 5.",
  },
  {
    step: "Bước 3",
    title: "Bấm chạy và xuất ảnh in ấn hoặc gửi email",
    detail: "Ảnh xuất ra kích thước dọc 4:5 (1216 x 1520 px), đủ sắc nét để gửi qua Zalo, email đối tác hoặc đăng mạng xã hội.",
  },
];

export function formatVnNumber(value: number): string {
  return value.toLocaleString("vi-VN");
}
