import {
  BAY_AREA_211_URL,
  IRS_GET_TRANSCRIPT_URL,
  SCCHA_RESIDENT_TENANT_PORTAL_URL,
  SCCHA_TENANT_PORTAL_URL,
} from '../data/housingData';
import { TranslationBundle } from './types';

export const VI_TRANSLATIONS: TranslationBundle = {
  languageName: 'Tiếng Việt',
  switcher: {
    label: 'Ngôn ngữ',
    groupAriaLabel: 'Chọn ngôn ngữ',
  },
  nav: {
    guide: 'Hướng dẫn',
    scamShield: 'Chống lừa đảo',
    simulator: 'Mô phỏng',
    advocate: 'Hỗ trợ',
    materials: 'Tài liệu',
    voice: 'Đọc to',
    stopVoice: 'Dừng đọc',
    privacy: 'Quyền riêng tư & Bảo mật',
    sharedDevice: 'Thiết bị công cộng',
    syncedPrivacy: 'Đã đồng bộ · Riêng tư',
    primaryNavAria: 'Điều hướng chính',
  },
  notices: {
    dismiss: 'Đóng',
    voiceUnsupported: 'Trình duyệt này không hỗ trợ đọc to bằng giọng nói.',
    voiceUnavailable: 'Không thể bắt đầu đọc to bằng giọng nói trên thiết bị này.',
  },
  guide: {
    eyebrow: 'Hướng dẫn cộng đồng độc lập · Lộ trình WeHOPE, HomeFirst & SCCHA',
    heroTitle: 'Hành trình từ nơi ở tạm thời đến mái ấm lâu dài',
    heroIntroPrefix:
      'Hướng dẫn cộng đồng độc lập về lộ trình nhà ở cùng WeHOPE (We Help Other People Excel), SCCHA và ',
    heroIntroAnd: '',
    heroIntroSuffix:
      'Nơi trú ẩn tạm thời và bãi đỗ xe an toàn giúp bạn ổn định trước mắt—hãy làm theo 4 bước này để chuẩn bị giấy tờ, đăng ký trên SCCHA RentCafé (HCV & PBV) và kiểm tra giới thiệu từ cơ quan đối tác cho các Phiếu Mục Đích Đặc Biệt (Mainstream, HUD-VASH và FUP/FYI).',
    stepsCompleteOf: 'bước hoàn thành',
    resetProgress: 'Đặt lại tiến độ',
    progressAria: 'Tiến độ chuẩn bị hồ sơ nhà ở',
    privacySafeNotice:
      'An toàn riêng tư: Không bao giờ nhập tên thật, số An sinh Xã hội hoặc mã HMIS vào công cụ này. Tiến độ chỉ lưu trên thiết bị này.',
    heroImageAlt:
      'Khu căn hộ có sân trong ngập nắng ở Bắc California với hiên gỗ và cây ô liu',
    heroImageCaption:
      'Nhà ở lâu dài ổn định bắt đầu từ Tiếp nhận Điều phối (Coordinated Entry) và hồ sơ hoạt động trên SCCHA RentCafé.',
    sectionTitle: 'Hướng dẫn 4 bước chuẩn bị hồ sơ nhà ở',
    tapAnyStep: 'Chạm vào từng bước để xem chi tiết',
    stepBadgePrefix: 'BƯỚC 0',
    subStepsLabel: 'Bước nhỏ',
    completeLabel: 'Hoàn tất',
    openStep: 'Mở bước',
    completedBtn: 'Đã xong',
    markCompleteBtn: 'Đánh dấu hoàn tất',
    mythsTitle: 'Hiểu lầm và Thực tế về nhà ở',
    mythsSubtitle:
      'Hiểu rõ cách hoạt động thực tế của các danh sách nhà ở tại Quận Santa Clara và San Mateo.',
    mythPrefix: 'Hiểu lầm:',
    realityPrefix: 'Thực tế:',
    quickJumpTitle: 'Công cụ truy cập nhanh',
    quickJumpSubtitle:
      'Mở hội thảo cho cư dân & điều phối viên, xuất bản tóm tắt PDF hoặc thực hành cổng thông tin.',
    quickJumpNavigator: 'Hội thảo & Trợ lý Nhà ở',
    quickJumpExport: 'Xuất tóm tắt hồ sơ / PDF',
    quickJumpSimulator: 'Thực hành mô phỏng RentCafé',
    quickJumpScamShield: 'Kiểm tra nhanh Chống lừa đảo',
    exportSummaryBtn: 'Xuất PDF / In',
    steps: [
      {
        id: 1,
        title: 'Bước 1: Chuẩn bị giấy tờ cốt lõi',
        time: '15–30 phút',
        summary:
          'Chuẩn bị giấy tờ tùy thân có ảnh, xác minh An sinh Xã hội và bằng chứng thu nhập hoặc trợ cấp.',
        details: [
          'Giấy tờ tùy thân có ảnh do chính phủ cấp (Thẻ ID California hoặc Bằng lái xe). Chưa có thẻ? Hãy hỏi nhân viên hồ sơ mẫu cấp thẻ ID miễn phí của DMV (Mẫu DL 933).',
          'Thẻ An sinh Xã hội hoặc bản in trợ cấp chính thức từ SSA.',
          'Bằng chứng thu nhập (thư quyết định SSI/SSDI, cuống lương, GA/CalWORKs hoặc Bản cam kết Không có Thu nhập).',
        ],
      },
      {
        id: 2,
        title: 'Bước 2: Mở khóa mọi lựa chọn RentCafé',
        time: '20 phút',
        summary:
          'Đăng ký trên SCCHA RentCafé (HCV & PBV) và hỏi nhân viên hồ sơ về giới thiệu từ đối tác cho các phiếu đặc biệt.',
        details: [
          'Đừng chỉ chọn ô Section 8 (HCV) tiêu chuẩn—hãy chọn thêm Phiếu theo Dự án (PBV) và Ưu tiên Địa phương Quận Santa Clara.',
          'Các Phiếu Mục Đích Đặc Biệt (Mainstream cho người khuyết tật, HUD-VASH qua VA cho cựu chiến binh, FUP/FYI qua DFCS cho thanh niên 18–24) cần giấy giới thiệu từ cơ quan đối tác chứ không phải ô chọn mở trên RentCafé.',
        ],
      },
      {
        id: 3,
        title: 'Bước 3: Gia hạn mỗi 6 tháng',
        time: '5 phút',
        summary:
          'Đăng nhập cổng nhà ở và cập nhật thông tin liên hệ mỗi 6 tháng để hồ sơ luôn còn hiệu lực.',
        details: [
          'Nếu đổi số điện thoại hoặc nơi trú ẩn, hãy cập nhật hồ sơ ngay để không bỏ lỡ thư mời ghép nối nhà ở.',
          'Sử dụng địa chỉ email cá nhân lâu dài thay vì email tạm thời tại nơi trú ẩn.',
        ],
      },
      {
        id: 4,
        title: 'Bước 4: Ký hợp đồng & Hỗ trợ tiền đặt cọc',
        time: '1–2 tuần',
        summary:
          'Khi được ghép nối căn hộ, kết hợp phiếu hỗ trợ tiền thuê với chương trình trợ giúp tiền đặt cọc.',
        details: [
          'Trong khi WeHOPE cung cấp chỗ ở tạm thời và điều hướng, các đối tác như HomeFirst hỗ trợ riêng tiền đặt cọc an ninh khi bạn đã có thư ghép căn hộ.',
          'Mang thư ghép nối đến gặp nhân viên hồ sơ ngay để bắt đầu yêu cầu hỗ trợ tiền đặt cọc.',
        ],
      },
    ],
    myths: [
      {
        myth: '“Ở trong nơi trú ẩn hoặc bãi đỗ xe an toàn là tự động được xếp hàng chờ căn hộ.”',
        reality:
          'Chỗ ở tạm thời giúp bạn ổn định, nhưng bạn chỉ vào nhóm chờ nhà ở lâu dài khi chủ động hoàn thành Tiếp nhận Điều phối và đăng ký trên SCCHA RentCafé.',
      },
      {
        myth: '“Một cơ quan sẽ lo hết từ chỗ ở tạm, tiền thuê hàng tháng đến tiền đặt cọc.”',
        reality:
          'Mỗi đối tác phụ trách một phần riêng: WeHOPE lo chỗ ở tạm thời và hướng dẫn, SCCHA cấp phiếu tiền thuê hàng tháng, còn đối tác như HomeFirst hỗ trợ tiền đặt cọc.',
      },
      {
        myth: '“Chỉ cần đánh dấu một ô trên RentCafé là đã tham gia mọi chương trình nhà ở.”',
        reality:
          'Trên RentCafé hãy đăng ký HCV trước rồi thêm các danh sách PBV đủ điều kiện và Ưu tiên Địa phương; đồng thời hỏi nhân viên hồ sơ về giới thiệu đối tác cho Phiếu Mục Đích Đặc Biệt (Mainstream, HUD-VASH qua VA, FUP/FYI qua DFCS).',
      },
    ],
    cesComparison: {
      eyebrow: 'Quận Santa Clara · So sánh hai hệ thống nhà ở',
      title: 'Hệ thống Tiếp nhận Điều phối (CES) so với Phiếu Section 8',
      intro:
        'Hệ thống Tiếp nhận Điều phối (CES) là mạng lưới giới thiệu tại địa phương dành cho người vô gia cư, trong khi Section 8 là chương trình trợ cấp tiền thuê nhà liên bang dựa trên thu nhập thấp. Tại Quận Santa Clara, hai hệ thống này phục vụ mục đích khác nhau, sử dụng phương thức xét chọn khác nhau và cung cấp các loại hỗ trợ nhà ở khác nhau.',
      tableTitle: 'Những điểm khác biệt chính',
      colFeature: 'Tiêu chí',
      colCes: 'Hệ thống Tiếp nhận Điều phối (CES)',
      colSection8: 'Phiếu Section 8 (SCCHA)',
      rows: [
        {
          feature: 'Mục đích chính',
          ces: 'Ghép nối cư dân vô gia cư với nhà ở hỗ trợ và nơi trú ẩn',
          section8: 'Giúp các hộ gia đình thu nhập thấp chi trả tiền thuê nhà trên thị trường tư nhân',
        },
        {
          feature: 'Cơ quan quản lý',
          ces: 'Văn phòng Nhà ở Hỗ trợ Quận Santa Clara (Santa Clara County Office of Supportive Housing)',
          section8: 'Cơ quan Quản lý Nhà ở Quận Santa Clara — Santa Clara County Housing Authority (SCCHA)',
        },
        {
          feature: 'Điều kiện tham gia',
          ces: 'Phải đang vô gia cư hoặc đang tránh bạo lực gia đình',
          section8: 'Phải đáp ứng giới hạn thu nhập thấp (không bắt buộc phải vô gia cư)',
        },
        {
          feature: 'Phương thức xét chọn',
          ces: 'Điểm dễ tổn thương (ưu tiên người có nhu cầu cao nhất trước)',
          section8: 'Rút thăm ngẫu nhiên từ danh sách quan tâm trực tuyến',
        },
        {
          feature: 'Dịch vụ hỗ trợ kèm theo',
          ces: 'Có bao gồm (thường kết hợp nhà ở với quản lý hồ sơ)',
          section8: 'Không bao gồm (chỉ hỗ trợ thanh toán tiền thuê nhà)',
          cesStatus: 'included',
          section8Status: 'not-included',
        },
      ],
      howItWorksTitle: 'Cách thức hoạt động của từng hệ thống',
      howItWorks: [
        {
          title: 'Hệ thống Tiếp nhận Điều phối (CES)',
          body: 'CES đóng vai trò là cánh cửa tiếp nhận trung tâm cho các dịch vụ hỗ trợ người vô gia cư tại Quận Santa Clara. Sau khi bạn hoàn thành đánh giá mức độ dễ tổn thương (VI-SPDAT) tại một điểm tiếp nhận địa phương, tên của bạn sẽ được đưa vào Hàng đợi Cộng đồng (Community Queue). Khi có suất trống tại tòa nhà Nhà ở Hỗ trợ Lâu dài, chương trình Tái định cư Nhanh hoặc nơi trú ẩn, hệ thống sẽ ghép nối với người có điểm dễ tổn thương cao nhất và phù hợp tiêu chí cụ thể.',
        },
        {
          title: 'Phiếu Section 8',
          body: 'Tên chính thức là Phiếu Lựa chọn Nhà ở (HCV) hoặc Phiếu theo Dự án (PBV), Section 8 là khoản trợ cấp tài chính dài hạn, trong đó bạn thường đóng khoảng 30% thu nhập hàng tháng đã điều chỉnh cho tiền thuê nhà (tùy theo mức chuẩn thanh toán, tiền thuê tối thiểu và việc giá thuê căn hộ có vượt chuẩn thanh toán của SCCHA hay không). Bạn không cần phải là người vô gia cư để đủ điều kiện. Vì nhu cầu rất cao, SCCHA chọn người nộp đơn trên danh sách công khai bằng rút thăm ngẫu nhiên từ Cổng Ứng viên (Applicant Portal).',
        },
        {
          title: 'Cách hai hệ thống giao thoa',
          body: 'Đôi khi, một căn hộ nhà ở hỗ trợ được ghép nối qua CES lại được tài trợ bằng một phiếu đặc biệt của SCCHA (chẳng hạn phiếu Mainstream hoặc VASH). Trong những trường hợp đó, CES xử lý việc giới thiệu dựa trên nhu cầu của bạn và SCCHA tiếp nhận sau đó để làm thủ tục phiếu hỗ trợ—nghĩa là bạn không cần phải trúng rút thăm Section 8 thông thường để nhận phiếu này.',
        },
      ],
    },
    zeroIncomeGuide: {
      eyebrow: 'Hỗ trợ giấy tờ Bước 1 · Xác minh thu nhập $0',
      title: 'Xác minh Không Có Thu Nhập: Hướng dẫn chính thức & Lựa chọn miễn phí',
      intro:
        'Nếu hiện tại bạn không có lương, trợ cấp hay thu nhập định kỳ, cơ quan nhà ở hoặc chủ nhà có thể yêu cầu bằng chứng bằng văn bản về mức thu nhập $0. Hãy chọn một trong các lựa chọn miễn phí chính thức và tại địa phương dưới đây—bạn không bao giờ cần trả tiền để lấy mẫu biểu.',
      guidanceTitle: 'Hướng dẫn quan trọng về quyền riêng tư & giấy tờ',
      guidancePoints: [
        'Hỏi mẫu miễn phí chính thức trước: SCCHA, Cơ quan Nhà ở San Mateo và hầu hết khu căn hộ đều có sẵn mẫu Tuyên bố / Chứng nhận Không có Thu nhập miễn phí và thường ưu tiên mẫu riêng của họ.',
        'Không bao giờ trả phí cho biểu mẫu hoặc danh sách chờ: Mẫu tuyên bố của cơ quan nhà ở, thư xác nhận của nhân viên hồ sơ và bản in trợ cấp đều hoàn toàn miễn phí 100%.',
        'Bảo vệ thông tin cá nhân & chờ trước khi ký: Không bao giờ nhập số An sinh Xã hội (SSN) vào trang web bên ngoài chưa được xác minh. Nếu cơ quan yêu cầu công chứng, hãy chờ ký trước mặt Công chứng viên (Notary Public).',
      ],
      alternatesTitle: 'Các lựa chọn miễn phí để chứng minh thu nhập $0',
      alternatesSubtitle:
        'Hãy bắt đầu bằng lựa chọn miễn phí phù hợp với nơi đang yêu cầu xác minh thu nhập của bạn.',
      alternates: [
        {
          id: 'agency-form',
          costLabel: 'Miễn phí · Hỏi trước',
          title: 'Mẫu Không Có Thu Nhập chính thức của Cơ quan Nhà ở hoặc Chủ nhà',
          bestFor: 'Phù hợp nhất cho đơn SCCHA Section 8, PBV hoặc thuê căn hộ',
          description:
            'Yêu cầu mẫu Declaration / Certification of Zero Income do chính cơ quan nhà ở hoặc ban quản lý căn hộ cấp. Hoàn toàn miễn phí và đúng chuẩn hồ sơ của họ.',
          actionLabel: 'Gọi SCCHA (408) 275-8770',
          actionHref: 'tel:4082758770',
          isExternal: false,
        },
        {
          id: 'benefits-printout',
          costLabel: 'Miễn phí · Cổng chính thức',
          title: 'Bản in trạng thái trợ cấp BenefitsCal hoặc An sinh Xã hội (SSA)',
          bestFor: 'Phù hợp khi cơ quan cần chứng minh không có trợ cấp tiền mặt',
          description:
            'Tải miễn phí bản tóm tắt trợ cấp hoặc thư xác minh từ BenefitsCal hoặc tài khoản SSA cho thấy mức trợ cấp tiền mặt hiện tại là $0 hoặc chỉ có hỗ trợ phi tiền lương.',
          actionLabel: 'Truy cập BenefitsCal.com',
          actionHref: 'https://benefitscal.com/',
          isExternal: true,
        },
        {
          id: 'legal-aid',
          costLabel: 'Miễn phí · Tư vấn pháp lý',
          title: 'Hỗ trợ pháp lý miễn phí về bản cam kết thu nhập',
          bestFor: 'Phù hợp nếu chủ nhà hoặc tòa án yêu cầu bản cam kết có công chứng',
          description:
            'Law Foundation of Silicon Valley và Bay Area Legal Aid cung cấp tư vấn nhà ở miễn phí và hỗ trợ kiểm tra bản cam kết không có thu nhập an toàn.',
          actionLabel: 'Gọi Law Foundation (408) 280-2424',
          actionHref: 'tel:4082802424',
          isExternal: false,
        },
      ],
    },
    scchaZeroIncomeGuide: {
      eyebrow: 'Danh sách kiểm tra SCCHA · Thư không khai thuế IRS & Thu nhập $0',
      title: 'Hướng dẫn xác minh thu nhập $0 của SCCHA',
      subtitle:
        'Thực hiện theo các bước sau khi nộp Thư Xác Minh Không Khai Thuế của IRS (Verification of Non-filing Letter) cho Cơ quan Quản lý Nhà ở Quận Santa Clara (SCCHA).',
      eivNoteLabel: 'Lưu ý quan trọng',
      eivNoteBody:
        'SCCHA đối chiếu hồ sơ của bạn với hệ thống Xác minh Thu nhập Doanh nghiệp (EIV) của HUD. Thư không khai thuế chỉ xác nhận bạn không nộp tờ khai thuế, nhưng mọi khoản lương W-2, trợ cấp thất nghiệp hoặc An sinh Xã hội có trong EIV vẫn phải được khai báo.',
      completedOfLabel: 'bước đã xong',
      resetLabel: 'Đặt lại danh sách',
      allCompleteLabel: 'Đã đánh dấu hoàn tất cả 4 bước xác minh thu nhập $0 của SCCHA.',
      mainPhoneLabel: 'Tổng đài SCCHA',
      portalHotlineLabel: 'Đường dây nóng Cổng Người thuê',
      steps: [
        {
          id: 'irs-letter',
          title: '1. Lấy Thư Xác Minh Không Khai Thuế từ IRS',
          details:
            'Đăng nhập Tài khoản Cá nhân Trực tuyến của IRS (qua ID.me) để tải PDF ngay lập tức, hoặc gửi bưu điện/fax Mẫu IRS 4506-T với Ô 7 được đánh dấu và ghi 12/31/YYYY ở Dòng 9 (~10 ngày làm việc xử lý của IRS cộng thời gian chuyển thư; thư của năm thuế hiện tại thường có sau ngày 15 tháng 6).',
          linkText: 'Cổng IRS Get Transcript',
          linkUrl: IRS_GET_TRANSCRIPT_URL,
          linkDomain: 'www.irs.gov',
        },
        {
          id: 'zero-income-form',
          title: '2. Hoàn tất Biểu mẫu Thu nhập $0 của SCCHA',
          details:
            'Điền và ký Chứng nhận Không có Thu nhập (Zero Income Certification) trong bộ hồ sơ SCCHA. Mỗi người lớn (từ 18 tuổi) có thu nhập $0 phải tự khai báo riêng và lấy thư IRS riêng.',
        },
        {
          id: 'submit-packet',
          title: '3. Nộp đầy đủ hồ sơ trước hạn chót',
          details:
            'Tải tệp PDF của IRS và các biểu mẫu SCCHA đã ký cùng lúc qua Cổng Người thuê SCCHA (hoặc Cổng Ứng viên), hoặc nộp trực tiếp cho Chuyên viên Nhà ở của bạn.',
          linkText: 'Cổng Người thuê SCCHA',
          linkUrl: SCCHA_TENANT_PORTAL_URL,
          linkDomain: 'portal.scchousingauthority.org',
        },
        {
          id: 'confirm-receipt',
          title: '4. Lưu biên nhận & xác nhận đã tiếp nhận',
          details:
            'Lưu xác nhận tải lên từ cổng trực tuyến và liên hệ Chuyên viên Nhà ở của bạn hoặc gọi SCCHA theo số (408) 275-8770 (Đường dây nóng Cổng Người thuê: (888) 827-7090).',
        },
      ],
    },
    participantZeroIncomeGuide: {
      eyebrow: 'Người đang giữ phiếu Section 8 SCCHA · Quyền lợi & Các bước khi thu nhập $0',
      title: 'Đang có phiếu Section 8 nhưng thu nhập $0?',
      reassuranceTitle: 'Không có thu nhập KHÔNG làm bạn mất điều kiện',
      reassuranceBody:
        'Việc không có thu nhập không tự động khiến bạn mất quyền hưởng trợ cấp nhà ở Section 8 hay bị thu hồi phiếu—nó chỉ thay đổi cách tính phần tiền thuê bạn đóng và các giấy tờ bạn cần nộp.',
      intro:
        'Nếu bạn đã là người tham gia chương trình của Cơ quan Quản lý Nhà ở Quận Santa Clara (SCCHA), đây là những việc bạn có thể làm ngay:',
      lobbyNoticeLabel: 'Thông báo đóng cửa sảnh tiếp dân SCCHA',
      lobbyNoticeBody:
        'Sảnh tiếp dân (lobby) của SCCHA đóng cửa vào Thứ Sáu, ngày 18 tháng 12 năm 2026 và Thứ Hai, ngày 21 tháng 12 năm 2026. Bạn có thể nộp cập nhật qua Cổng Người thuê hoặc gọi (408) 275-8770.',
      actions: [
        {
          id: 'report-income-change',
          number: '01',
          title: '1. Báo cáo thay đổi thu nhập ngay lập tức',
          summary:
            'Đăng nhập vào Cổng Người thuê (Tenant Portal) để báo cáo thay đổi thu nhập ngay. Nếu bạn mất việc, ngừng nhận trợ cấp hoặc có thu nhập $0, SCCHA có thể tính lại phần tiền thuê nhà của bạn để bạn không bị kẹt phải trả mức tiền vượt quá khả năng chi trả.',
          linkText: 'Mở Cổng Người thuê SCCHA',
          linkUrl: SCCHA_RESIDENT_TENANT_PORTAL_URL,
          linkDomain: 'portal-scchousingauthority.securecafe.com',
        },
        {
          id: 'zero-income-certification',
          number: '02',
          title: '2. Chứng nhận Không Có Thu Nhập & Tiền Thuê Tối Thiểu',
          summary:
            'Cơ quan nhà ở sẽ kiểm tra định kỳ tình trạng thu nhập $0 và có chính sách miễn giảm nếu bạn không thể trả mức tiền thuê tối thiểu.',
          bullets: [
            {
              label: 'Biểu mẫu không có thu nhập',
              text: 'Cơ quan nhà ở thường yêu cầu các hộ gia đình có thu nhập $0 điền một bản "Chứng nhận Không Có Thu Nhập" (Zero-Income Certification) hoặc bảng hỏi ngắn mỗi vài tháng để giải thích cách trang trải nhu cầu cơ bản (như thực phẩm, đồ dùng cá nhân hoặc tiện ích)—ví dụ qua CalFresh, gia đình hỗ trợ hoặc chương trình cộng đồng.',
            },
            {
              label: 'Tiền thuê tối thiểu & miễn giảm khó khăn tài chính',
              text: 'Nhiều chương trình Section 8 có mức tiền thuê tối thiểu nhỏ (thường từ $0 đến $50/tháng). Nếu bạn thực sự không có thu nhập và không thể trả nổi mức tối thiểu đó, bạn có thể xin miễn giảm do khó khăn tài chính (financial hardship exemption) để tạm thời ngưng khoản này.',
            },
          ],
        },
        {
          id: 'utility-allowances',
          number: '03',
          title: '3. Kiểm tra Trợ cấp Tiện ích (Utility Allowances)',
          summary:
            'Nếu bạn tự trả tiền điện, nước, gas và có thu nhập $0, bạn có thể đủ điều kiện nhận séc hoàn trả tiền tiện ích (một khoản thanh toán nhỏ hàng tháng giúp trang trải chi phí tiện ích cơ bản), tùy theo điều khoản phiếu và biểu mức trợ cấp tại địa phương.',
        },
        {
          id: 'reasonable-accommodation',
          number: '04',
          title: '4. Hỏi về Điều chỉnh Hợp lý (Nếu liên quan đến Khuyết tật)',
          summary:
            'Nếu tình trạng khuyết tật ảnh hưởng đến khả năng làm việc, chuẩn bị giấy tờ hoặc đáp ứng thời hạn báo cáo, bạn cũng có thể gửi yêu cầu điều chỉnh hợp lý (reasonable accommodation) qua Cổng Người thuê (ví dụ: xin gia hạn thời gian nộp mẫu không thu nhập hoặc cho phép người đại diện hỗ trợ xử lý hồ sơ).',
          linkText: 'Gửi yêu cầu qua Cổng Người thuê',
          linkUrl: SCCHA_RESIDENT_TENANT_PORTAL_URL,
          linkDomain: 'portal-scchousingauthority.securecafe.com',
        },
        {
          id: 'local-help-211',
          number: '05',
          title: '5. Hỗ trợ tại địa phương khi không có thu nhập',
          summary:
            'Tại Quận Santa Clara, bạn có thể gọi 211 (hoặc truy cập trang web) để kết nối với hỗ trợ tiền thuê nhà khẩn cấp, chương trình thực phẩm (như CalFresh), giảm giá điện gas (như chương trình CARE/REACH của PG&E) và trợ cấp tiền mặt General Assistance (GA).',
          linkText: 'Truy cập 211 Bay Area',
          linkUrl: BAY_AREA_211_URL,
          linkDomain: '211bayarea.org',
          phoneLabel: 'Gọi 211 (Hỗ trợ địa phương 24/7)',
          phoneHref: 'tel:211',
        },
      ],
      specialistTitle: 'Nhắn tin cho Chuyên viên Nhà ở hoặc gọi SCCHA',
      specialistBody:
        'Nếu bạn đã ở trong chương trình SCCHA, bạn cũng có thể nhắn trực tiếp cho Chuyên viên Nhà ở qua Cổng Người thuê hoặc gọi SCCHA theo số (408) 275-8770 để hỏi về điều chỉnh thu nhập $0.',
      tenantPortalBtnLabel: 'Mở Cổng Người thuê',
      callScchaLabel: 'Gọi SCCHA (408) 275-8770',
    },
  },
  stepDetail: {
    backToGuide: 'Quay lại Hướng dẫn 4 bước',
    jumpToStepAria: 'Chuyển đến bước',
    stepTabPrefix: 'Bước',
    stepPrefix: 'BƯỚC',
    ofWord: 'TRÊN',
    completedBtn: 'Đã hoàn tất',
    markStepCompleteBtn: 'Đánh dấu bước hoàn tất',
    subSectionsAria: 'Các phần nhỏ của bước',
    actionTipHeading: 'Mẹo thực hiện',
    previousBtn: 'Trước đó',
    nextSubStepBtn: 'Phần tiếp theo',
    continueToStepPrefix: 'Tiếp tục Bước',
    finishReturnBtn: 'Hoàn tất & Quay lại hướng dẫn',
    subSteps: [
      {
        id: '1.1',
        stepId: 1,
        subLabel: 'Bước 1.1',
        title: 'Bốn sự thật cốt lõi về Danh sách Quan tâm',
        readTime: 'Đọc 3 phút',
        summary:
          'Hiểu cách các danh sách nhà ở tại Quận Santa Clara vận hành thực tế trước khi điền đơn.',
        bullets: [
          'Sự thật 1 — Nơi trú ẩn tạm thời hoặc bãi đỗ xe an toàn giữ bạn an toàn, nhưng KHÔNG tự động đưa bạn vào danh sách nhà ở lâu dài.',
          'Sự thật 2 — SCCHA chọn người nộp đơn Section 8 / HCV bằng xổ số máy tính ngẫu nhiên, không theo số thứ tự nộp trước được trước.',
          'Sự thật 3 — Chỉ chọn một ô sẽ thu hẹp cơ hội; trên RentCafé hãy chọn HCV trước rồi PBV và Ưu tiên Địa phương, đồng thời hỏi nhân viên hồ sơ về giới thiệu đối tác cho Phiếu Mục Đích Đặc Biệt (Mainstream, HUD-VASH qua VA, FUP/FYI qua DFCS).',
          'Sự thật 4 — Mỗi cơ quan có vai trò riêng: WeHOPE hỗ trợ chỗ ở tạm và điều hướng, SCCHA cấp phiếu thuê nhà hàng tháng, và đối tác như HomeFirst lo tiền đặt cọc.',
        ],
        actionTip:
          'Ghi lại địa chỉ email cá nhân lâu dài và số điện thoại dự phòng trước khi mở bất kỳ cổng trực tuyến nào.',
      },
      {
        id: '1.2',
        stepId: 1,
        subLabel: 'Bước 1.2',
        title: 'Danh sách kiểm tra giấy tờ cốt lõi',
        readTime: 'Đọc 4 phút',
        summary:
          'Chuẩn bị giấy tờ tùy thân có ảnh, xác minh An sinh Xã hội và bằng chứng thu nhập hoặc trợ cấp.',
        bullets: [
          'Giấy tờ tùy thân có ảnh của chính phủ (Thẻ ID California hoặc Bằng lái xe). Chưa có? Hỏi nhân viên hồ sơ mẫu cấp thẻ ID miễn phí DMV (Mẫu DL 933).',
          'Thẻ An sinh Xã hội hoặc thư xác minh trợ cấp SSA chính thức (chỉ giữ bản giấy để nhập vào cổng chính thức).',
          'Bằng chứng Tổng Thu nhập Hàng năm trước thuế (thư SSI/SSDI, cuống lương, GA/CalWORKs hoặc Bản cam kết Không có Thu nhập).',
        ],
        actionTip:
          'Không bao giờ tải lên hoặc nhập số SSN hay ngày sinh vào các công cụ hỗ trợ không chính thức—chỉ dùng trực tiếp trên portal.scchousingauthority.org.',
      },
      {
        id: '2.1',
        stepId: 2,
        subLabel: 'Bước 2.1',
        title: 'Tạo tài khoản RentCafé & Quy tắc "Không có mã đăng ký"',
        readTime: 'Đọc 3 phút',
        summary:
          'Tạo tài khoản người nộp đơn SCCHA chính thức an toàn tại portal.scchousingauthority.org.',
        bullets: [
          'Khi được hỏi thư hoặc mã đăng ký, hãy chọn "I do NOT have a registration code" (Tôi KHÔNG có mã đăng ký) để tạo hồ sơ mới.',
          'Chọn ngôn ngữ bạn muốn (Tiếng Anh, Tiếng Tây Ban Nha hoặc Tiếng Việt) và nhập email cá nhân bạn thường xuyên kiểm tra.',
        ],
        actionTip:
          'Lưu tên đăng nhập và mật khẩu RentCafé trên giấy hoặc trình quản lý mật khẩu cá nhân—không bao giờ gửi qua tin nhắn.',
      },
      {
        id: '2.2',
        stepId: 2,
        subLabel: 'Bước 2.2',
        title: 'Mở khóa mọi phiếu đủ điều kiện (Chọn HCV trước!)',
        readTime: 'Đọc 4 phút',
        summary:
          'Đăng ký Phiếu Lựa Chọn Nhà Ở (HCV) trước, sau đó thêm PBV và các chương trình chuyên biệt.',
        bullets: [
          'Đăng ký danh sách quan tâm Phiếu Lựa Chọn Nhà Ở (HCV / Section 8) TRƯỚC TIÊN rồi mới chọn danh sách các khu nhà PBV.',
          'Đồng thời hỏi nhân viên hồ sơ về các Phiếu Mục Đích Đặc Biệt cần giới thiệu từ đối tác: Mainstream (18–61 tuổi khuyết tật), HUD-VASH (Cựu chiến binh qua VA) và FUP/FYI (Thanh niên bảo trợ 18–24 qua DFCS).',
          'Khai báo mọi nhu cầu khuyết tật hoặc hỗ trợ hợp lý (căn hộ tầng trệt, hỗ trợ nghe/nhìn hoặc người chăm sóc ở cùng) ngay khi nộp đơn.',
        ],
        actionTip:
          'Các căn hộ PBV gắn với từng khu nhà hỗ trợ cụ thể và thường gọi danh sách nhanh hơn HCV thông thường.',
      },
      {
        id: '3.1',
        stepId: 3,
        subLabel: 'Bước 3.1',
        title: 'Thói quen gia hạn hoạt động mỗi 6 đến 12 tháng',
        readTime: 'Đọc 2 phút',
        summary:
          'Giữ hồ sơ RentCafé luôn ở trạng thái hoạt động để không bị xóa khỏi danh sách chờ.',
        bullets: [
          'Đăng nhập vào cổng SCCHA RentCafé mỗi 6 đến 12 tháng để xác nhận bạn vẫn tiếp tục quan tâm.',
          'Đặt nhắc nhở lịch lặp lại mỗi 180 ngày hoặc nhờ nhân viên hồ sơ ghi chú lịch kiểm tra trong HMIS.',
        ],
        actionTip:
          'Hồ sơ không hoạt động có thể bị loại khỏi danh sách xổ số ngay cả khi hoàn cảnh nhà ở của bạn chưa thay đổi.',
      },
      {
        id: '3.2',
        stepId: 3,
        subLabel: 'Bước 3.2',
        title: 'Quy tắc cập nhật trong 15 ngày làm việc & Đổi liên hệ',
        readTime: 'Đọc 2 phút',
        summary:
          'Báo cáo kịp thời khi thay đổi số điện thoại, email, địa chỉ nhận thư hoặc thu nhập hộ gia đình.',
        bullets: [
          'Cập nhật ngay email, số điện thoại hoặc địa chỉ nhận thư của nơi trú ẩn trong RentCafé nếu có thay đổi.',
          'Khi đã thuê nhà bằng phiếu hỗ trợ, SCCHA yêu cầu thông báo bằng văn bản qua Cổng Người thuê trong vòng 15 ngày làm việc khi có thay đổi về hộ gia đình hoặc thu nhập.',
        ],
        actionTip:
          'Thất lạc thư hoặc email báo trúng tuyển là một trong những lý do phổ biến nhất khiến người nộp đơn mất suất nhà ở.',
      },
      {
        id: '4.1',
        stepId: 4,
        subLabel: 'Bước 4.1',
        title: 'Ghép nối căn hộ & Hồ sơ chủ nhà',
        readTime: 'Đọc 3 phút',
        summary: 'Hành động nhanh ngay khi nhận được thư cấp phiếu hoặc thư ghép căn hộ.',
        bullets: [
          'Mang thư hướng dẫn nhận phiếu hoặc thư ghép căn hộ chính thức đến nhân viên hồ sơ WeHOPE ngay lập tức.',
          'Xác nhận địa chỉ căn hộ, ngày dọn vào, phần tiền thuê hàng tháng và mẫu W-9 / thẩm định giá thuê của chủ nhà.',
        ],
        actionTip:
          'Chuẩn bị sẵn giấy tờ tùy thân và hồ sơ thu nhập sẽ rút ngắn nhiều ngày trong quá trình ký hợp đồng thuê.',
      },
      {
        id: '4.2',
        stepId: 4,
        subLabel: 'Bước 4.2',
        title: 'Đối tác hỗ trợ tiền đặt cọc an ninh',
        readTime: 'Đọc 3 phút',
        summary:
          'Kết nối phiếu tiền thuê hàng tháng của bạn với khoản hỗ trợ tiền đặt cọc dọn vào.',
        bullets: [
          'Trong khi WeHOPE lo chỗ ở tạm thời và hướng dẫn còn SCCHA chi trả trợ cấp tiền thuê hàng tháng, các đối tác như HomeFirst hỗ trợ tiền đặt cọc an ninh.',
          'Gửi yêu cầu hỗ trợ tiền đặt cọc ngay sau khi hồ sơ chủ nhà và thư ghép căn hộ được xác minh.',
        ],
        actionTip:
          'Không bao giờ ký kế hoạch trả góp tiền đặt cọc với bên thứ ba chưa xác minh—hãy xác minh trực tiếp với cơ quan nhà ở hoặc chủ nhà.',
      },
    ],
  },
  scamShield: {
    eyebrow: 'Chống Lừa Đảo · Cam kết miễn phí chính thức',
    heroTitle: 'Bảo vệ hành trình tìm nhà ở của bạn',
    heroBodyPrefix:
      'Các dịch vụ của WeHOPE, đánh giá Tiếp nhận Điều phối và danh sách quan tâm SCCHA RentCafé đều',
    freeHighlight: 'MIỄN PHÍ 100%',
    heroBodySuffix:
      'Bất kỳ ai đòi tiền hoặc mật khẩu để đưa bạn lên đầu danh sách đều là kẻ lừa đảo.',
    checklistTitle: 'Danh sách xác minh chính thức SCCHA',
    checklistSubtitle:
      'Kiểm tra từng mục trước khi nhập thông tin cá nhân hoặc bấm vào đường dẫn nhà ở.',
    ofWord: 'trên',
    quickCheckTitle: 'Kiểm tra nhanh tin nhắn & Đường dẫn',
    quickCheckSubtitle:
      'Nhận được tin nhắn, email hoặc đường dẫn về nhà ở? Đánh dấu các dấu hiệu cảnh báo bên dưới.',
    flagAskedMoney:
      'Đòi tiền mặt, thẻ quà tặng, chuyển khoản Zelle/Venmo hoặc lệ phí danh sách chờ',
    flagAskedSsnPassword:
      'Yêu cầu nhắn tin hoặc gửi riêng số SSN, ngày sinh hoặc mật khẩu RentCafé',
    flagUnverifiedDomain: 'Đường dẫn KHÔNG kết thúc bằng scchousingauthority.org',
    redFlagsTitle: 'Dấu hiệu lừa đảo RentCafé thường gặp',
    redFlagRuleSuffix: 'QUY TẮC CẢNH BÁO',
    verifyTitle: 'Không chắc tin nhắn hoặc đường dẫn cổng thông tin có thật không?',
    verifyBody:
      'Hãy gọi văn phòng WeHOPE đã xác minh hoặc kiểm tra Danh bạ Hỗ trợ trước khi chia sẻ giấy tờ.',
    openAdvocateBtn: 'Mở danh bạ hỗ trợ',
    checklist: [
      'Kiểm tra tên miền: Đường dẫn chính thức của SCCHA kết thúc bằng scchousingauthority.org (không bao giờ dùng .com hay link rút gọn lạ).',
      'Không thu phí: Không ai được thu lệ phí nộp đơn, phí xử lý, thẻ quà tặng hay tiền cọc qua Zelle/Venmo.',
      'Kiểm tra kênh nhập liệu: Số SSN và ngày sinh CHỈ được nhập bên trong portal.scchousingauthority.org—không bao giờ nhắn tin hay gửi email.',
      'Xác nhận với nhân viên hồ sơ: Mọi tin nhắn khẩn cấp báo bạn trúng căn hộ phải được xác minh bằng cách gọi SCCHA (408) 275-8770 hoặc văn phòng WeHOPE.',
    ],
    rules: [
      {
        id: 1,
        title: 'Không bao giờ trả phí nộp đơn hoặc phí giữ chỗ',
        body: 'Không ai có quyền thu tiền mặt, thẻ quà tặng, chuyển khoản ngân hàng hay Venmo/Zelle để ghi danh hoặc nhảy cóc trên danh sách chờ nhà ở.',
        actionNote:
          'Hướng dẫn chính thức của WeHOPE, Tiếp nhận Điều phối và danh sách SCCHA RentCafé luôn miễn phí 100%.',
      },
      {
        id: 2,
        title: 'Bảo vệ số SSN và mật khẩu cổng thông tin',
        body: 'Không bao giờ nhắn tin số An sinh Xã hội, thư trợ cấp hoặc mật khẩu đăng nhập RentCafé cho số điện thoại lạ hay tài khoản mạng xã hội.',
        actionNote:
          'Chỉ cung cấp giấy tờ xác minh trực tiếp hoặc qua kênh đã xác thực của WeHOPE / nhân viên hồ sơ quận.',
      },
      {
        id: 3,
        title: 'Xác minh trang web chính thức của cơ quan nhà ở',
        body: 'Các trang giả mạo thường bắt chước cổng nhà ở của quận để đánh cắp dữ liệu cá nhân hoặc thu phí xử lý giả.',
        actionNote:
          'Chỉ đăng nhập qua đường dẫn chính thức của cơ quan nhà ở do nhân viên hồ sơ cung cấp trực tiếp.',
      },
    ],
    verdicts: {
      safe: {
        headline: 'Chưa đánh dấu dấu hiệu cảnh báo nào',
        guidance:
          'Tiếp tục kiểm tra từng mục trong Danh sách Xác minh Chính thức bên trái trước khi nhập thông tin cá nhân hoặc bấm vào đường dẫn lạ.',
      },
      caution: {
        headline: 'Xác minh trang web trước khi đăng nhập',
        guidance:
          'Cổng chính thức của Santa Clara County Housing Authority luôn kết thúc bằng scchousingauthority.org. Hãy kiểm tra lại địa chỉ với nhân viên WeHOPE trước khi nhập email hay thông tin cá nhân.',
      },
      danger: {
        headline: 'Nguy cơ lừa đảo cao — Không trả tiền hoặc chia sẻ thông tin',
        guidance:
          'Hướng dẫn chính thức của WeHOPE, Tiếp nhận Điều phối và danh sách SCCHA RentCafé không bao giờ thu phí và không bao giờ yêu cầu gửi SSN hay mật khẩu qua tin nhắn. Ngừng trả lời ngay và gọi trực tiếp WeHOPE hoặc SCCHA (408) 275-8770.',
      },
    },
  },
  simulator: {
    eyebrow: 'Trình mô phỏng thực hành · Chế độ an toàn',
    title: 'Trình mô phỏng cổng SCCHA RentCafé',
    description:
      'Thực hành đúng các lựa chọn đăng ký RentCafé với hồ sơ mẫu trước khi truy cập cổng chính thức. Mọi thông tin chọn tại đây sẽ không được gửi hay lưu vào danh sách chờ thật.',
    coachTipsOn: 'Gợi ý hướng dẫn: BẬT',
    coachTipsOff: 'Gợi ý hướng dẫn: TẮT',
    screenTabPrefix: 'Màn hình',
    screensAria: 'Các màn hình mô phỏng',
    screenLabel: 'Màn hình',
    ofWord: 'trên',
    samplePersona: 'Hồ sơ mẫu',
    practiceHeading: 'Thực hành chọn tất cả phiếu hỗ trợ đủ điều kiện',
    selectedCountSuffix: 'đã chọn',
    coachTipPrefix: 'Mẹo hướng dẫn:',
    prevBtn: 'Màn hình trước',
    nextBtn: 'Lưu & Sang màn hình tiếp',
    restartBtn: 'Thực hành lại từ đầu',
    readyTitle: 'Sẵn sàng cho cổng SCCHA thật chưa?',
    readyBodyPrefix: 'Luôn kiểm tra địa chỉ kết thúc bằng',
    readyBodySuffix: 'và chọn “I do NOT have a registration code” khi tạo tài khoản mới.',
    screens: [
      {
        step: 1,
        title: 'Thiết lập tài khoản & Liên hệ',
        fieldLabel: 'Email liên hệ chính & Điện thoại dự phòng',
        sampleValue: 'applicant@example.com | (408) 555-0194',
        coachTip:
          'Luôn dùng email cá nhân bạn kiểm soát lâu dài—không dùng địa chỉ tạm thời của nơi trú ẩn—và thêm nhân viên hồ sơ WeHOPE làm liên hệ dự phòng.',
      },
      {
        step: 2,
        title: 'Ưu tiên Địa phương & Cư trú',
        fieldLabel: 'Ưu tiên Sống/Làm việc tại Quận Santa Clara',
        sampleValue: 'Đã chọn: Hiện đang sống hoặc làm việc tại Quận Santa Clara',
        coachTip:
          'Nhiều người thường bỏ sót ô này! Chọn Ưu tiên Địa phương giúp tăng đáng kể thứ tự ưu tiên trên danh sách SCCHA.',
      },
      {
        step: 3,
        title: 'Danh sách quan tâm phiếu & Hướng giới thiệu đặc biệt',
        fieldLabel: 'Danh sách RentCafé & hướng cần giới thiệu (Thực hành chọn các mục phù hợp)',
        sampleValue: 'Phiếu Lựa Chọn Nhà Ở (HCV) + Phiếu theo Dự án (PBV)',
        coachTip:
          'Trên RentCafé, chọn HCV trước rồi chọn các danh sách PBV phù hợp (thường trống nhanh hơn). Các Phiếu Mục Đích Đặc Biệt (Mainstream, HUD-VASH qua VA, FUP/FYI qua DFCS) cần cơ quan đối tác giới thiệu.',
        practiceOptions: [
          'Phiếu Lựa Chọn Nhà Ở (HCV / Section 8 — danh sách RentCafé)',
          'Phiếu theo Dự án (PBV — danh sách RentCafé)',
          'Phiếu Mainstream (18–61 tuổi khuyết tật — giới thiệu đối tác)',
          'HUD-VASH (Cựu chiến binh — giới thiệu từ VA)',
          'FUP / FYI (Thanh niên bảo trợ 18–24 — giới thiệu từ DFCS)',
        ],
      },
      {
        step: 4,
        title: 'Xác nhận gia hạn hoạt động mỗi 6 tháng',
        fieldLabel: 'Cam kết duy trì hồ sơ hoạt động',
        sampleValue: 'Đã xác nhận: Đặt lịch nhắc kiểm tra cổng thông tin sau mỗi 180 ngày',
        coachTip:
          'Đặt báo thức điện thoại hoặc ghi chú HMIS trước 5 tháng để người nộp đơn đăng nhập trước khi hồ sơ hết hạn.',
      },
    ],
  },
  materials: {
    eyebrow: 'Tài liệu nhà ở & Danh sách có thể in',
    title: 'Danh sách 20 bước RentCafé & Bảng tra cứu',
    subtitle:
      'Làm theo đúng thứ tự nộp đơn, xem mức Giới hạn Thu nhập Rất Thấp (50% AMI) ban đầu của SCCHA và liên hệ các đầu mối đã xác minh của quận và WeHOPE.',
    printBtn: 'In hướng dẫn',
    exportPdfBtn: 'Xuất tóm tắt / PDF',
    checklistTitle: 'Thứ tự nộp đơn đầy đủ 20 mục',
    checklistSubtitle:
      'Đánh dấu từng mục theo trình tự khi bạn chuẩn bị và nộp hồ sơ nhà ở khu vực.',
    completeSuffix: 'hoàn thành',
    ofWord: 'trên',
    portalStepsTitle: 'Trình tự 6 bước trên SCCHA RentCafé',
    tipPrefix: 'Mẹo:',
    incomeLimitsTitle: 'Giới hạn Thu nhập Rất Thấp SCCHA (50% AMI)',
    personWord: 'người',
    peopleWord: 'người',
    directContactsTitle: 'Liên hệ trực tiếp SCCHA',
    applicantPortalLabel: 'Cổng người nộp đơn',
    officialWebsiteLabel: 'Trang web chính thức',
    wehopeEyebrow: 'WeHOPE · East Palo Alto & San Jose',
    wehopeTitle: 'Các chương trình cộng đồng WeHOPE',
    wehopeIntro:
      'Liên hệ điểm tiếp nhận WeHOPE gần nhất để được hỗ trợ chỗ ở tạm thời, bãi đỗ xe an toàn, tắm giặt lưu động, đào tạo nghề và điều hướng nhà ở.',
    wehopeWebsiteLabel: 'Trang web chính thức:',
    wehopeImgAlt: 'Bàn trung tâm hỗ trợ cộng đồng sáng sủa với các tập hồ sơ nhà ở gọn gàng',
    wehopeImgCaption:
      'Nhân viên hồ sơ làm việc trực tiếp cùng khách để chuẩn bị giấy tờ và mở khóa mọi danh sách nhà ở đủ điều kiện.',
    wehopeServicesTitle: 'Dịch vụ khu vực & Kênh hỗ trợ',
  },
  advocate: {
    eyebrow: 'Hỗ trợ Điều phối viên & Danh bạ · Quận Santa Clara & San Mateo',
    title: 'Điều hướng Nhà ở & Hỗ trợ Điều phối viên',
    subtitle:
      'Tìm hiểu quy trình Tiếp nhận Phối hợp, sàng lọc trước SCCHA không PII, thiết lập lộ trình chọn lựa RentCafé hoặc xuất hồ sơ chuẩn bị.',
    exportSummaryBtn: 'Xuất PDF hồ sơ',
    screenerTitle: 'Sàng lọc trước SCCHA (Không PII)',
    screenerSubtitle:
      'Ước tính điều kiện thu nhập trước khi bắt đầu trên portal.scchousingauthority.org.',
    copyPreIntake: 'Sao chép tóm tắt',
    summaryCopied: 'Đã sao chép',
    householdSizeLabel: 'Số người trong hộ (1–14)',
    annualIncomeLabel: 'Tổng thu nhập năm trước thuế ($)',
    barrierLabel: 'Tình huống ưu tiên chuyển tiếp',
    barrierOptions: {
      homeless: 'Đang vô gia cư / nơi trú ẩn / bãi đỗ xe an toàn',
      youth: 'Thanh niên chuyển tiếp (18–24 tuổi)',
      dv: 'Đang tránh bạo lực gia đình',
      none: 'Người nộp đơn có chỗ ở / thu nhập thấp thông thường',
    },
    checkOver18: 'Chủ hộ từ 18 tuổi trở lên (hoặc đã tự lập hợp pháp)',
    checkLegalDocs:
      'Hộ gia đình sẵn sàng xác minh quốc tịch / tình trạng di trú hợp lệ theo HUD (24 CFR Phần 5)',
    checkLivedWorkedScc: 'Đã sống hoặc làm việc tại Quận Santa Clara trong 5 năm qua',
    prepChecklistTitle: 'Danh sách chuẩn bị cho buổi hẹn',
    readySuffix: 'sẵn sàng',
    ofWord: 'trên',
    tipsTitle: 'Mẹo khi gặp nhân viên hồ sơ',
    directoryTitle: 'Danh bạ hỗ trợ Santa Clara & San Mateo',
    directoryFilterAria: 'Lọc danh bạ hỗ trợ',
    allCategory: 'Tất cả',
  },
  coordinatedEntryGuide: {
    eyebrow: 'Nhóm nhà ở khu vực · Lộ trình hỗ trợ khẩn cấp & vô gia cư',
    title: 'Kết nối Tiếp nhận Điều phối',
    time: '45 phút',
    summary:
      'Hỗ trợ nhà ở lâu dài tại Quận Santa Clara & San Mateo bắt đầu bằng đánh giá Tiếp nhận Điều phối (Coordinated Entry).',
    details: [
      'Ở trong nơi trú ẩn hoặc bãi đỗ xe an toàn giúp bạn an toàn, nhưng KHÔNG tự động đưa bạn vào danh sách nhà ở lâu dài.',
      'Hoàn thành đánh giá Tiếp nhận Điều phối (VI-SPDAT / HMIS) qua WeHOPE hoặc điểm tiếp nhận của quận để vào danh sách nhà ở khu vực.',
    ],
    subSections: [
      {
        id: 'ce-assessment',
        label: 'Phần 01',
        title: 'Đánh giá Tiếp nhận Điều phối (VI-SPDAT / HMIS)',
        readTime: 'Đọc 4 phút',
        summary: 'Tham gia nhóm chờ nhà ở lâu dài khu vực Quận Santa Clara & San Mateo.',
        bullets: [
          'Nhờ nhân viên hồ sơ WeHOPE hoặc điểm tiếp nhận của quận hoàn thành hoặc cập nhật đánh giá Tiếp nhận Điều phối cho bạn.',
          'Xác nhận số điện thoại liên hệ, địa điểm trú ẩn và người liên hệ khẩn cấp đã được cập nhật trong HMIS.',
        ],
        actionTip:
          'Nếu bạn đang vô gia cư, đang tránh bạo lực gia đình hoặc là thanh niên chuyển tiếp (18–24 tuổi), hãy yêu cầu giới thiệu Tiếp nhận Điều phối ngay.',
      },
      {
        id: 'live-work-preference',
        label: 'Phần 02',
        title: 'Đăng ký Ưu tiên Sống/Làm việc 5 năm tại địa phương',
        readTime: 'Đọc 2 phút',
        summary:
          'Xác minh lịch sử từng sống hoặc làm việc tại Quận Santa Clara để được xét ưu tiên.',
        bullets: [
          'Ai cũng có thể nộp đơn vào SCCHA, nhưng hộ gia đình từng sống hoặc làm việc tại Quận Santa Clara trong 5 năm qua được ưu tiên trong vòng xổ số địa phương.',
          'Chuẩn bị sẵn các giấy tờ đơn giản như thư xác nhận nơi trú ẩn, thư bưu điện, cuống lương hoặc hồ sơ trường học/phòng khám phòng khi được chọn.',
        ],
        actionTip:
          'Đánh dấu ô Ưu tiên Sống/Làm việc tại Quận Santa Clara khi đăng ký RentCafé nếu có thành viên trong hộ đủ điều kiện.',
      },
    ],
    actionTipHeading: 'Mẹo thực hiện',
    directContactsHeading: 'Yêu cầu đánh giá Tiếp nhận Điều phối',
    homefirstCeLabel: 'HomeFirst (Quận Santa Clara)',
    wehopeEpaLabel: 'WeHOPE East Palo Alto',
    wehopeSjLabel: 'Văn phòng Nhà ở Hỗ trợ Quận (OSH)',
    jumpFromGuideHint:
      'Sẵn sàng hoàn thành đánh giá VI-SPDAT / HMIS hoặc xác minh Ưu tiên Sống/Làm việc 5 năm tại Quận Santa Clara?',
    jumpFromGuideBtn: 'Mở hướng dẫn Tiếp nhận Điều phối',
  },
  assistant: {
    title: 'Trợ lý Nhà ở Cộng đồng',
    subtitle:
      'Hướng dẫn độc lập về lộ trình HomeFirst, WeHOPE & SCCHA RentCafé—từng giai đoạn một.',
    tabNavigator: 'Trò chuyện 5 bước',
    tabStepGuide: 'Hướng dẫn từng bước',
    zeroPiiRule:
      'Quy tắc Không PII: Không bao giờ chia sẻ SSN, ngày sinh, địa chỉ nhà hoặc mật khẩu. Chỉ nhập thông tin nhạy cảm trên portal.scchousingauthority.org.',
    initialNavigatorGreeting:
      'Tôi là trợ lý hướng dẫn nhà ở cộng đồng độc lập—không phải hệ thống tiếp nhận chính thức của HomeFirst, WeHOPE hay SCCHA. Trước khi xem danh sách Section 8, gia đình bạn tối nay đã có chỗ ngủ an toàn chưa, hay đang cần nơi trú ẩn khẩn cấp, tắm/giặt lưu động hoặc hỗ trợ thực phẩm?',
    phaseLabel: 'Giai đoạn',
    ofWord: 'trên',
    resetBtn: 'Đặt lại',
    quickRepliesLabel: 'Trả lời nhanh:',
    replyInputLabel: 'Trả lời Trợ lý Nhà ở Cộng đồng',
    replyPlaceholder: 'Ví dụ: Có, tối nay an toàn. Hộ 2 người, $38,000/năm.',
    sendBtn: 'Gửi',
    sendingBtn: 'Đang gửi...',
    stepStarterPrompt: 'Chọn một hướng dẫn 1Step2Home phổ biến:',
    stepCustomLabel: 'Hoặc mô tả điều bạn muốn làm từng bước một',
    stepCustomPlaceholder: 'Ví dụ: Làm sao đăng ký ưu tiên sống/làm việc Santa Clara?',
    startGuideBtn: 'Bắt đầu',
    startingBtn: 'Đang mở...',
  },
  voiceSummaries: {
    guide:
      'Hướng dẫn chuẩn bị nhà ở 4 bước của 1Step2Home. Nơi trú ẩn tạm thời và bãi đỗ xe an toàn giúp bạn ổn định, và 4 bước này giúp bạn chuẩn bị giấy tờ, mở khóa mọi phiếu hỗ trợ SCCHA RentCafé đủ điều kiện, gia hạn đúng hạn và chuẩn bị tiền đặt cọc.',
    scamShield:
      'Bảo vệ Chống Lừa Đảo. Dịch vụ của WeHOPE, đánh giá Tiếp nhận Điều phối và danh sách SCCHA RentCafé đều miễn phí 100 phần trăm. Không bao giờ trả phí nộp đơn hoặc gửi số An sinh Xã hội hay mật khẩu qua tin nhắn.',
    simulator:
      'Trình mô phỏng cổng RentCafé. Thực hành thiết lập tài khoản an toàn, chọn ưu tiên sống hoặc làm việc tại Quận Santa Clara và mở khóa mọi phiếu hỗ trợ đủ điều kiện trước khi nộp đơn trên cổng chính thức.',
    advocate:
      'Danh bạ hỗ trợ, công cụ sàng lọc trước và trợ lý lộ trình nhà ở. Kiểm tra mức thu nhập SCCHA, liên hệ đối tác quận đã xác minh hoặc mở không gian làm việc của WeHOPE và HomeFirst.',
    materials:
      'Tài liệu nhà ở có thể in và danh sách 20 mục. Làm theo trình tự RentCafé từng bước, xem mức thu nhập 50% AMI của SCCHA và tìm thông tin liên hệ đã xác minh của quận và WeHOPE.',
    fallback:
      'Hướng dẫn lộ trình nhà ở cộng đồng độc lập 1Step2Home cho Quận Santa Clara và San Mateo.',
    tipWord: 'Mẹo:',
  },
};
