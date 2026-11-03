export const products = [
  {
    id: 'original',
    name: 'ChatterDeck Original',
    subtitle: 'Bộ bài kinh điển mở đầu mọi câu chuyện',
    price: 299000,
    originalPrice: null,
    category: 'Bộ bài chính',
    cardCount: '50 lá bài',
    players: '2 - 8 người',
    duration: '30 - 60 phút',
    age: '16+',
    badge: 'Bán chạy nhất',
    rating: 4.9,
    reviewCount: 142,
    gradient: 'from-violet-600 via-purple-600 to-pink-500',
    cardAccent: '#7C3AED',
    tagline: '50 câu hỏi phá vỡ mọi khoảng lặng.',
    description: '50 câu hỏi phá vỡ mọi khoảng lặng. Bộ bài kinh điển dành cho mọi cuộc gặp gỡ bạn bè, gia đình hoặc đồng nghiệp.',
    longDescription: `ChatterDeck Original là bộ bài nền tảng giúp chuyển đổi những buổi gặp gỡ ngượng ngùng thành những kết nối chân thành. Được thiết kế với 3 cấp độ câu hỏi: Khởi động (Icebreaker), Kết nối (Connection), và Sâu sắc (Reflection), bộ bài mang đến trải nghiệm tự nhiên, không gượng ép và tràn ngập tiếng cười lẫn sự đồng cảm.

Bộ bài bao gồm chất liệu giấy mỹ thuật cao cấp cán màng mờ chống thấm, hộp cứng nam châm sang trọng thích hợp làm quà tặng ý nghĩa.`,
    features: [
      '50 câu hỏi độc quyền chia làm 3 cấp độ cảm xúc',
      'Giấy bìa 350gsm cán màng mờ bảo vệ chống trầy',
      'Hộp cứng nắp nam châm tinh tế, nhỏ gọn mang đi du lịch',
      'Kèm theo hướng dẫn chơi và luật bổ sung thú vị'
    ],
    howToPlay: `1. Xáo đều bộ bài và đặt úp giữa bàn.
2. Lần lượt từng người chơi rút một lá bài và đọc to câu hỏi cho cả nhóm hoặc chỉ định một người trả lời.
3. Mọi người có thể tự do chia sẻ quan điểm của mình về câu hỏi đó. Không có câu trả lời đúng hay sai, chỉ có sự lắng nghe và thấu hiểu.
4. Luật đặc biệt "Bỏ qua": Mỗi người có 1 quyền bỏ qua câu hỏi nếu chưa sẵn sàng chia sẻ.`,
    reviews: [
      {
        name: 'Hoàng Nam',
        date: '15/10/2026',
        rating: 5,
        comment: 'Tụi mình chơi thử trong chuyến đi Đà Lạt, cả đám ngồi nói chuyện tới 3h sáng mà không ai đụng vào điện thoại!'
      },
      {
        name: 'Minh Thư',
        date: '02/10/2026',
        rating: 5,
        comment: 'Bài in rất đẹp, chất giấy mịn và câu hỏi cực kỳ tinh tế, không hề sáo rỗng hay gượng gạo.'
      }
    ]
  },
  {
    id: 'ca-phe',
    name: 'ChatterDeck - Cà Phê Edition',
    subtitle: 'Phiên bản nhẹ nhàng cho buổi hẹn trà chiều',
    price: 249000,
    originalPrice: null,
    category: 'Bộ mở rộng',
    cardCount: '30 lá bài',
    players: '2 - 4 người',
    duration: '20 - 45 phút',
    age: '14+',
    badge: 'Mới ra mắt',
    rating: 4.8,
    reviewCount: 89,
    gradient: 'from-amber-500 via-rose-400 to-pink-500',
    cardAccent: '#F59E0B',
    tagline: '30 câu hỏi nhẹ nhàng, lý tưởng cho buổi cà phê.',
    description: '30 câu hỏi nhẹ nhàng, lý tưởng cho buổi cà phê cùng bạn bè. Dễ tiếp cận, vui vẻ và tạo cảm giác ấm áp.',
    longDescription: `Phiên bản Cà Phê Edition tập trung vào những chủ đề cuộc sống thường nhật, góc nhìn hài hước, sở thích cá nhân và những mẩu chuyện nhỏ thường bị lãng quên trong nhịp sống hối hả. Rất thích hợp cho buổi gặp đầu tiên, hò hẹn nhẹ nhàng hoặc một buổi chiều thảnh thơi tại quán quen.`,
    features: [
      '30 câu hỏi tươi vui, kích thích chia sẻ sở thích cá nhân',
      'Thiết kế gam màu ấm áp, kích thước nhỏ gọn bỏ vừa túi áo',
      'Chất giấy chống lóa, bền màu theo thời gian',
      'Thích hợp kết hợp cùng bộ ChatterDeck Original'
    ],
    howToPlay: `Rút một lá bài bên tách cà phê của bạn, đọc to câu hỏi và để cuộc trò chuyện tự nhiên lan tỏa. Không cần chấm điểm hay người thắng kẻ thua!`,
    reviews: [
      {
        name: 'Thanh Trúc',
        date: '20/10/2026',
        rating: 5,
        comment: 'Rất hợp với các buổi hẹn hò cà phê cuối tuần, không khí nhẹ nhàng mà hiểu bạn mình thêm rất nhiều.'
      }
    ]
  },
  {
    id: 'deep-talk',
    name: 'ChatterDeck - Deep Talk',
    subtitle: 'Chạm sâu vào thế giới nội tâm và cảm xúc',
    price: 279000,
    originalPrice: null,
    category: 'Bộ mở rộng',
    cardCount: '40 lá bài',
    players: '2 - 6 người',
    duration: '45 - 90 phút',
    age: '18+',
    badge: 'Được yêu thích',
    rating: 5.0,
    reviewCount: 215,
    gradient: 'from-indigo-900 via-purple-800 to-violet-600',
    cardAccent: '#4C1D95',
    tagline: '40 câu hỏi để hiểu nhau hơn. Dành cho những mối quan hệ thân thiết.',
    description: '40 câu hỏi để hiểu nhau hơn. Dành cho những mối quan hệ thân thiết, nơi bạn có thể dũng cảm bộc lộ tổn thương và ước mơ.',
    longDescription: `Có những câu hỏi chúng ta hiếm khi tự hỏi chính mình, và càng ít khi dám hỏi người khác. ChatterDeck Deep Talk mở ra một không gian an toàn và ấm cúng để bạn gác lại phòng bị, thổ lộ những trăn trở về bản thân, nỗi sợ hãi, ước mơ thầm kín và sự trân trọng dành cho đối phương.`,
    features: [
      '40 câu hỏi sâu sắc do đội ngũ chuyên gia tâm lý tư vấn nội dung',
      'Bao bì tone màu huyền bí, sâu lắng tạo không khí tĩnh tại',
      'Giấy in mỹ thuật cao cấp cán màng nhung cao cấp',
      'Tặng kèm lá bài "Khoảng lặng ôm ấp" đặc biệt'
    ],
    howToPlay: `Nên chơi trong không gian yên tĩnh, ánh sáng dịu. Hãy bật chế độ máy bay trên điện thoại. Hãy lắng nghe chân thành mà không phán xét bất kỳ câu trả lời nào.`,
    reviews: [
      {
        name: 'Quang Huy',
        date: '18/10/2026',
        rating: 5,
        comment: 'Cảm giác như được chữa lành. Lần đầu tiên nhóm bạn thân 7 năm của mình mới thật sự thấu hiểu những áp lực của nhau.'
      }
    ]
  },
  {
    id: 'couple',
    name: 'ChatterDeck - Couple Edition',
    subtitle: 'Dành riêng cho những trái tim đang cùng chung nhịp đập',
    price: 299000,
    originalPrice: null,
    category: 'Bộ mở rộng',
    cardCount: '35 lá bài',
    players: '2 người (Cặp đôi)',
    duration: '30 - 60 phút',
    age: '18+',
    badge: 'Hot cho cặp đôi',
    rating: 4.9,
    reviewCount: 178,
    gradient: 'from-rose-500 via-pink-500 to-red-400',
    cardAccent: '#EC4899',
    tagline: '35 câu hỏi dành riêng cho các cặp đôi. Vì yêu là hiểu nhau nhiều hơn.',
    description: '35 câu hỏi dành riêng cho các cặp đôi. Vì yêu là hiểu nhau nhiều hơn từ quá khứ, hiện tại đến những dự định tương lai.',
    longDescription: `Ngay cả khi đã ở bên nhau nhiều năm, liệu bạn có chắc mình đã hiểu hết người ấy? ChatterDeck Couple Edition dẫn dắt hai bạn đi qua những ký ức lần đầu gặp gỡ, cảm xúc thầm kín, ngôn ngữ tình yêu yêu thích và cách cả hai muốn được đồng hành trên chặng đường phía trước.`,
    features: [
      '35 câu hỏi tình cảm xoay quanh 5 ngôn ngữ tình yêu',
      'Tone màu hồng phấn lãng mạn, ngọt ngào',
      'Chất liệu hộp quà cao cấp, có kèm thiệp viết lời chúc',
      'Thích hợp làm quà tặng kỷ niệm ngày yêu hoặc ngày cưới'
    ],
    howToPlay: `Hai người ngồi đối diện nhau. Thay phiên nhau rút bài và lắng nghe người kia trả lời. Kết thúc mỗi câu hỏi bằng một cái ôm hoặc một lời cảm ơn.`,
    reviews: [
      {
        name: 'Khánh Linh',
        date: '12/10/2026',
        rating: 5,
        comment: 'Bạn trai mình vốn là người ít nói, nhưng nhờ bộ bài này mà hai đứa đã tâm sự được rất nhiều điều chưa từng nói trước đây.'
      }
    ]
  },
  {
    id: 'bundle',
    name: 'ChatterDeck Bundle - Trọn Bộ Sưu Tập',
    subtitle: 'Combo tiết kiệm 30% sở hữu cả 4 phiên bản',
    price: 799000,
    originalPrice: 1126000,
    category: 'Combo',
    cardCount: '155 lá bài',
    players: '2 - 10 người',
    duration: 'Tùy chỉnh',
    age: '16+',
    badge: 'Tiết kiệm 30%',
    rating: 5.0,
    reviewCount: 320,
    gradient: 'from-violet-700 via-pink-600 to-amber-400',
    cardAccent: '#7C3AED',
    tagline: 'Trọn bộ 4 phiên bản ChatterDeck. Tiết kiệm 30% so với mua lẻ.',
    description: 'Trọn bộ 4 phiên bản ChatterDeck gồm Original, Cà Phê, Deep Talk và Couple Edition trong hộp Collector sang trọng.',
    longDescription: `Trọn vẹn mọi cung bậc cảm xúc với ChatterDeck Collector Bundle. Bạn sẽ có đầy đủ từ những câu hỏi làm nóng bầu không khí, câu chuyện đời thường bên ly cà phê, đến những tâm tư sâu kín và khoảnh khắc lãng mạn lứa đôi. Combo hoàn hảo nhất để sưu tập hoặc làm món quà quý giá cho những người trân quý.`,
    features: [
      'Bao gồm 4 bộ bài đầy đủ: Original, Cà Phê, Deep Talk và Couple',
      'Tặng kèm hộp cứng Collector Box mạ kim loại cao cấp',
      'Tiết kiệm hơn 327.000₫ so với mua từng bộ riêng lẻ',
      'Miễn phí vận chuyển toàn quốc'
    ],
    howToPlay: `Bạn có thể chơi riêng từng bộ theo hoàn cảnh, hoặc trộn lẫn các chủ đề để tạo nên một hành trình cảm xúc phong phú và bất ngờ!`,
    reviews: [
      {
        name: 'Đức Anh',
        date: '24/10/2026',
        rating: 5,
        comment: 'Mua combo hời hơn hẳn, hộp đóng gói rất xịn mịn làm quà tặng bạn bè ai cũng khen nức nở.'
      }
    ]
  }
]

export const sampleQuestions = [
  {
    id: 1,
    tag: 'Tự Vấn',
    question: 'Điều gì khiến bạn mỉm cười hôm nay?',
    backHint: 'Hãy nhớ lại một khoảnh khắc nhỏ bé nhưng mang lại cho bạn sự ấm áp.',
    color: 'from-purple-500 to-indigo-600'
  },
  {
    id: 2,
    tag: 'Hồi Ức',
    question: 'Nếu được quay lại quá khứ, bạn sẽ nói gì với chính mình?',
    backHint: 'Dành một lời nhắn chân thành cho bản thân ở một thời điểm khó khăn.',
    color: 'from-pink-500 to-rose-600'
  },
  {
    id: 3,
    tag: 'Gắn Kết',
    question: 'Kỷ niệm đáng nhớ nhất với bạn bè là gì?',
    backHint: 'Kể về lần cả nhóm cùng cười nghiêng ngả hoặc cùng nhau vượt qua thử thách.',
    color: 'from-violet-600 to-pink-500'
  }
]

export const testimonials = [
  {
    id: 1,
    author: 'Trần Minh Tâm',
    role: 'Sinh viên ĐH Kinh tế',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    content: 'Trước đây tụi mình tụ tập thường mỗi đứa cắm mặt vào điện thoại lướt TikTok. Từ lúc có ChatterDeck, những buổi tụ họp thực sự trở thành những cuộc trò chuyện đáng nhớ.',
    rating: 5
  },
  {
    id: 2,
    author: 'Nguyễn Hải Đăng',
    role: 'Graphic Designer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    content: 'Thiết kế tối giản và chất lượng hoàn thiện bài rất chỉn chu. Những câu hỏi không hề sến súa mà chạm đúng vào cảm xúc người trẻ chúng mình.',
    rating: 5
  },
  {
    id: 3,
    author: 'Lê Phương Thảo',
    role: 'Content Creator',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    content: 'Mình đã mua tặng bạn trai nhân dịp kỷ niệm. Hai đứa ngồi tâm sự cả đêm, nhận ra còn rất nhiều điều đẹp đẽ về nhau mà trước giờ chưa có dịp thổ lộ.',
    rating: 5
  }
]

export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('vi-VN', {
    style: 'currency',
    currency: 'VND',
  }).format(amount)
}

