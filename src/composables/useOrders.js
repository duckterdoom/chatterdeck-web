import { ref } from 'vue'

const ORDERS_STORAGE_KEY = 'chatterdeck_orders_list_v2'
const GUEST_ORDER_CODES_KEY = 'chatterdeck_guest_orders_v1'

export const ORDER_STATUSES = {
  pending: {
    key: 'pending',
    step: 1,
    title: 'Chờ xác nhận',
    subtitle: 'Đơn hàng mới tạo, hệ thống đang tiếp nhận',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-300',
    icon: '⏳'
  },
  processing: {
    key: 'processing',
    step: 2,
    title: 'Đang đóng gói',
    subtitle: 'Kho đang kiểm tra thẻ bài, phụ kiện & đóng hộp',
    badgeClass: 'bg-blue-100 text-blue-800 border-blue-300',
    icon: '📦'
  },
  shipping: {
    key: 'shipping',
    step: 3,
    title: 'Đang vận chuyển',
    subtitle: 'Bưu tá đang giao kiện hàng đến địa chỉ nhận',
    badgeClass: 'bg-purple-100 text-[#7C3AED] border-purple-300',
    icon: '🚚'
  },
  delivered: {
    key: 'delivered',
    step: 4,
    title: 'Giao hàng thành công',
    subtitle: 'Kiện hàng đã được giao tận tay khách hàng',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-300',
    icon: '🎉'
  }
}

const parseCreatedAt = (orderTime) => {
  if (!orderTime) return new Date()
  if (orderTime instanceof Date) return orderTime
  const str = String(orderTime).trim()
  // Parse format "HH:mm - DD/MM/YYYY"
  const match = str.match(/(\d{1,2}):(\d{2})\s*-\s*(\d{1,2})\/(\d{1,2})\/(\d{4})/)
  if (match) {
    const [, hh, mm, dd, MM, yyyy] = match
    const parsed = new Date(Number(yyyy), Number(MM) - 1, Number(dd), Number(hh), Number(mm))
    if (!Number.isNaN(parsed.getTime())) return parsed
  }
  const fallback = new Date(str)
  return Number.isNaN(fallback.getTime()) ? new Date() : fallback
}

// Generate realistic timeline events based on status
export const generateTimelineEvents = (status, orderTime, customerCity) => {
  const city = customerCity || 'Hà Nội'
  const baseDate = parseCreatedAt(orderTime)
  const formatTime = (d) => {
    const hh = String(d.getHours()).padStart(2, '0')
    const mm = String(d.getMinutes()).padStart(2, '0')
    const dd = String(d.getDate()).padStart(2, '0')
    const MM = String(d.getMonth() + 1).padStart(2, '0')
    const yyyy = d.getFullYear()
    return `${hh}:${mm} - ${dd}/${MM}/${yyyy}`
  }

  const t1 = new Date(baseDate.getTime())
  const t2 = new Date(baseDate.getTime() + 45 * 60 * 1000)
  const t3 = new Date(baseDate.getTime() + 14 * 60 * 60 * 1000)
  const t4 = new Date(baseDate.getTime() + 38 * 60 * 60 * 1000)

  const events = [
    {
      step: 1,
      statusKey: 'pending',
      title: 'Đơn hàng đã được đặt thành công',
      desc: 'Hệ thống đã ghi nhận đơn hàng. Đã phân bổ mã đơn và chuẩn bị điều phối kho.',
      time: formatTime(t1),
      done: true
    }
  ]

  if (['processing', 'shipping', 'delivered'].includes(status)) {
    events.push({
      step: 2,
      statusKey: 'processing',
      title: 'Đã xác nhận & Đang đóng gói',
      desc: 'Kho vận ChatterDeck đã đóng gói hộp bài, kiểm tra Kính Lọc Đỏ & dán tem niêm phong.',
      time: formatTime(t2),
      done: true
    })
  } else {
    events.push({
      step: 2,
      statusKey: 'processing',
      title: 'Đóng gói sản phẩm',
      desc: 'Dự kiến hoàn tất đóng gói trong vòng 1-2 giờ làm việc.',
      time: 'Dự kiến',
      done: false
    })
  }

  if (['shipping', 'delivered'].includes(status)) {
    events.push({
      step: 3,
      statusKey: 'shipping',
      title: 'Đã xuất kho & Đang vận chuyển',
      desc: `Bưu tá đối tác (GHTK) đã nhận kiện hàng. Đang trên đường luân chuyển tới bưu cục ${city}.`,
      time: formatTime(t3),
      done: true
    })
  } else {
    events.push({
      step: 3,
      statusKey: 'shipping',
      title: 'Vận chuyển đến địa chỉ nhận',
      desc: 'Bưu tá sẽ liên hệ số điện thoại trước khi giao hàng.',
      time: 'Dự kiến',
      done: false
    })
  }

  if (status === 'delivered') {
    events.push({
      step: 4,
      statusKey: 'delivered',
      title: 'Giao hàng thành công',
      desc: 'Kiện hàng đã được ký nhận thành công. Cảm ơn bạn đã đồng hành cùng ChatterDeck!',
      time: formatTime(t4),
      done: true
    })
  } else {
    events.push({
      step: 4,
      statusKey: 'delivered',
      title: 'Khách hàng nhận hàng',
      desc: 'Được đồng kiểm tra hàng trước khi thanh toán (với đơn COD).',
      time: 'Dự kiến',
      done: false
    })
  }

  return events
}

// Initial sample orders for instant testing and demonstration
const seedOrders = [
  {
    orderNumber: 'CD-529104',
    trackingCode: 'GHTK-52910423',
    carrier: 'Giao Hàng Tiết Kiệm (GHTK)',
    accountUsername: null, // Public guest sample order
    customer: {
      fullName: 'Khách Hàng Vãng Lai',
      phone: '0912 345 678',
      email: 'khachhang@gmail.com',
      address: '123 Đường Nguyễn Trãi, Phường 2, Quận 5',
      city: 'TP. Hồ Chí Minh',
      note: 'Để ở quầy lễ tân nếu không có nhà'
    },
    paymentMethod: 'cod',
    items: [
      {
        id: 'chatterdeck-standard',
        name: 'ChatterDeck - Hộp Tiêu Chuẩn',
        price: 129000,
        quantity: 1,
        image: '/6.png',
        badge: 'BÁN CHẠY NHẤT'
      }
    ],
    subtotal: 129000,
    shippingFee: 30000,
    total: 159000,
    status: 'delivered',
    estimatedDelivery: 'Đã hoàn tất giao',
    createdAt: '14:30 - 19/11/2026'
  },
  {
    orderNumber: 'CD-883921',
    trackingCode: 'GHTK-98218491',
    carrier: 'Giao Hàng Tiết Kiệm (GHTK)',
    accountUsername: 'hoangyen', // Belongs to member Hoàng Yến
    customer: {
      fullName: 'Hoàng Yến',
      phone: '0901 112 233',
      email: 'hoangyen@chatterdeck.vn',
      address: 'Số 45 Đường Cầu Giấy, Phường Quan Hoa',
      city: 'Hà Nội',
      note: 'Giao giờ hành chính, gọi trước khi giao'
    },
    paymentMethod: 'bank',
    items: [
      {
        id: 'chatterdeck-standard',
        name: 'ChatterDeck - Hộp Tiêu Chuẩn',
        price: 129000,
        quantity: 1,
        image: '/6.png',
        badge: 'BÁN CHẠY NHẤT'
      },
      {
        id: 'boc-phot-hai-huoc',
        name: 'ChatterDeck - Bóc Phốt Hài Hước',
        price: 109000,
        quantity: 1,
        image: '/1.png',
        badge: 'CHỦ ĐỀ 01'
      }
    ],
    subtotal: 238000,
    shippingFee: 30000,
    total: 268000,
    status: 'shipping',
    estimatedDelivery: '1 - 2 ngày làm việc',
    createdAt: '10:15 - 21/11/2026'
  }
]

const loadOrders = () => {
  if (typeof window === 'undefined') return [...seedOrders]
  try {
    const saved = localStorage.getItem(ORDERS_STORAGE_KEY)
    if (!saved) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(seedOrders))
      return [...seedOrders]
    }
    const parsed = JSON.parse(saved)
    if (!Array.isArray(parsed) || parsed.length === 0) return [...seedOrders]
    const memberByEmail = {
      'hoangyen@chatterdeck.vn': 'hoangyen',
      'haiyen@chatterdeck.vn': 'haiyen',
      'thuytrang@chatterdeck.vn': 'thuytrang',
      'hung@chatterdeck.vn': 'hung'
    }
    // Ensure orders carry proper accountUsername ownership when upgrading from older cached localStorage
    return parsed.map(o => {
      if (o.accountUsername === undefined) {
        if (o.orderNumber === 'CD-883921') return { ...o, accountUsername: 'hoangyen' }
        const matchedAccount = memberByEmail[(o.customer?.email || '').toLowerCase().trim()] || null
        return { ...o, accountUsername: matchedAccount }
      }
      return o
    })
  } catch (e) {
    return [...seedOrders]
  }
}

const loadGuestOrderCodes = () => {
  if (typeof window === 'undefined') return []
  try {
    const saved = sessionStorage.getItem(GUEST_ORDER_CODES_KEY)
    return saved ? JSON.parse(saved) : []
  } catch (e) {
    return []
  }
}

const orders = ref(loadOrders())
const guestOrderCodes = ref(loadGuestOrderCodes())

const persistOrders = () => {
  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders.value))
    } catch (e) {
      console.error('Failed to save orders to localStorage', e)
    }
  }
}

const persistGuestCodes = () => {
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(GUEST_ORDER_CODES_KEY, JSON.stringify(guestOrderCodes.value))
    } catch (e) {}
  }
}

export function useOrders() {
  const saveOrder = (orderData) => {
    const newOrder = {
      ...orderData,
      accountUsername: orderData.accountUsername || null,
      status: orderData.status || 'pending',
      trackingCode: orderData.trackingCode || ('GHTK-' + Math.floor(10000000 + Math.random() * 90000000)),
      carrier: 'Giao Hàng Tiết Kiệm (GHTK)'
    }
    orders.value.unshift(newOrder)
    persistOrders()

    if (!newOrder.accountUsername) {
      guestOrderCodes.value = [newOrder.orderNumber, ...guestOrderCodes.value.filter(c => c !== newOrder.orderNumber)]
      persistGuestCodes()
    }
    return newOrder
  }

  const findOrder = (query) => {
    if (!query) return null
    const clean = String(query).trim().toLowerCase().replace(/\s+/g, '')
    return orders.value.find(o => {
      const matchNum = String(o.orderNumber || '').toLowerCase().replace(/\s+/g, '')
      const matchCleanNum = matchNum.replace('cd-', '')
      const matchPhone = String(o.customer?.phone || '').replace(/[^0-9]/g, '')
      const cleanDigits = clean.replace(/[^0-9]/g, '')

      return (
        matchNum === clean ||
        matchCleanNum === clean ||
        (cleanDigits.length >= 8 && matchPhone.includes(cleanDigits))
      )
    }) || null
  }

  // Filter visible orders cleanly based on current auth state (prevents leaking logged-out user orders)
  const getVisibleOrders = (currentUser) => {
    if (currentUser && currentUser.username) {
      return orders.value.filter(o => o.accountUsername === currentUser.username)
    }
    // When logged out / guest: only expose orders created in this guest session + public guest sample (never member accounts)
    return orders.value.filter(o => !o.accountUsername)
  }

  const updateOrderStatus = (orderNumber, newStatus) => {
    const target = orders.value.find(o => o.orderNumber === orderNumber)
    if (target && ORDER_STATUSES[newStatus]) {
      target.status = newStatus
      persistOrders()
    }
  }

  return {
    orders,
    guestOrderCodes,
    ORDER_STATUSES,
    saveOrder,
    findOrder,
    getVisibleOrders,
    updateOrderStatus,
    generateTimelineEvents
  }
}
