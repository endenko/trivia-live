# 🧠 TriviaLive

**Trắc nghiệm tổng hợp theo chủ đề** — 4 chủ đề, 8 câu (hoặc ít hơn khi chạm giới hạn), điểm kỷ lục tỉ lệ theo chủ đề.

## Tính năng

- 🔬 **Khoa học** — hành tinh, công thức, sinh học, khí quyển (6 câu)
- 🌍 **Địa lý** — núi, quốc gia, hình dạng Trái Đất (6 câu)
- 📜 **Lịch sử** — Việt Nam & thế giới (6 câu)
- 🎭 **Văn hoá** — nghệ thuật & truyền thống (6 câu)
- 🎴 **Chọn thẻ chủ đề** — màn hình chọn chủ đề với điểm kỷ lục từng chủ đề
- 🎯 **Phiên trắc nghiệm** — shuffle câu hỏi + shuffle 4 lựa chọn, lưu đáp án đúng
- 🏆 **Kỷ lục theo chủ đề** — lưu localStorage
- 💾 **Lưu localStorage** — `loadState` kiểm tra dữ liệu rác
- ⌨️ **Phím tắt** — 1–4 chọn câu · `Esc` quay lại
- 🧪 **11 unit test** (node:test) + kiểm tra toàn vẹn dữ liệu

## Cấu trúc

```
trivia-live/
├── index.html        # Trang SPA (chủ đề / phiên / kết quả)
├── style.css         # Dark glassmorphism
├── app.js            # State machine, render, render choices
├── data.js           # 4 chủ đề × 6 câu
├── js/
│   └── utils.js      # RNG (mulberry32), buildSet, checkAnswer, recordResult (thuần)
├── tests/
│   └── utils.test.js # 11 tests
├── package.json
├── LICENSE
└── README.md
```

## Cách chạy

**Cách 1 — Mở trực tiếp:** `index.html` trong trình duyệt.

**Cách 2 — Local server:**
```bash
python3 -m http.server 8080
# mở http://127.0.0.1:8080/
```

## Chạy test

```bash
npm test
```

**11 tests pass** ✓

## Luồng chính

1. Chọn chủ đề → màn hình chủ đề hiển thị điểm kỷ lục từng chủ đề
2. Click chủ đề → phiên trắc nghiệm
3. Shuffle câu hỏi + shuffle 4 lựa chọn (giữ tracking đáp án đúng)
4. Click chọn đáp án → feedback tức thì (xanh đúng / đỏ sai) → tự động sang câu tiếp theo
5. Lưu: `state.topics[topic].best` nâng lên · `state.topics[topic].games` tăng

## License

MIT — xem file [LICENSE](./LICENSE).
