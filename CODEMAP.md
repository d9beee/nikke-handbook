# CODEMAP · Sổ tay chỉ huy NIKKE

> **NK-VER: 27/11/2026 04:20**  ← phải khớp dòng 7 của `index.html` (`<!-- NK-VER: … -->`)
> Bản đồ cập nhật: 27/11/2026 04:20 · index.html dài **~3.946 dòng**. Số dòng ở mục 4 ghi theo bản 04:05; bản 04:20 thêm 1 dòng Ghi chú (+1 từ FOOTER trở xuống) và ~16 dòng ở JS-FORM (+16 từ JS-L2D-DEBUG trở xuống, tổng +17). Luôn xác nhận bằng chữ `@MAP`. Thêm dòng ở đâu thì mọi mốc phía sau dịch theo; luôn xác nhận bằng chữ `@MAP`. Mỗi khối/dòng Ghi chú mới làm các mốc từ FOOTER trở xuống dịch theo. Luôn xác nhận bằng chữ `@MAP`.

---

## 0. KIỂM TRA BẮT BUỘC TRƯỚC MỖI LẦN SỬA (không được bỏ qua)

Lý do có mục này: ngày 27/11 file đã **hai lần** quay về bản cũ (lần làm CODEMAP lúc 01:40, Dia sửa trên bản dừng ở 23:55 hôm trước; lúc 01:45 một phần đoạn sửa thư ký tự mất). Người dùng mất Live2D và nhiều tính năng. Chưa rõ nguyên nhân, nên phải tự kiểm tra mỗi lần.

1. **Đọc file CODEMAP này** (ít nhất mục 0, 1 và bảng mục 4 phần cần sửa).
2. **Đọc dòng 1–8 của `index.html`**, so dòng `NK-VER` với dòng NK-VER ở đầu file này.
   - **Khớp** → làm tiếp.
   - **Không khớp hoặc không có dòng NK-VER** → **DỪNG, không sửa gì**. Báo người dùng: "file `index.html` đang là bản khác với lần sửa trước (NK-VER x ≠ y)". Hỏi họ muốn dùng bản nào, có thể lấy lại từ lịch sử commit GitHub hoặc bản sao lưu của họ.
3. Đọc thêm **mục Ghi chú ngày gần nhất** (mốc `@MAP:LOG-TODAY`): dòng mới nhất phải trùng với lần sửa gần nhất Dia nhớ. Không trùng thì cũng dừng và báo như trên.
4. **Sau mỗi Edit quan trọng: Read lại đúng chỗ vừa sửa** để chắc đoạn mới còn trong file. Lần sửa nhiều chỗ thì đọc lại từng chỗ trước khi trả lời người dùng.
5. Sửa xong: **đổi NK-VER ở cả hai nơi** (dòng 7 `index.html` và đầu file này) thành giờ của dòng Ghi chú mới nhất.

---

## 1. Nguyên tắc làm việc

**Với người dùng**
- Người dùng là người Việt, chơi server **Nhật**. Trả lời bằng tiếng Việt, giọng thân thiện. Câu hỏi trực tiếp thì trả lời thẳng trước, giải thích sau.
- Việc lớn (đổi cấu trúc, đổi nhiều đội, xoá nội dung) thì **hỏi trước**. Việc nhỏ, rõ ràng thì làm luôn.
- Report được xem trên **GitHub Pages bằng điện thoại**: mọi thay đổi phải ổn ở màn hẹp (< 768px).
- Không động vào phần không liên quan tới yêu cầu.
- Báo đúng sự thật: chưa kiểm chứng được gì thì nói rõ; thấy file bất thường thì nói ngay.

**Sau mỗi lần sửa**
1. Ghi vào **Ghi chú** (mục 6).
2. Đổi **NK-VER** (mục 0, bước 5).
3. Mở lại Report bằng `upload_artifact` (site_root = thư mục `nikke_guide`, relative_path `index.html`).
4. Nhắc người dùng **push lên GitHub** (kèm thư mục/file mới nếu có). Mỗi lần push là một bản sao lưu trong lịch sử commit.
5. Cập nhật CODEMAP này nếu số dòng hoặc cấu trúc đổi.

**Dữ liệu**
- Thứ tự ưu tiên nguồn: **nikke.gg → Prydwen → GameWith → nikkers.cc**. Server Nhật: GameWith dùng cho lịch tháp, Solo Raid.
- Không để ô trống: thiếu nguồn thì ghi "Chưa có dữ liệu" hoặc gợi ý và đánh dấu **"gợi ý của Dia"**.
- Đội tự ghép phải ghi "Gợi ý của Dia, chưa có nguồn thử".
- Nguồn đánh số `[n]` trong footer; số mới nhất hiện là **[109]**. Nguồn mới = `[110]`, thêm vào **cuối** dòng footer.
- Phân biệt bản gốc và bản biến thể: Drake ≠ Drake: Great Villain, Mast ≠ Mast: Romantic Maid, Scarlet ≠ Scarlet: Goddeath ≠ Scarlet: Black Shadow, Rapunzel ≠ Rapunzel: Sanctuary, D ≠ D: Killer Wife, Ade ≠ Ade: Agent Bunny, Anis (SR) ≠ Anis: Star.

**Sao lưu**
- Dia không tự sao lưu được (Bash/PowerShell bị chặn). Trước thay đổi lớn: nhắc người dùng **tự chép `index.html` thành bản backup** trước khi push.
- Giao diện mới là lớp phủ: nội dung cũ còn nguyên, `?cu` hoặc nút "Giao diện cũ" đưa về bản một trang dài.

---

## 2. Cách tra cứu trong môi trường này

- **Chỉ dùng được Read / Edit / Write** và các công cụ web. Grep/Glob báo `EPERM`, Bash và PowerShell bị chặn.
- `index.html` khoảng 590 KB: Read cả file bị từ chối. Đọc theo `offset`/`limit` (≤ 150 dòng ở vùng nội dung vì dòng rất dài; dòng footer một mình đã rất dài).
- Cách tìm: tra bảng mục 4 → Read với `offset` = số dòng, `limit` nhỏ → thấy chữ `@MAP:TÊN` là đúng chỗ. Không thấy thì lùi/tiến vài chục dòng.
- Edit cần chuỗi **duy nhất**. Dùng luôn chuỗi chứa `@MAP:TÊN` làm điểm neo khi sửa đầu một vùng.
- **Kiểu chú thích đúng chỗ:** trong HTML dùng `<!-- -->`, trong `<style>` dùng `/* */` (`<!--` trong CSS làm hỏng quy tắc phía sau), trong `<script>` dùng `/* */`.
- `fetch_web_content` tối đa 5 URL mỗi lần.

---

## 3. Quy trình mỗi lần sửa

1. **Mục 0** (đọc CODEMAP, so NK-VER, xem Ghi chú mới nhất).
2. Read đúng vùng theo mục 4 (cả acc chính `acc-m` lẫn acc clone `acc-c` nếu thay đổi chạm cả hai).
3. Sửa bằng Edit, rồi **Read lại** chỗ vừa sửa.
4. Nếu thêm NIKKE mới: làm đủ checklist ở mục 7.
5. Ghi Ghi chú (mục 6), cập nhật số "x thay đổi".
6. Đổi NK-VER ở hai nơi.
7. `upload_artifact`.
8. Cập nhật số dòng trong CODEMAP nếu đổi.
9. Trả lời người dùng: đã làm gì, chưa kiểm chứng được gì, nhắc push.

---

## 4. Bản đồ index.html

Mốc `@MAP:TÊN` viết chung dòng với code sẵn có (không chiếm dòng riêng). Một số thẻ dùng thuộc tính `data-map="@MAP:TÊN"`. ★ = vùng hay sửa. Số dòng có thể lệch ±2, luôn xác nhận bằng chữ `@MAP`.

### 4.1 `<head>` · CSS và script đầu trang

| Dòng | Mốc | Nội dung |
|---|---|---|
| 7 | `NK-VER` | **Dấu phiên bản** (mục 0) |
| 8 | (không mốc) | `<style>` CSS giao diện cũ (biến `:root`, thẻ `.nk`, bảng, roster, META, Solo Raid, Ghi chú `.log`) |
| ~404 | | `html[data-acc=c] .acc-m{display:none}`: ẩn/hiện theo acc |
| ~449 | | Script đọc `nk-theme`, `nk-acc`; nút đổi acc gọi `window.NKACC(a)` |
| 481 | `@MAP:JS-V2-DETECT` | Thêm `html.v2` + nền tối, trừ khi `nk-ui==='cu'` hoặc URL có `?cu` |
| 486 | `@MAP:CSS-V2` | CSS giao diện mới: biến Ark (`--gold:#FF6B00` cam Burst, `--cyan:#00D8FF`, `--pink`), topbar, `#tabs`, `.v2-pane` |
| 552 | `@MAP:CSS-LOBBY` | CSS Sảnh: lưới 38/62, `.lb-fig`, `.lb-talk`, thẻ `.gc`, `.lb-info`, thẻ nghiêng (≥768px) |
| 608 | `@MAP:CSS-V2-MOBILE` | Điện thoại (<768px): tab dưới đáy, Sảnh 41/59 |
| 643 | `@MAP:CSS-SPINE` | `.l2d`, chống chớp `.l2d-wait`, vòng chạm `.l2d-tap`, vòng giữ `.l2d-hold`, thanh tư thế `.lb-pose` |
| 666 | (chú thích JS-L2D-DEBUG) | CSS `.l2d-dbg`: dòng animation ở chế độ `?debug` |
| 673 | `@MAP:CSS-HUD` ★ | HUD Sảnh: `.lb-hud` (lưới, vạch quét, chấm radar `.dot`), `.lb-scope` (góc `.c`, thước `.rl`, dòng mã `.tag`, `.lock`/`.acq`), thẻ trượt `lbIn`, viền quét `.gc::after`, gõ chữ `.typing`, bản điện thoại, giảm chuyển động |
| 736 | `@MAP:CSS-TEAM` ★ | Đợt 2 thẻ đội gọn: `.team.tm`, đầu thẻ `.tm-h` (`.tm-own` x/5, `.tm-pips`, nút `.tm-more`), ảnh `.tm-pt`, con chưa có `.tm-miss` + `.tm-no`, phân tích `.tm-note`/`.show`, bản điện thoại (5 cột, mở thì 2 cột) |
| 787 | | `</head>` |

### 4.2 Đầu trang (phần chung)

| Dòng | Mốc | Nội dung |
|---|---|---|
| 802 | `@MAP:TOPBAR` | Thanh đầu: ngày cập nhật, nút Acc chính/clone **kèm số NIKKE** (`<small>115</small>`, `<small>33</small>`) ★ |
| 804 / 808 | `@MAP:HERO-M` / `@MAP:HERO-C` | Giới thiệu acc chính / acc clone (danh sách NIKKE acc clone ở đây) ★ |
| 813 / 819 | `@MAP:METRICS-M` / `@MAP:METRICS-C` | 4 ô số liệu mỗi acc ★ |
| 827 | | Ô Tribe Tower hôm nay (`#tb-day`, `#tb-tw`) |
| 828 | `@MAP:META` | NIKKE META: tab NIKKE / Squad / Treasure |
| 913 | `@MAP:SR-FRONT` | Khung Solo Raid: boss, khắc chế, đội gợi ý mỗi acc ★ (đổi mỗi mùa); ngay sau là đếm ngược `START`/`END` (giờ UTC) |

### 4.3 Các mục nội dung

| Dòng | Mốc | Mục |
|---|---|---|
| 1002 | `@MAP:S01-BUILD` | **01 Đáng build** (acc clone trước, acc chính sau; có `<template id="build-c-cu">` bản cũ) ★ |
| 1152 | `@MAP:S02-WISH` | **02 Revise Wishlist** |
| 1314 | `@MAP:S03-CARD` | **03 Đọc thẻ** |
| 1369 | `@MAP:S04-POWER` | **04 Limit Break / Core / Synchro** |
| 1385 | `@MAP:S05-COLL` | **05 Collection** |
| 1413 | `@MAP:S06-STATS` | **06 Thống kê** (Code / Class / Collection mỗi acc) ★ |
| 1473 | `@MAP:S07-ROSTER` | **07 NIKKE đã sở hữu** |
| 1505 | `@MAP:DATA-RS-ON` | Mảng `ON` (acc chính, Đã Sync) ★ |
| 1596 | `@MAP:DATA-RS-OFF` | Mảng `OFF` (acc chính, Chưa Sync) |
| 1649 | `@MAP:DATA-CUBE` | `NKCUBE` (tên → cube) ★ |
| 1663 | `@MAP:DATA-GEAR` | `NKGEAR` (tên → Overload) ★ |
| ~1692–1704 | | Bảng acc clone + ghi chú từng con mới (thêm `<br>• <strong>Tên (có dd/mm)…` lên **đầu** danh sách) ★ |
| 1705 | `@MAP:DATA-RS-C` | Mảng roster acc clone `NKBUILD('rs-c',[...])` ★ |
| 1750 | `@MAP:S08-BURST` | **08 Vị trí & Burst** |
| 1847 | `@MAP:S09-AI` | **09 Anomaly Interception** (Kraken, Ultra, Harvester, Indivilia, Mirror) |
| 2224 | `@MAP:S10-PVP` | **10 PvP** (chỉ acc clone) |
| 2386 | `@MAP:S11-STORY` | **11 Story / Campaign** |
| 2515 | `@MAP:S12-TOWER` | **12 Tribe Tower** |
| 2694 | `@MAP:S13-SOLORAID` | **13 Solo Raid** ★ đổi mỗi mùa |

### 4.4 Ghi chú, footer, script cuối trang

| Dòng | Mốc | Nội dung |
|---|---|---|
| 2811 | `@MAP:NOTES` | Mục Ghi chú |
| 2814 | `@MAP:TODO-C` | "Việc nên làm tiếp · Acc clone" (số "x việc") |
| 2827 | `@MAP:TODO-M` | "Việc nên làm tiếp" acc chính |
| 2834 | `@MAP:LOG-TODAY` | Khối ngày mới nhất (đang mở) ★ |
| 3212 | `@MAP:FOOTER` | Nguồn [1]–[109] (một dòng rất dài) ★ |
| 3218 | `@MAP:JS-POST` | Đổi thứ tự cột, `NKX`, dòng Cube/OL trên thẻ, ảnh `nikke/*.png`, tên viết tắt |
| 3312 | | Khung popup `#gm` |
| 3320 | `@MAP:JS-POPUP` | Popup thông tin: `INFO`, `NOTE` |
| 3357 | `@MAP:DATA-SKILL` | `NKSKILL` tóm tắt kỹ năng (con mới thêm lên **đầu**) ★ |
| 3526 | `@MAP:JS-NKACC-META` | `window.NKACC` gốc; mảng `OWN` (NIKKE acc clone, dòng ngay sau mốc) ★ |
| 3548 | `@MAP:JS-V2` | Giao diện mới: nút đổi giao diện, `TABS` |
| 3561 | `@MAP:JS-LOBBY-HTML` | HTML Sảnh: `.lb-hud`, `#lb-scope` + `#lb-tag`, `.lb-talk`, thẻ `.gc`, `#lb-info` ★ |
| 3593 | `@MAP:JS-V2-PANES` | Chia mục vào tab (`put(tab, selector)`), route theo `#hash` |
| 3639 | `@MAP:JS-SECRETARY` | Thư ký: `NOL2D`/`NKSECSKIP` (bốc con khác khi không có Live2D), `setSec` (phát sự kiện `nk-sec`), `pickRandom` ★ |
| 3667 | `@MAP:JS-LINES` | Câu thoại `lines()`, `say()` gõ chữ, `fill()` ô số liệu, bọc `NKACC` |
| 3706 | `@MAP:JS-SPINE` | Spine: `LOC`, `LIB`, `RT`, `getL`/`getMap`/`loose`/`find`/`locate`, `unit()` (phát `nk-unit`), `fail()`, `load()` ★ |
| 3797 | `@MAP:JS-VOICE` | Giọng nói: `voice/{mã}/` rồi static.dotgg.gg, nút 🔊, thoại chạm/chờ |
| 3817 | `@MAP:JS-TOUCH` | Chạm thư ký: cử động ngẫu nhiên rồi về idle, vòng sáng; `SKIPA` bỏ idle*, expression_0, aim, đuôi `_alt`/`_01` |
| 3820 | `@MAP:JS-FORM` ★ | **Biến hình (04:20)**: `info()` tìm bộ `into`=expression_0, `idleAlt`=idle_alt/_01, `back`=expression_0_alt/_01 (`f.on` khi đủ 3); `formInit()` đặt `pl._nkForm=0`; `toggleForm()`; `react()` gọi `toggleForm` thay cử động ngẫu nhiên khi `f.on`. `idle_2` không dùng. CSS `.l2d-hold` không còn dùng |
| 3839–3854 | `@MAP:JS-L2D-DEBUG` | Chế độ `?debug`: animation đang chạy, nút từng animation (bấm = lặp mãi, đặt `window.NKDBG_HOLD` để chạm không đổi; bấm idle để về) |
| 3857 | | `window.NKL2D`, khởi động Spine |
| 3861 | `@MAP:JS-HUD` | HUD Sảnh: nghe `nk-sec` → khoá mục tiêu, `nk-unit` → dòng mã UNIT, đồng hồ `#lb-clk` |
| 3882 | `@MAP:JS-TEAM` ★ | Đợt 2: biến mọi `.team` thành thẻ gọn; `own(a)` tập tên sở hữu từ `NKROWS` (c = rs-c, m = rs-on + rs-off), `vars()` so tên lỏng + viết tắt, `has()` hiểu "A / B", `accOf()` theo `.acc-c`/`.acc-m`/acc đang chọn, `upd()` tính lại khi đổi acc (bọc `NKACC`) |
| 3929 | | `</html>` |

> Bản 04:05. Thêm 1 dòng Ghi chú thì mọi mốc từ FOOTER trở xuống dịch theo số dòng của đoạn đó.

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
| `NKROWS` | build() | `[tableId,row]`; tableId `rs-on` / `rs-off` / `rs-c` |
| `NKCUBE`, `NKGEAR` | DATA-CUBE, DATA-GEAR | Cột Cube/Overload, thẻ, popup |
| `NKSKILL` | DATA-SKILL | Popup: `'Tên':['S1','S2','Burst']` |
| `NKACC(a)` | JS-NKACC-META, bọc ở JS-LINES | gọi khi đổi acc |
| `NKSEC`, `NKSECROW` | JS-SECRETARY | tên / dòng roster thư ký hiện tại |
| `NKL2D(n)` | JS-SPINE | tải Spine cho thư ký |
| `NKSECSKIP(n)` | JS-SECRETARY | Spine gọi khi không có mô hình → bốc con khác (chỉ khi bốc ngẫu nhiên) |
| sự kiện `nk-sec` | setSec | HUD khoá mục tiêu mới |
| sự kiện `nk-unit` `{n,id}` | load() trong JS-SPINE | HUD ghi mã UNIT (`id` null = chưa có Live2D) |

**localStorage**: `nk-theme`, `nk-acc` (m/c), `nk-ui` (cu/moi), `nk-l2dmap` (cache 7 ngày, bỏ qua nếu < 100 tên), `nk-voice` (0/1).

---

## 6. Ghi chú (nhật ký thay đổi)

- Mỗi ngày **một** `<details class="log">`, khối mới nhất nằm **trên cùng** (ngay dưới 2 khối Việc nên làm), **chỉ khối hôm nay có `open`** và mốc `<!-- @MAP:LOG-TODAY -->`. Sang ngày mới: chuyển `open` và mốc sang khối mới, bỏ `open` ở khối cũ.
- Tiêu đề: `<span class="d">dd/mm/yyyy · Thứ …</span><span class="c">x thay đổi</span>`; cập nhật số x mỗi lần thêm.
- Mỗi dòng: `<li><b>hh:mm</b> <strong>Tóm tắt</strong> (lý do/ai yêu cầu). Chi tiết…</li>`, dòng mới thêm lên **đầu** `<ol>`. Giờ lấy theo **giờ thật** của người dùng (Asia/Bangkok, có trong tin nhắn), không đoán.
- Thêm một khối ngày mới ≈ **+7 dòng** cho mọi mốc phía sau.

---

## 7. Checklist thêm NIKKE mới

**Acc clone** (ví dụ Yulha 26/11):
1. TOPBAR: số trên nút Acc clone.
2. HERO-C: tổng số, danh sách con.
3. METRICS-C: các ô liên quan.
4. S01-BUILD phần acc clone: xếp nhóm (Trụ cột / Chuyên dụng / Dùng 1 chỗ / Theo dõi), cập nhật dòng metric "+x chuyên dụng · x dùng 1 chỗ · x theo dõi".
5. S06-STATS acc-c: thanh Code, Class, Collection (số và `title`).
6. DATA-RS-C: thêm dòng đúng nhóm tier, sửa số "x NIKKE" của nhóm `G`.
7. Ghi chú acc clone ngay trên DATA-RS-C.
8. DATA-CUBE, DATA-GEAR (nếu chưa có tên đó).
9. DATA-SKILL.
10. JS-NKACC-META: thêm tên vào `OWN`.
11. S08, S09 bảng Code phá khiên, S10 bảng NIKKE PvP, S12 danh sách hãng nếu cần.
12. Nguồn mới vào FOOTER.
13. Ghi chú + NK-VER + upload + nhắc push (và chạy `tai_anh_nikke.ps1`, `tai_spine.ps1` để có ảnh/Spine/giọng).

**Acc chính**: tương tự nhưng dùng HERO-M/METRICS-M/S01 phần acc chính/S06 acc-m/DATA-RS-ON hoặc OFF; không cần `OWN`.

---

## 8. Thư mục và script đi kèm (trong repo)

| Đường dẫn | Nội dung |
|---|---|
| `nikke/{slug}.png` | Ảnh thẻ dọc (slug: bỏ ngoặc, bỏ `:`, `.`→cách, chữ thường, cách→`_`) · `tai_anh_nikke.ps1` |
| `l2d/map.json`, `l2d/{mã}/…` | Spine: `{mã}_00.skel/.atlas/.png`, `aim/`, `cover/` · `tai_spine.ps1` |
| `voice/{mã}/{mã}_Lobby_Touch_1.mp3…` | Giọng Nhật (nguồn static.dotgg.gg) · `tai_spine.ps1` |
| `lib/spine-player-4.0.min.js`, `4.1` | Thư viện Spine · `tai_spine.ps1` |
| `code/`, `class/`, `weapon/`, `boss/`, `manufacturer/`, `solo_raid/`, `nikke_card_sample/` | Icon, ảnh boss, logo hãng (tên thư mục chữ thường) |
| `chay_may.bat`, `chay_may.ps1` | Chạy trang trên máy ở `http://localhost:8080` (PowerShell `HttpListener`, không cần Python). Cổng bận thì thử 8081…8090; tuỳ chọn `-Port`, `-KhongMo`. Chỉ phục vụ file trong thư mục repo, `Cache-Control: no-cache`. Chữ trong 2 file viết **không dấu** (PowerShell 5.1 đọc .ps1 không BOM theo mã ANSI, có dấu sẽ lỗi chữ) |

Script PowerShell người dùng tự chạy trong thư mục repo:
`powershell -ExecutionPolicy Bypass -File .\tai_spine.ps1` (tuỳ chọn `-TatCa`, `-ChiSanh`, `-Ten "A","B"`, `-ChiVoice`, `-KhongVoice`). Script đọc tên từ roster (cả dòng nhóm rỗng `''`) và bảng kỹ năng, so tên lỏng (bỏ dấu câu) giống `index.html`.

Nguồn ngoài: Nikke-db `raw.githubusercontent.com/Nikke-db/Nikke-db.github.io/main/l2d/{mã}/`, bảng tên→mã `nikke-db-vue/main/src/utils/json/l2d.json`, spine-player 4.0.31 / 4.1.56 trên jsDelivr, giọng `static.dotgg.gg/nikke/voice/ja/{mã}_{Loại}.mp3`.

---

## 9. Bẫy đã gặp

- **File quay về bản cũ** (27/11, hai lần): luôn làm mục 0 trước khi sửa và đọc lại sau khi sửa.
- Khung xem trước của Dia chặn script/font ngoài: Spine, font Google chỉ chạy trên GitHub Pages. Không kết luận "hỏng" khi chỉ xem trong Dia.
- `setSec` không được dùng `fig.innerHTML` (xoá mất khung Spine và khung ngắm): dùng `swap()` chỉ thay `img.st` / `.ph`.
- Hai bản spine-player dùng chung biến `spine`: phải nạp tuần tự và giữ riêng (`NS[v]`).
- "Chưa có Live2D cho X" = tên X không có trong `l2d/map.json` lẫn bảng Nikke-db (sai tên/tên riêng server Nhật). Thêm bí danh nếu cần.
- Edit lỗi khi chuỗi xuất hiện nhiều lần (vd "1 thay đổi"): thêm ngữ cảnh như ngày.
- `<!-- -->` bên trong `<style>` làm hỏng CSS: dùng `/* */`.
- Thẻ nghiêng `.gc` dùng `transform:skewX`: hiệu ứng trượt vào phải dùng thuộc tính `translate` riêng, không dùng `transform`.
- Thẻ inline không ăn `transform`: cần `display:block` (đã có ở `.lb-info>div>*`).
- Tên 1 chữ "D" không được tự biến thành chữ bấm được (trùng tier "Story D").
- GitHub Pages phân biệt hoa/thường trong tên file.

---

## 10. Việc còn treo

- Giao diện mới **đợt 2** đã làm (27/11 02:25): thẻ đội gọn + "x/5 sở hữu". Chờ người dùng duyệt; có thể cần chỉnh nếu tên trên thẻ đội không khớp roster (thẻ hiện CHƯA CÓ sai).
- Còn treo từ thiết kế cũ: nút **Tóm tắt ↔ Chuyên sâu**, rút gọn nội dung từng tab.
- Live2D chưa kiểm chứng chạy thật trên GitHub Pages; NIKKE nào hiện "Chưa có Live2D cho X" thì cần bí danh tên.
- Mảng `OWN` (JS-NKACC-META) có vẻ thiếu Helm, Liberalio, Naga, Yulha: kiểm tra khi người dùng nhắc tới cột "Bạn" ở NIKKE META.
- Chỉ làm khi người dùng yêu cầu: dọn mục 01 acc chính, xoá `<template id="build-c-cu">`, cập nhật Limit Break/Core acc chính, đếm lại x/13 theo đội PvP mới.
