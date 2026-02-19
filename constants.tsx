
import { GameCard, GameMode } from './types';

type CardBase = Omit<GameCard, 'id' | 'type' | 'color' | 'icon'>;

export const CARDS_BY_MODE: Record<GameMode, { truth: CardBase[], dare: CardBase[] }> = {
  CHILL: {
    truth: [
      { content: "Nếu có thể đổi tên ngay bây giờ, bạn muốn tên mình là gì?", subtext: "Một khởi đầu nhẹ nhàng." },
      { content: "Món ăn nào bạn có thể ăn cả tuần mà không chán?", subtext: "Sở thích ẩm thực giản đơn." },
      { content: "Bạn thường làm gì đầu tiên khi thức dậy vào buổi sáng?", subtext: "Thói quen hàng ngày." }
    ],
    dare: [
      { content: "Làm biểu cảm mặt xấu trong 10 giây và để mọi người chụp ảnh!", subtext: "Vui là chính." },
      { content: "Hát một bài hát thiếu nhi mà bạn nhớ nhất!", subtext: "Trở về tuổi thơ." },
      { content: "Kể một câu chuyện cười 'nhạt' nhất mà bạn biết!", subtext: "Nhạt cũng là một loại tài năng." }
    ]
  },
  PARTY: {
    truth: [
      { content: "Kể về một lần bạn 'tự luyến' đến mức không ai chịu nổi?", subtext: "Gen Z tự tin khoe cá tính." },
      { content: "Điều kỳ quặc nhất bạn thường làm khi ở một mình là gì?", subtext: "Bí mật phòng kín." },
      { content: "Bạn đánh giá khả năng 'luỵ tình' của mình mấy điểm?", subtext: "Thẳng thắn với bản thân." }
    ],
    dare: [
      { content: "Ra bàn bên cạnh và xin Instagram với một câu thả thính!", subtext: "Kỹ năng giao tiếp xã hội." },
      { content: "Nắm tay người ngồi bên cạnh trong 3 lượt tiếp theo!", subtext: "Xóa tan khoảng cách." },
      { content: "Nhảy một đoạn nhạc TikTok hot trend không cần nhạc!", subtext: "Thần thái quan trọng nhất." }
    ]
  },
  EXTREME: {
    truth: [
      { content: "Bí mật lớn nhất mà bạn chưa từng nói với ai trong phòng này?", subtext: "Sự thật chấn động." },
      { content: "Ai là người bạn cảm thấy khó ưa nhất khi mới gặp lần đầu?", subtext: "Ấn tượng ban đầu khó phai." },
      { content: "Bạn đã từng 'bắt cá hai tay' bao giờ chưa?", subtext: "Câu hỏi nhạy cảm." }
    ],
    dare: [
      { content: "Gọi điện cho người cũ và nói 'Tớ nhớ cậu' rồi cúp máy!", subtext: "Gan dạ hay liều lĩnh?" },
      { content: "Để người bên cạnh đăng một dòng trạng thái bất kỳ lên Facebook bạn!", subtext: "Phó mặc số phận." },
      { content: "Uống một hớp nước pha trộn từ 3 loại đồ uống khác nhau trên bàn!", subtext: "Thử thách vị giác." }
    ]
  },
  COUPLE: {
    truth: [
      { content: "Điểm gì ở đối phương khiến bạn cảm thấy bị thu hút nhất?", subtext: "Ngọt ngào và lãng mạn." },
      { content: "Bạn muốn cùng đối phương đi du lịch ở đâu nhất?", subtext: "Kế hoạch tương lai." },
      { content: "Ấn tượng đầu tiên của bạn về đối phương là gì?", subtext: "Kỷ niệm ngày đầu." }
    ],
    dare: [
      { content: "Hôn nhẹ vào má hoặc trán đối phương trong 5 giây!", subtext: "Cử chỉ thân mật." },
      { content: "Nói 3 điều bạn trân trọng nhất ở người kia ngay bây giờ!", subtext: "Lời nói từ trái tim." },
      { content: "Nhìn thẳng vào mắt nhau trong 1 phút không nói lời nào!", subtext: "Kết nối tâm hồn." }
    ]
  },
  DEEP: {
    truth: [
      { content: "Nỗi sợ lớn nhất của bạn về tương lai là gì?", subtext: "Góc khuất tâm hồn." },
      { content: "Điều gì khiến bạn cảm thấy hối tiếc nhất cho đến thời điểm này?", subtext: "Bài học cuộc sống." },
      { content: "Bạn muốn được mọi người nhớ đến như thế nào?", subtext: "Giá trị bản thân." }
    ],
    dare: [
      { content: "Chia sẻ một lời khuyên chân thành nhất cho người đối diện!", subtext: "Lan tỏa năng lượng tích cực." },
      { content: "Ôm một người bạn cảm thấy cần sự an ủi nhất lúc này!", subtext: "Sức mạnh của cái ôm." },
      { content: "Nói lời cảm ơn đến một người đã giúp đỡ bạn rất nhiều gần đây!", subtext: "Sự biết ơn." }
    ]
  }
};

export const LUCKY_CARDS: CardBase[] = [
  { content: "THẺ LUCKY! Được tung xúc xắc thêm một lượt nữa ngay lập tức!", subtext: "Vận may đến cản không kịp!" },
  { content: "THẺ LUCKY! Bạn có quyền chuyển thử thách tiếp theo của mình cho bất kỳ ai.", subtext: "Quyền lực tối thượng." },
  { content: "THẺ LUCKY! Mọi người ở đây phải cùng nâng ly vì bạn!", subtext: "Hào quang rực rỡ." }
];

// Fallback legacy exports for backward compatibility if needed during migration
export const TRUTH_CARDS = CARDS_BY_MODE.PARTY.truth;
export const DARE_CARDS = CARDS_BY_MODE.PARTY.dare;
