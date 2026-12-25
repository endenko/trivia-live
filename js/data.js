// TriviaLive — question bank (Vietnamese)
// Each question: { q, choices[4], answer (index), topic, emoji }
export const BANK = [
  // Khoa học
  { q: 'Hành tinh nào lớn nhất trong hệ Mặt Trời?', choices: ['Sao Thủy', 'Sao Kim', 'Sao Mộc', 'Sao Thiên Vương'], answer: 2, topic: 'Khoa học', emoji: '🪐' },
  { q: 'Công thức hóa học của nước?', choices: ['CO₂', 'H₂O', 'H₂O₂', 'CH₄'], answer: 1, topic: 'Khoa học', emoji: '💧' },
  { q: 'Loại tế bào nào thực hiện quang hợp?', choices: ['Bạch cầu', 'Tế bào thực vật', 'Tế bào huyết', 'Tế bào thần kinh'], answer: 1, topic: 'Khoa học', emoji: '🌱' },
  { q: 'Số nguyên tử trong phân tử glucose?', choices: ['24', '12', '20', '30'], answer: 1, topic: 'Khoa học', emoji: '🧪' },
  { q: 'Thành phần không khí chủ yếu là gì?', choices: ['Oxy', 'Nitơ', 'Cacbon dioxide', 'Hydro'], answer: 1, topic: 'Khoa học', emoji: '🌬️' },
  { q: 'Nhiệt độ sôi của nước ở mực nước biển (°C)?', choices: ['90', '100', '110', '120'], answer: 1, topic: 'Khoa học', emoji: '🌡️' },
  // Địa lý
  { q: 'Ngọn núi nào cao nhất thế giới?', choices: ['K2', 'Everest', 'Kangchenjunga', 'Annapurna'], answer: 1, topic: 'Địa lý', emoji: '🏔️' },
  { q: 'Quốc gia nào dài nhất thế giới (tính theo chiều dài)?', choices: ['Mỹ', 'Nga', 'Canada', 'Trung Quốc'], answer: 1, topic: 'Địa lý', emoji: '🌍' },
  { q: 'Trái Đất hình dạng gần nhất?', choices: ['Hình cầu hoàn hảo', 'Hình elip thuôn dài', 'Hình đĩa', 'Hình hộp'], answer: 1, topic: 'Địa lý', emoji: '🌎' },
  { q: 'Lãnh thổ nào lớn nhất thế giới?', choices: ['Mỹ', 'Nga', 'Canada', 'Brazil'], answer: 1, topic: 'Địa lý', emoji: '🗺️' },
  { q: 'Đường xích đạo nằm ngay trên đai nào?', choices: ['Đới nhiệt đới', 'Đới ôn đới', 'Đới lạnh', 'Đới cực'], answer: 0, topic: 'Địa lý', emoji: '🌏' },
  { q: 'Biển nào lớn nhất thế giới?', choices: ['Thái Bình Dương', 'Đại Tây Dương', 'Ấn Độ Dương', 'Bắc Băng Dương'], answer: 0, topic: 'Địa lý', emoji: '🌊' },
  // Lịch sử
  { q: 'Năm ASEAN thành lập?', choices: ['1967', '1976', '1991', '1995'], answer: 1, topic: 'Lịch sử', emoji: '📜' },
  { q: 'Ai là tác giả của Quyền trẻ em (năm 1989)?', choices: ['LHQ', 'WHO', 'UNESCO', 'UNICEF'], answer: 0, topic: 'Lịch sử', emoji: '🕊️' },
  { q: 'Thành ngữ "Đánh bại quân Nguyên gấu" vào thế kỷ nào?', choices: ['18', '12', '15', '20'], answer: 1, topic: 'Lịch sử', emoji: '⚔️' },
  { q: 'Lá Quốc kỳ Việt Nam có bao nhiêu ngôi sao?', choices: ['1', '2', '3', '4'], answer: 0, topic: 'Lịch sử', emoji: '🇻🇳' },
  { q: 'Năm 1975, Việt Nam thống nhất vào ngày nào?', choices: ['30/4', '19/8', '2/9', '25/4'], answer: 0, topic: 'Lịch sử', emoji: '🇻🇳' },
  { q: 'Napoleon Bonaparte có 2 đời được tách thế kỷ vào?', choices: ['19–20', '18–19', '17–18', '20–21'], answer: 1, topic: 'Lịch sử', emoji: '⚔️' },
  // Văn hoá
  { q: 'Tác giả của bài thơ "Sông núi Cần thơ"?', choices: ['Nguyễn Du', 'Tố Hữu', 'Xuân Diệu', 'Thế Lữ'], answer: 1, topic: 'Văn hoá', emoji: '🎭' },
  { q: 'Hiểu biết về nhạc cụ nào thuộc bộ gõ?', choices: ['Đàn dây', 'Đàn gõ', 'Đàn kèn', 'Đàn gió'], answer: 1, topic: 'Văn hoá', emoji: '🥁' },
  { q: 'Màu sắc của huy chương vàng?', choices: ['Đỏ', 'Vàng', 'Bạc', 'Đồng'], answer: 1, topic: 'Văn hoá', emoji: '🥇' },
  { q: 'Năm khởi đầu của tiếng Anh là? (khối 8–9)', choices: ['1700', '1066', '1200', '1500'], answer: 1, topic: 'Văn hoá', emoji: '📚' },
  { q: 'Sắc màu đỏ gợi nhớ đến gì?', choices: ['Tình yêu', 'Trái đất', 'Bài hát', 'Sấm sét'], answer: 0, topic: 'Văn hoá', emoji: '🎨' },
  { q: 'Ai là nhạc sĩ sáng tác "Bài ca ngợi lòng yêu nước"?', choices: ['Nguyễn Tuân', 'Hoàng Việt', 'Lời tiễn biệt', 'Ca sĩ'], answer: 1, topic: 'Văn hoá', emoji: '🎵' },
];

export const TOPICS = ['Khoa học', 'Địa lý', 'Lịch sử', 'Văn hoá'];
