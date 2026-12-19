/* =====================================================
   ✏️ FILE CẤU HÌNH — sửa nội dung tại đây, không cần đụng code khác
   Mỗi lần mở web: bốc ngẫu nhiên 1 quà + 1 thư, và chỉ nhận 1 lần.
   ===================================================== */
window.NOEL_CONFIG = {

  // Danh sách món quà (emoji + tên). Thêm/xoá/sửa tuỳ ý.
  gifts: [
    { emoji: "🧸", name: "Yêu đã nhận được một cái ôm của tôi" },
    { emoji: ":3", name: "Yêu đã nhận được một nụ hôn của tôi" },
    { emoji: "🧣", name: "Yêu đã nhận được hai cái ôm của tôi" },
    { emoji: "🎧", name: "Yêu sẽ hát tôi nghe chứ!" },
    { emoji: "📚", name: "Yêu đã nhận được một lời chúc" },
    { emoji: "💐", name: "Bó hoa rực rỡ" },
    { emoji: "🎟️", name: "Voucher đi chơi cuối tuần" },
    { emoji: "☕", name: "Yêu đã nhận được một ngày bên tôi" }
  ],

  // Danh sách thư. Dùng \n để xuống dòng trong "body".
  letters: [
    { title: "Gửi anhiu thân mến,",
      body: "Chúc anh một mùa Giáng sinh ấm áp bên những người thương yêu.\nMong mọi điều tốt đẹp nhất sẽ đến với anh trong năm mới!",
      from: "— Thuhoai" },
    { title: "Merry Christmas!",
      body: "Cảm ơn anh vì đã luôn mỉm cười và lan toả niềm vui.\nChúc anh thật nhiều sức khoẻ, bình an và hạnh phúc.",
      from: "— Thuhoai" },
    { title: "Thư từ Bắc Cực",
      body: "Em đã kiểm tra danh sách rồi: yêu năm nay rất ngoan!\nNên món quà này là dành riêng cho yêu đó.",
      from: "— Thuhoai" },
    { title: "Một lời chúc nhỏ",
      body: "Mong năm mới yêu gặp thật nhiều may mắn,\nlàm điều mình yêu và yêu điều mình làm.",
      from: "— Thuhoai" }
  ],

  // Số vòng xoay cần để cây thông sáng hoàn chỉnh
  turnsToComplete: 2.5,
  // Chờ bao lâu (ms) sau khi cây sáng thì ông già Noel xuất hiện
  santaDelayMs: 1200,
  // Thời gian ông già Noel bay ngang màn hình (giây)
  santaDurationSec: 9,
  // Vị trí hộp quà rơi xuống theo chiều cao màn hình (0.5 = giữa màn hình)
  giftLandAt: 0.62,

  // Các dòng chữ hiển thị
  texts: {
    hint: "",
    treeDone: "",
    santaPassed: "",
    gotGift: "",
    thanks: "Cảm ơn emiu!"
  }
};
