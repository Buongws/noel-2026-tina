/**
 * Album chỉ có ảnh, video và tên tháng. Đổi thành `true` để hiện lại lời từng tháng,
 * tên ở bìa và lời nhắn bên cây thông, cùng chỗ để viết chúng.
 */
export const WORDS: boolean = false;

/** Tên hai bạn ở giữa vòng hoa trang bìa, sau tên có trái tim. */
export const NAMES = 'Tiến và Ngọc Anh';

/** Lời nhắn ở trang cuối, mỗi dòng hiện lần lượt. Nếu bật `WORDS` và có viết lời khác thì lời đó thay chỗ này. */
export const LETTER = [
  'Anh yêu em.',
  'Mong rằng anh vẫn ở đây, cùng em, yêu em thêm thật nhiều chút nữa,',
  'và mình sẽ đón thật nhiều mùa Giáng sinh bên nhau hơn nữa.',
].join('\n');

/** Lời dưới từng tháng, theo số tháng. Tháng nào không có ở đây thì chỉ có ảnh. */
export const CAPTIONS: Partial<Record<number, string>> = {
  1: 'Đầu năm chụp áo dài cho em',
  2: 'Tết đến nhà em chơi, và 14/2 cùng em yêu',
  3: 'Tháng tình yêu, lần đi ăn steak đầu tiên của 2 đứa 14/3',
  4: 'Sinh nhật anh, và anh có em ở bên',
  5: 'Sinh nhật công chúa đáng yêu của anh',
  6: '1/6 của bé yêu, được đi ăn Haidilao nè',
  7: 'Đi biển cùng nhau, rất iu thương',
  8: 'Cùng nhau đi Huế, kỉ niệm 7 năm yêu nhau. Em được hoa xinh, anh có ảnh đẹp. Hai tháng 7 và 8 rất rất là vui khi ở cạnh em',
  9: 'Nhẹ nhàng với thu của bé iu',
  10: 'Kỉ niệm 20/10 của em và anh. Cảm ơn và yêu em rất nhìu',
  11: 'Ninh Bình cùng nhau <3',
  12: 'Nhẹ nhàng mùa đông ấm áp của chúng taaaa <3 Anh yêu em',
};

/** Lời ở trang Story. */
export const STORY_CAPTION = 'Cả năm của tụi mình, gói gọn trong từng story';
