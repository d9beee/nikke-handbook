# CODEMAP · Sổ tay chỉ huy NIKKE

> **NK-VER: 29/11/2026 00:31**  ← phải khớp dòng 7 của `index.html` (`<!-- NK-VER: … -->`)
> 29/11 00:31: Sảnh điện thoại theo `work\sanh_game_dien_thoai.png`: `--fh:150%`, `.lb-fig` tràn 2 bên (-14%), `.lb-cl` chồng dọc 2 góc dưới. `.lb-talk` (#lb-talk) đã tách ra ngoài `.lb-stage`; điện thoại ẩn, `#lobby.talk-on` hiện 5 giây (`talkShow()` trong sanh.js, gọi mỗi lần `say()`). `.lb-pose` điện thoại cũng chỉ hiện khi `talk-on` (số 1.5 trong `bottom` phải khớp `--fh`).
> 29/11 00:26: NIKKE to hơn: `--fh` = chiều cao khung thư ký so với vùng nhìn thấy (máy 135%, điện thoại 118%), `--sw` 56%; `.lb-talk` nổi ở đáy. Muốn NIKKE to/nhỏ hơn thì chỉ đổi `--fh` (giữ 60% trên của khung không bị đè; điện thoại đổi `--fh` thì sửa cả số 1.18 trong `.lb-pose`).
> 29/11 00:21: 2 cụm nút Sảnh nghiêng 3D (`.lb-cl.l/.r` có `transform: perspective rotateY rotate`).
> 29/11 00:11: **Sảnh v5** theo ảnh Sảnh game (xem mục 4.3, 4.4).
> Dựng lại 29/11/2026 00:00 sau khi **chia file** (script `chia_index.ps1`, bản trước khi chia lưu ở `Documents\nikke_chia\index_truoc_chia_20261129_000023.html`). `index.html` còn **~2.463 dòng** (nội dung + dữ liệu), CSS ở `css\`, script giao diện ở `js\`. Số dòng ghi "~" là ước tính, luôn xác nhận bằng chữ `@MAP`.

---

## 0. KIỂM TRA BẮT BUỘC TRƯỚC MỖI LẦN SỬA

### 0a. Giữ file trong thư mục làm việc (khoanh vùng 27/11)
- **Ghim chat.** Các lần mất file (4 lần) đều ở chat chưa ghim. Chat đã ghim: file còn đủ sau khi đóng/mở trình duyệt, kể cả `l2d\` (~1GB).
- **Không tạo trang trắng hay file giữ chỗ.** 27/11 14:50: Dia mở trang trắng lên sau cùng nên Dia giữ trang trắng, bản thật người dùng chép vào sau thì mất.
- Người dùng chép file vào → Dia Read kiểm tra NK-VER → **mở ngay bằng `upload_artifact`** trước khi sửa.
- Script `khoa_nikke.ps1` của người dùng (ở Documents, không nằm trong repo hay thư mục Dia): cấm xoá/đổi tên/di chuyển thư mục (không cấm ghi đè), nhật ký `Documents\nikke_khoa\nhat_ky.txt`. `-Che Khoa|KiemTra|Mo [-ThuMuc l2d,voice]`. Nên chỉ khoá `l2d\`. **Khoá cả `nikke_guide` thì mỗi lần Edit sinh rác `.tmp`** (công cụ không xoá được file tạm).

### 0b. Các bước kiểm tra
1. Đọc CODEMAP này (mục 0, 1 và phần bản đồ cần sửa).
2. Đọc dòng 1–8 của `index.html`, so `NK-VER` với dòng đầu file này. **Không khớp → DỪNG**, báo người dùng, hỏi dùng bản nào (lịch sử commit GitHub hoặc bản sao lưu).
3. Đọc khối Ghi chú mới nhất (`@MAP:LOG-TODAY`): dòng mới nhất phải trùng lần sửa gần nhất Dia nhớ.
4. Sau mỗi Edit quan trọng: **Read lại đúng chỗ vừa sửa**.
5. Sửa xong: đổi NK-VER ở cả hai nơi thành giờ của dòng Ghi chú mới nhất.

---

## 1. Nguyên tắc làm việc

**Với người dùng**
- Người Việt, chơi server **Nhật**, 2 acc: acc chính (115 SSR) và acc clone. Trả lời tiếng Việt, thân thiện; hỏi thẳng thì trả lời thẳng trước.
- Việc lớn (đổi cấu trúc, đổi nhiều đội, xoá nội dung) thì **hỏi trước**. Việc nhỏ, rõ ràng thì làm luôn.
- Report xem trên **GitHub Pages bằng điện thoại**: mọi thay đổi phải ổn ở màn hẹp (< 768px).
- Không động vào phần không liên quan. Báo đúng sự thật: chưa kiểm chứng gì thì nói rõ.

**Sau mỗi lần sửa**
1. Ghi vào **Ghi chú** (mục 6). 2. Đổi **NK-VER** (2 nơi). 3. `upload_artifact` (site_root = thư mục `nikke_guide`, relative_path `index.html`). 4. Nhắc người dùng chép file (kể cả `css\`, `js\` nếu đổi) vào repo và **push**. 5. Cập nhật CODEMAP nếu cấu trúc đổi.

**Dữ liệu**
- Ưu tiên nguồn: **nikke.gg → Prydwen → GameWith → nikkers.cc**. Server Nhật: GameWith cho lịch tháp, Solo Raid.
- Không để ô trống: thiếu nguồn thì ghi "Chưa có dữ liệu" hoặc gợi ý, đánh dấu **"gợi ý của Dia"**. Đội tự ghép: "Gợi ý của Dia, chưa có nguồn thử".
- Nguồn đánh số `[n]` ở FOOTER; số mới nhất **[109]**. Nguồn mới = `[110]`, thêm vào **cuối** dòng footer.
- Phân biệt bản gốc và biến thể: Drake ≠ Drake: Great Villain, Mast ≠ Mast: Romantic Maid, Scarlet ≠ Scarlet: Goddeath ≠ Scarlet: Black Shadow, Rapunzel ≠ Rapunzel: Sanctuary, D ≠ D: Killer Wife, Ade ≠ Ade: Agent Bunny, Anis (SR) ≠ Anis: Star.

**Code**
- Mỗi phần code mới bọc `try/catch` riêng để lỗi không kéo Live2D hỏng theo.
- Chú thích: HTML dùng `<!-- -->`; CSS và JS dùng `/* */` (`<!--` trong CSS làm hỏng quy tắc phía sau).
- Script `.ps1` viết chữ **không dấu** (PowerShell 5.1 đọc file không BOM theo mã ANSI).

---

## 2. Cách tra cứu trong môi trường này

- Chỉ dùng được **Read / Edit / Write** và công cụ web. Grep/Glob báo `EPERM`, Bash và PowerShell bị chặn. Không liệt kê được thư mục: muốn biết file còn không thì Read đúng tên.
- Read tối đa ~25k token: đọc theo `offset`/`limit` (≤ 150 dòng ở vùng nội dung; dòng FOOTER một mình rất dài).
- Tra bảng mục 4 → Read quanh số dòng → thấy `@MAP:TÊN` là đúng chỗ. Edit cần chuỗi **duy nhất**: dùng chuỗi có `@MAP:TÊN` làm điểm neo.
- Sửa CSS/JS thì mở thẳng file trong `css\` hoặc `js\` (nhỏ, đọc trọn được).
- Khung xem trước của Dia chặn script/font ngoài: không kết luận "hỏng" khi chỉ xem trong Dia.
- `fetch_web_content` tối đa 5 URL mỗi lần; công cụ đọc web làm lỗi tiếng Việt, nên Dia không chép file từ GitHub sang được.

---

## 3. Cấu trúc file (từ 29/11)

```
nikke_guide\
  index.html        nội dung 13 mục, Ghi chú, footer + script dữ liệu nằm xen trong nội dung
  css\goc.css       CSS nền của nội dung (439 dòng)
  css\v2.css        giao diện mới: tab, Sảnh, Spine, HUD, thẻ đội (315 dòng)
  js\post.js        sau nội dung: cột bảng, NKX, dòng Cube/OL, ảnh nikke/*.png (96)
  js\popup.js       popup NIKKE + NKSKILL (195)
  js\bang.js        bọc bảng vào khung cuộn ngang (13)
  js\meta.js        NKACC gốc, cột "Bạn" NIKKE META, mảng OWN (21)
  js\len_dau.js     nút lên đầu trang (2)
  js\sanh.js        tab, Sảnh, phím tắt, thư ký, câu thoại, số liệu Sảnh (216)
  js\spine.js       Live2D, giọng nói, chạm, biến hình, ?debug (172)
  js\hud.js         HUD Sảnh: khoá mục tiêu, mã UNIT, đồng hồ (22)
  js\team.js        thẻ đội gọn "x/5 sở hữu" (46)
```

**Thứ tự nạp (quan trọng, không đổi):** trong `<head>`: `goc.css` → script đầu trang nội tuyến (bật `html.v2`, chống nháy, chọn acc) → font Google → `v2.css`. Cuối `<body>` sau FOOTER: `post.js` → khung popup `#gm` → `popup.js` → `bang.js` → `meta.js` → nút `#to-top` → `len_dau.js` → `sanh.js` → `spine.js` → `hud.js` → `team.js`. Các file đều là `<script src>` thường (không `async`/`defer`) nên chạy tuần tự như khi còn nội tuyến, và đều chạy trước `DOMContentLoaded`.

**File mới thêm:** script giao diện mới → tạo `js\ten.js` và thêm `<script src="js/ten.js"></script>` đúng chỗ trong chuỗi trên. Script dữ liệu nằm trong nội dung thì để nguyên trong `index.html`.

---

## 4. Bản đồ

### 4.1 `index.html`

| Dòng | Mốc | Nội dung |
|---|---|---|
| 7 | `NK-VER` | **Dấu phiên bản** |
| 8 | | `<link css/goc.css>` |
| 9–30 | `@MAP:JS-V2-DETECT` | Script đầu trang: `html.v2` + nền tối; chống nháy (thêm `.v2-ready` ở `DOMContentLoaded`); xoá `nk-ui`, `nk-theme` cũ; đọc `nk-acc`, nút đổi acc gọi `window.NKACC(a)` |
| 35 | | `<link css/v2.css>` |
| 51 | `@MAP:TOPBAR` | Thanh đầu: ngày cập nhật, nút Acc chính/clone **kèm số NIKKE** (`<small>115</small>`, `<small>33</small>`) ★ |
| 53 / 57 | `@MAP:HERO-M` / `@MAP:HERO-C` | Giới thiệu acc chính / acc clone ★ |
| 62 / 68 | `@MAP:METRICS-M` / `@MAP:METRICS-C` | 4 ô số liệu mỗi acc ★ |
| 76 | | Ô Tribe Tower hôm nay (`#tb-day`, `#tb-tw`), nằm trong `.front` |
| 77 | `@MAP:META` | NIKKE META: tab NIKKE / Squad / Treasure |
| ~162 | `@MAP:SR-FRONT` | Khung Solo Raid: boss, khắc chế (`.sr-chips`), đội gợi ý mỗi acc ★ (đổi mỗi mùa); đếm ngược `#sr-cd` |
| ~251 | `@MAP:S01-BUILD` | **01 Đáng build** (acc clone trước, acc chính sau) ★ |
| ~349 | `@MAP:S02-WISH` | **02 Revise Wishlist** |
| ~511 | `@MAP:S03-CARD` | **03 Đọc thẻ** |
| ~566 | `@MAP:S04-POWER` | **04 Limit Break / Core / Synchro** |
| ~582 | `@MAP:S05-COLL` | **05 Collection** |
| ~610 | `@MAP:S06-STATS` | **06 Thống kê** ★ |
| ~670 | `@MAP:S07-ROSTER` | **07 NIKKE đã sở hữu** |
| ~702 | `@MAP:DATA-RS-ON` | Mảng `ON` (acc chính, Đã Sync) ★ |
| ~793 | `@MAP:DATA-RS-OFF` | Mảng `OFF` (acc chính, Chưa Sync) |
| ~846 | `@MAP:DATA-CUBE` | `NKCUBE` ★ |
| ~860 | `@MAP:DATA-GEAR` | `NKGEAR` ★ |
| ~889–901 | | Bảng acc clone + ghi chú từng con mới ★ |
| ~902 | `@MAP:DATA-RS-C` | Roster acc clone `NKBUILD('rs-c',[...])` ★ |
| ~947 | `@MAP:S08-BURST` | **08 Vị trí & Burst** |
| ~1044 | `@MAP:S09-AI` | **09 Anomaly Interception** |
| ~1421 | `@MAP:S10-PVP` | **10 PvP** (chỉ acc clone; đội A/B/C ở cuối mục) |
| ~1583 | `@MAP:S11-STORY` | **11 Story / Campaign** |
| ~1712 | `@MAP:S12-TOWER` | **12 Tribe Tower** |
| ~1891 | `@MAP:S13-SOLORAID` | **13 Solo Raid** ★ |
| ~2008 | `@MAP:NOTES` | Mục Ghi chú |
| ~2011 / ~2024 | `@MAP:TODO-C` / `@MAP:TODO-M` | Việc nên làm tiếp (acc clone / acc chính) |
| ~2031 | `@MAP:LOG-TODAY` | Khối ngày mới nhất (đang mở) ★ |
| 2437 | `@MAP:FOOTER` | Nguồn [1]–[109] ★ |
| 2442–2458 | | Các `<script src="js/…">`, khung popup `#gm`, nút `#to-top` |

### 4.2 `css\goc.css`
CSS gốc: biến `:root`, thẻ `.nk`, bảng, roster, META, Solo Raid, Ghi chú `.log`; `html[data-acc=c] .acc-m{display:none}` (ẩn/hiện theo acc); phần `@media print` ở cuối.

### 4.3 `css\v2.css` (theo thứ tự trong file)

| Mốc | Nội dung |
|---|---|
| `@MAP:CSS-V2` | Biến Ark (`--gold:#FF6B00`, `--cyan:#00D8FF`, `--pink`), **chống nháy** (`html.v2:not(.v2-ready)` giấu `.wrap>:not(.topbar)`, chữ "ĐANG KẾT NỐI…"), topbar, `#tabs`, `.v2-pane`, nội dung cũ khoác áo mới |
| `@MAP:CSS-LOBBY` ★ | **Sảnh v5** (29/11): `#lobby.on` khối `position:relative`, `--sw` = bề ngang cột NIKKE `min(600px,46%)`. `.lb-stage` tuyệt đối giữa (`.lb-fig`, `.lb-talk`, `.lb-pick`). Lớp trên: `.lb-res` thanh số liệu trên giữa; `.lb-side.l/.r` cột icon 2 mép (`.gc.ic`: `.ico` tròn trái / thoi phải, `.v` = số ở góc); `.lb-cl.l/.r` 2 cụm nút dưới (`.gc.tag` Tháp trắng + `.stripe`, `.gc.big` Solo Raid xanh, `.gc.ark` NIKKE trắng khung ngắm `.brk`, `.gc.camp` Story vàng); `.lb-arr` ‹ ›; `.lb-eye` + `#lobby.ui-off` ẩn giao diện. Màu nhấn `--ac`, hướng trượt `--dx`/`--hx`, độ trễ `--d` (ghi trên từng ô). `#v2-back`, `.opening`/`.closing`, `.gc.hit` |
| `@MAP:CSS-V2-MOBILE` | Điện thoại < 768px: tab dưới đáy; Sảnh: NIKKE giữa chừa 54px 2 mép cho cột icon, 2 cụm nút thành 1 hàng cao 112px dưới đáy, ô chỉ nhãn + số |
| `@MAP:CSS-SPINE` | `.l2d`, chống chớp `.l2d-wait`, vòng chạm `.l2d-tap`, thanh tư thế `.lb-pose` |
| (chú thích JS-L2D-DEBUG) | `.l2d-dbg` cho `?debug` |
| `@MAP:CSS-HUD` | Lưới, vạch quét, chấm radar `.lb-hud`; khung ngắm `.lb-scope`; ô trượt vào `lbIn`; vệt sáng `.gc::after`; gõ chữ `.typing`; giảm chuyển động |
| `@MAP:CSS-TEAM` ★ | Thẻ đội gọn `.team.tm`, `.tm-h`, `.tm-own`, `.tm-pips`, `.tm-more`, `.tm-pt`, `.tm-miss`, `.tm-no`, `.tm-note` |

### 4.4 `js\` (mốc theo thứ tự trong file)

| File | Mốc | Nội dung |
|---|---|---|
| `post.js` | `@MAP:JS-POST` | Đổi thứ tự cột bảng, `NKX` (5 con chưa có), dòng Cube/OL trên thẻ, icon vũ khí, ảnh `nikke/*.png` (thẻ, roster, đội Solo Raid), bảng tên viết tắt `AL`, `AV` |
| `popup.js` | `@MAP:JS-POPUP`, `@MAP:DATA-SKILL` | Popup `INFO`, `NOTE`; `NKSKILL` (con mới thêm lên **đầu**) ★; Esc đóng popup |
| `bang.js` | | Bọc bảng vào `.tscroll`, dòng "Kéo ngang…" |
| `meta.js` | `@MAP:JS-NKACC-META` | `window.NKACC` gốc; **`OWN`** = NIKKE acc clone (thêm tên khi có con mới) ★; bảng viết tắt `AB` |
| `len_dau.js` | | Nút `#to-top` |
| `sanh.js` ★ | `@MAP:JS-V2` | `TABS` (8 tab: sanh, pvp, raid, ai, thap, story, nikke, ghichu) |
| | `@MAP:JS-LOBBY-HTML` | HTML Sảnh v5: `.lb-hud`, `.lb-stage` (`#lb-fig` + `#lb-scope`, `.lb-talk`), `.lb-res` (`#lb-res-sr/nk/tw`), `#lb-prev`/`#lb-next`, `<nav id="lb-grid">` gồm `.lb-side.l` (ai, ghichu), `.lb-cl.l` (thap, raid), `.lb-cl.r` (nikke, story), `.lb-side.r` (pvp, `#lb-eye`). Id số liệu: `#lb-sr-v/s`, `#lb-tw-v/s`, `#lb-pvp-v/s`, `#lb-ai-v`, `#lb-st-v`, `#lb-nk-v/s`, `#lb-log-v/s`. Nút `#v2-back` |
| | `@MAP:JS-V2-PANES` | `put(tab, selector)` chia mục vào tab; `swapPane()`, `show()` (đóng mục 190ms rồi về Sảnh), `go()`, `route()` theo `#hash` |
| | `@MAP:JS-KEYS` | Esc về Sảnh (nhường popup `#gm`), phím 1–8, ←/→/Home/End trên tab, mũi tên đi lần lượt các ô theo thứ tự DOM; ở Sảnh ngoài ô: ←/→ đổi thư ký (`step()`), H ẩn giao diện (`uiOff()`); Enter/Space trên thư ký; keydown chạy pha capture |
| | `@MAP:JS-SECRETARY` | `roster()`, `NOL2D`/`NKSECSKIP`, `setSec` (phát `nk-sec`), `pickRandom`, `fillSel` |
| | `@MAP:JS-LINES` | `lines()`, `say()` gõ chữ; `fill()`, `srFill()` điền số liệu 7 ô; đếm ngược Solo Raid mỗi giây; bọc `NKACC` |
| `spine.js` ★ | `@MAP:JS-SPINE` | `LOC='l2d/'`, `LIB='lib/'`, `RT`, `getL`/`getMap`/`find`/`locate`, `unit()` (phát `nk-unit`), `load()` |
| | `@MAP:JS-VOICE` | `voice/{mã}/` rồi static.dotgg.gg, nút 🔊 |
| | `@MAP:JS-TOUCH` | Chạm thư ký: cử động ngẫu nhiên, `SKIPA`; vòng sáng (bàn phím: giữa khung) |
| | `@MAP:JS-FORM` | Biến hình: `info()` (`into`=expression_0, `idleAlt`, `back`), `toggleForm()`, `react()` |
| | `@MAP:JS-L2D-DEBUG` | `?debug`: animation đang chạy, nút từng animation (lặp mãi) |
| `hud.js` | `@MAP:JS-HUD` | Nghe `nk-sec` → khoá mục tiêu, `nk-unit` → mã UNIT, đồng hồ `#lb-clk` |
| `team.js` | `@MAP:JS-TEAM` ★ | `.team` → thẻ gọn; `own(a)` từ `NKROWS`, `vars()`, `has()`, `accOf()`, `upd()` (bọc `NKACC`) |

---

## 5. Dữ liệu và biến toàn cục

**Dòng roster** (`ON`, `OFF`, `rs-c`):
```
['b1|b2|b3|""', 'Tên đầy đủ', 'nhãn', 'tier', 'ghi chú tier', 'code', 'Burst', 'vũ khí', 'Class', 'Collection', 'ghi chú Collection?']
['G', 'tier', 'tiêu đề nhóm']        // dòng nhóm, nhớ sửa số "x NIKKE"
```
- `b1` ★ Trụ cột, `b2` ◆ Chuyên boss/Chuyên dụng, `b3` ○ Theo dõi, `""` không nhóm.
- nhãn: `in` VÀO SYNC, `out` ĐÃ RÚT, `core` CORE SYNC, `new` MỚI.
- tier: `sss ss s a b c d e f`. code: `fire water wind elec iron`. vũ khí: `AR SMG SG SR RL MG`. Class: `A D S`.
- Collection: `m10` PHẢI CÓ, `s6` NÊN CÓ, `k2` KHÔNG CẦN, hoặc chữ ("Chưa có điểm").

**Biến toàn cục và sự kiện**
| Tên | Đặt ở | Dùng cho |
|---|---|---|
| `NKROWS` | build() trong `index.html` | `[tableId,row]`; tableId `rs-on` / `rs-off` / `rs-c` |
| `NKCUBE`, `NKGEAR` | DATA-CUBE, DATA-GEAR | Cột Cube/Overload, thẻ, popup |
| `NKX` | `post.js` | 5 con chưa có (tier nikke.gg) |
| `NKSKILL` | `popup.js` DATA-SKILL | Popup: `'Tên':['S1','S2','Burst']` |
| `NKACC(a)` | `meta.js`, bọc thêm ở `sanh.js` và `team.js` | gọi khi đổi acc |
| `NKSEC`, `NKSECROW` | `sanh.js` JS-SECRETARY | tên / dòng roster thư ký hiện tại |
| `NKL2D(n)` | `spine.js` | tải Spine cho thư ký |
| `NKSECSKIP(n)` | `sanh.js` | Spine gọi khi không có mô hình → bốc con khác (chỉ khi bốc ngẫu nhiên) |
| sự kiện `nk-sec` | setSec | HUD khoá mục tiêu mới |
| sự kiện `nk-unit` `{n,id}` | load() trong `spine.js` | HUD ghi mã UNIT (`id` null = chưa có Live2D) |

**localStorage**: `nk-acc` (m/c), `nk-l2dmap` (cache 7 ngày, bỏ qua nếu < 100 tên), `nk-voice` (0/1). `nk-ui`, `nk-theme` đã bỏ (script đầu trang tự xoá).

---

## 6. Ghi chú (nhật ký thay đổi)

- Mỗi ngày **một** `<details class="log">`, khối mới nhất nằm **trên cùng** (ngay dưới 2 khối Việc nên làm), **chỉ khối hôm nay có `open`** và mốc `<!-- @MAP:LOG-TODAY -->`. Sang ngày mới: chuyển `open` và mốc sang khối mới, bỏ `open` ở khối cũ.
- Tiêu đề: `<span class="d">dd/mm/yyyy · Thứ …</span><span class="c">x thay đổi</span>`; cập nhật số x mỗi lần thêm.
- Mỗi dòng: `<li><b>hh:mm</b> <strong>Tóm tắt</strong> (lý do/ai yêu cầu). Chi tiết…</li>`, dòng mới lên **đầu** `<ol>`. Giờ theo **giờ thật** Asia/Bangkok trong tin nhắn, không đoán.
- Ô Ghi chú ở Sảnh lấy ngày và số thay đổi từ khối `details.log` đầu tiên (không tính `.todo`).

---

## 7. Checklist thêm NIKKE mới

**Acc clone** (ví dụ Yulha 26/11):
1. TOPBAR: số trên nút Acc clone (ô NIKKE ở Sảnh đọc số này).
2. HERO-C: tổng số, danh sách con.
3. METRICS-C: các ô liên quan.
4. S01-BUILD phần acc clone: xếp nhóm, cập nhật dòng metric.
5. S06-STATS acc-c: thanh Code, Class, Collection.
6. DATA-RS-C: thêm dòng đúng nhóm tier, sửa số "x NIKKE" của nhóm `G`.
7. Ghi chú acc clone ngay trên DATA-RS-C.
8. DATA-CUBE, DATA-GEAR (nếu chưa có).
9. `js\popup.js` DATA-SKILL.
10. `js\meta.js`: thêm tên vào `OWN`.
11. S08, S09 bảng Code phá khiên, S10 bảng NIKKE PvP, S12 danh sách hãng nếu cần.
12. Nguồn mới vào FOOTER.
13. Ghi chú + NK-VER + upload + nhắc push (và chạy `tai_anh_nikke.ps1`, `tai_spine.ps1`).

**Acc chính**: tương tự với HERO-M/METRICS-M/S01 acc chính/S06 acc-m/DATA-RS-ON hoặc OFF; không cần `OWN`.

---

## 8. Thư mục và script đi kèm

| Đường dẫn | Nội dung |
|---|---|
| `css\`, `js\` | CSS và script giao diện (mục 3) |
| `nikke/{slug}.png` | Ảnh thẻ dọc (slug: bỏ ngoặc, bỏ `:`, `.`→cách, chữ thường, cách→`_`) · `tai_anh_nikke.ps1` |
| `l2d/map.json`, `l2d/{mã}/…` | Spine: `{mã}_00.skel/.atlas/.png`, `aim/`, `cover/` · `tai_spine.ps1` |
| `voice/{mã}/{mã}_Lobby_Touch_1.mp3…` | Giọng Nhật · `tai_spine.ps1` |
| `lib/spine-player-4.0.min.js`, `4.1` | Thư viện Spine · `tai_spine.ps1` |
| `class/` | Icon Class (dùng trong SVG đầu `<body>`) |
| `code/`, `weapon/`, `boss/`, `manufacturer/`, `solo_raid/`, `nikke_card_sample/` | Icon, ảnh boss, logo hãng (code ghi chữ thường; repo đang viết hoa 4 thư mục, xem mục 9) |
| `chay_may.bat`, `chay_may.ps1` | Chạy trang ở `http://localhost:8080` (PowerShell `HttpListener`); phục vụ file trong **thư mục chứa script** (thường là repo, không phải thư mục làm việc của Dia) |

Script người dùng tự chạy: `powershell -ExecutionPolicy Bypass -File .\tai_spine.ps1` (`-TatCa`, `-ChiSanh`, `-Ten "A","B"`, `-ChiVoice`, `-KhongVoice`). Script ngoài repo (Documents): `khoa_nikke.ps1`, `chia_index.ps1`.

Nguồn ngoài: Nikke-db `raw.githubusercontent.com/Nikke-db/Nikke-db.github.io/main/l2d/{mã}/`, bảng tên→mã `nikke-db-vue/main/src/utils/json/l2d.json`, spine-player 4.0.31 / 4.1.56 trên jsDelivr, giọng `static.dotgg.gg/nikke/voice/ja/{mã}_{Loại}.mp3`.

---

## 9. Bẫy đã gặp

- **File mất sau khi đóng/mở trình duyệt** (chat chưa ghim) và **trang trắng thay bản thật**: mục 0a.
- **File quay về bản cũ** (27/11, hai lần): luôn làm mục 0b.
- **Nháy bản một trang dài lúc tải**: đã chống bằng `.v2-ready` (28/11 23:52). Script giao diện mới phải nạp trước `DOMContentLoaded` (không dùng `defer`/`async`), nếu không sẽ nháy lại.
- **`localhost:8080` hiện bản cũ**: `chay_may.bat` phục vụ thư mục repo; chưa chép file mới vào repo thì vẫn ra bản cũ.
- Repo GitHub (27/11) có `BOSS`, `CODE`, `Manufacturer`, `Nikke_card_sample` **viết hoa**; chưa có `l2d`, `voice`, `lib`, `weapon`, `solo_raid`. GitHub Pages phân biệt hoa/thường trong tên file.
- GitHub Pages giới hạn ~1GB mỗi trang, 100MB mỗi file: `l2d\` ~1GB không đưa hết lên được.
- `setSec` không được dùng `fig.innerHTML` (xoá mất khung Spine và khung ngắm): dùng `swap()`.
- Hai bản spine-player dùng chung biến `spine`: nạp tuần tự, giữ riêng (`NS[v]`).
- "Chưa có Live2D cho X" = tên không có trong `l2d/map.json` lẫn bảng Nikke-db. Thêm bí danh nếu cần.
- Edit lỗi khi chuỗi xuất hiện nhiều lần (vd "1 thay đổi"): thêm ngữ cảnh như ngày.
- Tên class `.fire`, `.water`, `.wind`, `.elec`, `.iron` là màu Code: đừng dùng làm tên hiệu ứng.
- Keydown trên khung thư ký phải kiểm `e.target===this`, nếu không sẽ chặn Enter của nút Sảnh/Ngắm/Cover bên trong.
- Hiệu ứng trượt vào dùng thuộc tính `translate` riêng, không dùng `transform` (để không đè hover).
- Tên 1 chữ "D" không được tự biến thành chữ bấm được (trùng tier "Story D").

---

## 10. Việc còn treo

- **Sảnh v5** (29/11 00:11, làm theo ảnh Sảnh game `work\sanh_game.png`): chờ người dùng xem thật trên máy và điện thoại.
- **Yulha**: S01 "Theo dõi" ghi có từ 26/11, mục 01 ghi 34 con, nhưng TOPBAR, HERO-C, METRICS-C vẫn 33 và `OWN` chưa có. Hỏi người dùng rồi làm đủ checklist mục 7.
- Còn treo từ thiết kế cũ: nút **Tóm tắt ↔ Chuyên sâu**.
- Live2D chưa kiểm chứng trên GitHub Pages.
- Gộp các bảng tên viết tắt lặp (`AL` ở post.js và popup.js, `AB` ở meta.js, `AV` ở post.js): chờ người dùng đồng ý.
- CSS giao diện cũ trong `goc.css` (`.toc`, quy tắc nền sáng) phần lớn không còn tác dụng; chưa dọn.
- Chỉ làm khi người dùng yêu cầu: dọn mục 01 acc chính, cập nhật Limit Break/Core acc chính (cần số liệu).
- Hỏi người dùng: link GitHub Pages; sửa tên thư mục viết hoa hay sửa code; đưa `l2d\` lên repo kiểu nào.
