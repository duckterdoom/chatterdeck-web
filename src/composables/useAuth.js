import { ref, computed, watch } from 'vue'

const AUTH_STORAGE_KEY = 'chatterdeck_auth_user_v1'
const NOTI_STORAGE_KEY = 'chatterdeck_auth_noti_v1'

export const PRESET_ACCOUNTS = [
  {
    username: 'hoangyen',
    fullName: 'Hoàng Yến',
    shortName: 'Hoàng Yến',
    phone: '0901 112 233',
    email: 'hoangyen@chatterdeck.vn',
    password: 'Yen@2026',
    tier: 'ChatterMember Vàng',
    points: 2450
  },
  {
    username: 'haiyen',
    fullName: 'Hải Yến',
    shortName: 'Hải Yến',
    phone: '0902 223 344',
    email: 'haiyen@chatterdeck.vn',
    password: 'HaiYen#88',
    tier: 'ChatterMember Bạc',
    points: 1680
  },
  {
    username: 'thuytrang',
    fullName: 'Thùy Trang',
    shortName: 'Thùy Trang',
    phone: '0903 334 455',
    email: 'thuytrang@chatterdeck.vn',
    password: 'Trang!999',
    tier: 'ChatterMember Kim Cương',
    points: 3820
  },
  {
    username: 'hung',
    fullName: 'Hùng',
    shortName: 'Hùng',
    phone: '0904 445 566',
    email: 'hung@chatterdeck.vn',
    password: 'Hung*2026',
    tier: 'ChatterMember Bạc',
    points: 1250
  }
]

const normalizeText = (str) => {
  return (str || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .replace(/\s+/g, '')
    .toLowerCase()
    .trim()
}

const defaultNotifications = [
  {
    id: 'prog-1',
    category: 'cskh',
    read: false,
    icon: 'chat',
    htmlTitle: '<strong>Bộ phận CSKH</strong> đã trả lời câu hỏi của bạn cho <strong>Chương trình Cuối Tuần Tụ Tập – Mua 2 bộ tặng Kính lọc màu</strong>',
    time: '17 tiếng trước',
    detailTitle: 'Phản hồi từ bộ phận CSKH ChatterDeck',
    detailBody: 'Chào bạn! Chương trình Cuối Tuần Tụ Tập đang áp dụng ưu đãi cực tốt: tất cả các bộ bài lẻ và combo hiện có giá chỉ từ 100.000₫ – 149.000₫. Khi bạn mua từ 2 bộ bất kỳ sẽ được tặng kèm túi vải bảo quản và ưu tiên giao nhanh 2-3 ngày!',
    ctaText: 'Xem sản phẩm ngay',
    ctaPath: '/shop'
  },
  {
    id: 'prog-2',
    category: 'game',
    read: false,
    icon: 'game',
    htmlTitle: 'Chúc mừng bạn nhận được Voucher <strong>CD_MEMBER20</strong> giảm 20.000₫, áp dụng cho tất cả bộ bài ChatterDeck (đơn từ 120k).',
    time: '2 ngày trước',
    voucherCode: 'CD_MEMBER20',
    detailTitle: 'Voucher Thành Viên ChatterMember',
    detailBody: 'Quà tặng chào mừng thành viên ChatterDeck! Sử dụng mã CD_MEMBER20 để được giảm ngay 20.000₫ khi đặt mua bất kỳ bộ thẻ bài nào (Hộp Tiêu Chuẩn, Bóc Phốt, Thử Thách, Góc Thấu Hiểu hoặc Combo Full Box).',
    ctaText: 'Đến Cửa hàng sử dụng',
    ctaPath: '/shop'
  },
  {
    id: 'prog-3',
    category: 'game',
    read: false,
    icon: 'game',
    htmlTitle: 'Chúc mừng bạn nhận được quyền tham gia <strong>Minigame Rút Bài Tích Điểm</strong> & Voucher <strong>CD_FREESHIP</strong> miễn phí vận chuyển.',
    time: '5 ngày trước',
    voucherCode: 'CD_FREESHIP',
    detailTitle: 'Chương trình Minigame & Freeship Thành Viên',
    detailBody: 'Tham gia thử thách rút bài online và mời hội bạn thân cùng chơi để tích lũy điểm thưởng ChatterPoint. Nhập mã CD_FREESHIP hoặc mua từ 300.000₫ để được miễn phí vận chuyển toàn quốc!',
    ctaText: 'Chơi Rút Bài Online',
    ctaPath: '/#rut-bai'
  },
  {
    id: 'prog-4',
    category: 'promo',
    read: true,
    icon: 'gift',
    htmlTitle: 'Đặc quyền <strong>ChatterMember</strong>: Đổi 500 điểm tích lũy nhận ngay bộ thẻ mini & ưu đãi sinh nhật giảm 15%.',
    time: '1 tuần trước',
    voucherCode: 'BDAY_CD15',
    detailTitle: 'Đặc quyền Hạng Thành Viên Thân Thiết',
    detailBody: 'Mỗi đơn hàng thành công đều được tích 5% giá trị vào ví điểm ChatterPoint. Thành viên được ưu tiên tiếp cận các bản mở rộng giới hạn và đổi quà hoàn toàn miễn phí.',
    ctaText: 'Khám phá ưu đãi',
    ctaPath: '/shop'
  }
]

const loadUser = () => {
  if (typeof window === 'undefined') return null
  try {
    const saved = localStorage.getItem(AUTH_STORAGE_KEY)
    return saved ? JSON.parse(saved) : null
  } catch (e) {
    return null
  }
}

const loadNotifications = () => {
  if (typeof window === 'undefined') return [...defaultNotifications]
  try {
    const saved = localStorage.getItem(NOTI_STORAGE_KEY)
    return saved ? JSON.parse(saved) : [...defaultNotifications]
  } catch (e) {
    return [...defaultNotifications]
  }
}

const user = ref(loadUser())
const notifications = ref(loadNotifications())
const showLoginModal = ref(false)
const showMemberModal = ref(false)
const selectedProgram = ref(null)

if (typeof window !== 'undefined') {
  watch(user, (val) => {
    try {
      if (val) {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(val))
      } else {
        localStorage.removeItem(AUTH_STORAGE_KEY)
      }
    } catch (e) {}
  }, { deep: true })

  watch(notifications, (val) => {
    try {
      localStorage.setItem(NOTI_STORAGE_KEY, JSON.stringify(val))
    } catch (e) {}
  }, { deep: true })
}

export function useAuth() {
  const isLoggedIn = computed(() => !!user.value)

  const unreadCount = computed(() => {
    return notifications.value.filter(n => !n.read).length
  })

  const login = ({ identifier, password }) => {
    const normInput = normalizeText(identifier)
    const matched = PRESET_ACCOUNTS.find((acc) => {
      return (
        normalizeText(acc.username) === normInput ||
        normalizeText(acc.fullName) === normInput ||
        normalizeText(acc.email) === normInput ||
        normalizeText(acc.phone) === normInput
      )
    })

    if (!matched || matched.password !== (password || '').trim()) {
      return {
        ok: false,
        error: 'Tên tài khoản, SĐT/Email hoặc mật khẩu không chính xác!'
      }
    }

    const { password: _, ...safeUser } = matched
    user.value = safeUser
    showLoginModal.value = false
    return { ok: true, user: safeUser }
  }

  const logout = () => {
    user.value = null
    showMemberModal.value = false
    selectedProgram.value = null
    if (typeof window !== 'undefined') {
      try {
        sessionStorage.removeItem('chatterdeck_last_order')
      } catch (e) {}
    }
  }

  const markAllAsRead = () => {
    notifications.value = notifications.value.map(n => ({ ...n, read: true }))
  }

  const markAsRead = (id) => {
    const target = notifications.value.find(n => n.id === id)
    if (target) target.read = true
  }

  const openProgramDetail = (program) => {
    markAsRead(program.id)
    selectedProgram.value = program
  }

  return {
    user,
    isLoggedIn,
    notifications,
    unreadCount,
    showLoginModal,
    showMemberModal,
    selectedProgram,
    login,
    logout,
    markAllAsRead,
    markAsRead,
    openProgramDetail
  }
}
