(() => {
  const SPELL_FIXES = {
  "chao": [
    "chào",
    "cháo",
    "chảo",
    "chào bạn",
    "chào mọi người"
  ],
  "viet": [
    "viết",
    "Việt",
    "việt",
    "Việt Nam"
  ],
  "duoc": [
    "được",
    "dược",
    "được rồi"
  ],
  "ban": [
    "bạn",
    "bàn",
    "bán",
    "bận",
    "bản"
  ],
  "cam": [
    "cảm",
    "cam",
    "cầm",
    "cấm",
    "cảm ơn"
  ],
  "on": [
    "ơn",
    "ổn",
    "ồn",
    "ôn"
  ],
  "minh": [
    "mình",
    "minh",
    "mình thấy"
  ],
  "cung": [
    "cũng",
    "cùng",
    "cứng",
    "cung"
  ],
  "nhung": [
    "những",
    "nhưng"
  ],
  "nguoi": [
    "người",
    "nguội",
    "mọi người"
  ],
  "tieng": [
    "tiếng",
    "tiếng Việt",
    "tiếng Anh"
  ],
  "thay": [
    "thấy",
    "thầy",
    "thay",
    "thay đổi"
  ],
  "rat": [
    "rất",
    "rát",
    "rất hay"
  ],
  "nhieu": [
    "nhiều",
    "nhiêu",
    "nhiều quá"
  ],
  "lam": [
    "làm",
    "lắm",
    "lầm",
    "làm sao",
    "lạm",
    "lăm",
    "lầm",
    "lâm",
    "lấm",
    "lậm",
	"lắm"
  ],
  "tot": [
    "tốt",
    "tốt quá",
    "tốt lắm"
  ],
  "hay": [
    "hay",
    "hãy",
    "hây",
    "hay quá"
  ],
  "xin": [
    "xin",
    "xịn",
    "xin chào",
    "xin hỏi"
  ],
  "tim": [
    "tìm",
    "tím",
    "tìm kiếm"
  ],
  "kiem": [
    "kiếm",
    "kiểm",
    "kiểm tra"
  ],
  "binh": [
    "bình",
    "bình luận"
  ],
  "luan": [
    "luận",
    "luân",
    "luận điểm"
  ],
  "bai": [
    "bài",
    "bãi",
    "bại",
    "bài viết"
  ],
  "chinh": [
    "chính",
    "chỉnh"
  ],
  "ta": [
    "tả",
    "tà",
    "tá",
    "tã",
    "tạ"
  ],
  "sua": [
    "sửa",
    "sữa",
    "sủa"
  ],
  "sữa": [
    "sữa chua",
    "sữa chữa"
  ],
  "chuan": [
    "chuẩn",
    "chuẩn quá"
  ],
  "xac": [
    "xác",
    "xác nhận"
  ],
  "khong": [
    "không",
    "không biết",
    "không có",
    "khống"
  ],
  "ko": [
    "không",
    "không có",
    "không biết"
  ],
  "dc": [
    "được",
    "được rồi",
    "được nha",
	"được lắm"
  ],
  "đc": [
    "được",
    "được rồi",
    "được nha",
	"được lắm"
  ],
  "ng": [
    "người",
    "mọi người",
	"ngu"
  ],
  "gi": [
    "gì",
    "cái gì"
  ],
  "mik": [
    "mình",
    "mình nghĩ"
  ],
  "mk": [
    "mình",
    "mình nghĩ"
  ],
  "ntn": [
    "như thế nào"
  ],
  "nchung": [
    "nói chung"
  ],
  "bt": [
    "bình thường",
    "biết"
  ],
  "cua": [
    "của",
    "cửa",
    "cua"
  ],
  "dung": [
    "đúng",
    "dùng",
    "đừng",
    "dừng"
  ],
  "di": [
    "đi",
    "dì",
    "dị"
  ],
  "den": [
    "đến",
    "đen",
    "đèn"
  ],
  "cho": [
    "chờ",
    "chợ",
    "chó"
  ],
  "co": [
    "có",
    "cô",
    "cơ",
    "cổ",
    "cò"
  ],
  "la": [
    "là",
    "lá",
    "lã",
    "lạ"
  ],
  "ma": [
    "mà",
    "má",
    "mả",
    "mã",
    "mạ"
  ],
  "nay": [
    "này",
    "nảy",
    "hôm nay"
  ],
  "hom": [
    "hôm",
    "hôm nay",
    "hôm qua",
	"hôm kia"
  ],
  "ngay": [
    "ngày",
    "ngáy",
    "ngây",
    "ngấy",
    "ngậy"
  ],
  "noi": [
    "nói",
    "nơi",
    "nồi",
    "nổi",
    "nối",
    "nội",
  ],
  "nghe": [
    "nghe",
    "nghề",
    "nghệ"
  ],
  "hoi": [
    "hỏi",
    "hơi",
    "hội",
    "hôi"
  ],
  "biet": [
    "biết",
    "biệt"
  ],
  "hieu": [
    "hiểu",
    "hiệu",
    "hữu"
  ],
  "thich": [
    "thích",
    "thích quá"
  ],
  "yeu": [
    "yêu",
    "yếu"
  ],
  "dep": [
    "đẹp",
    "dép",
    "đẹp quá"
  ],
  "vui": [
    "vui quá",
	"vui vẻ",
    "vùi",
  ],
  "buon": [
    "buồn",
    "buôn"
  ],
  "nho": [
    "nhớ",
    "nhỏ",
    "nhó",
    "nhọ",
    "nhô",
    "nhộn",
    "nhơ",
    "nhờ",
    "nhở",
  ],
  "quen": [
    "quên",
    "quen"
  ],
  "xem": [
    "xem",
    "xém"
  ],
  "doc": [
    "đọc",
    "dọc",
    "độc"
  ],
  "hoc": [
    "học",
    "hốc"
  ],
  "mua": [
    "mua",
    "mưa",
    "múa",
    "mùa",
    "mủa",
    "mũa",
    "mụa",
    "mừa",
    "mứa",
    "mửa",
    "mữa",
    "mựa"
  ],
  "an": [
    "ăn",
    "an",
    "ấn"
  ],
  "uong": [
    "uống",
    "ương"
  ],
  "ngu": [
    "ngủ",
    "ngụ",
    "ngu"
  ],
  "day": [
    "đây",
    "dạy",
    "dậy",
    "đầy"
  ],
  "doi": [
    "đợi",
    "đổi",
    "đời",
    "đôi",
    "đói"
  ],
  "can": [
    "cần",
    "căn",
    "cân",
    "cạn"
  ],
  "muon": [
    "muốn",
    "muộn",
    "mượn"
  ],
  "nen": [
    "nên",
    "nền",
	"nến",
    "nén"
  ],
  "phai": [
    "phải",
    "phái"
  ],
  "se": [
    "sẽ",
    "sẻ"
  ],
  "da": [
    "đã",
    "đá",
    "đa"
  ],
  "dang": [
    "đang",
    "đăng",
    "dạng",
    "đáng"
  ],
  "chu": [
    "chữ",
    "chủ",
    "chú",
    "chứ"
  ],
  "tu": [
    "từ",
    "tự",
    "tư",
    "tù",
    "tu",
    "tú",
    "tủ",
    "tũ",
    "tụ",
    "tứ",
    "tử",
    "tữ"
  ],
  "cau": [
    "câu",
    "cậu",
    "cầu"
  ],
  "so": [
    "số",
    "sợ",
    "sở",
    "sò",
    "sọ",
    "sồ",
    "sổ",
    "sơ",
    "sờ",
    "sớ",
    "sỡ"
  ],
  "ten": [
    "tên",
    "tên là"
  ],
  "anh": [
    "ảnh",
    "anh",
    "ánh"
  ],
  "em": [
    "em",
    "êm"
  ],
  "chi": [
    "chị",
    "chỉ",
    "chi"
  ],
  "nha": [
    "nha",
    "nhà",
    "nhá",
    "nhả",
    "nhã",
    "nhạ"
  ],
  "qua": [
    "quá",
    "qua",
    "quà",
    "quả",
    "quã",
    "quạ"
  ],
  "roi": [
    "rồi",
    "rơi",
    "rối"
  ],
  "nua": [
    "nữa",
    "nửa"
  ],
  "sao": [
    "sao",
    "xào",
    "sáo"
  ],
  "dau": [
    "đâu",
    "đau",
    "đầu",
    "dấu",
    "dầu"
  ],
  "nhu": [
    "như",
    "nhu"
  ],
  "the": [
    "thế",
    "thể",
    "thẻ"
  ],
  "moi": [
    "mọi",
    "mới",
    "mời",
    "môi"
  ],
  "truoc": [
    "trước",
    "trượt"
  ],
  "sau": [
    "sau",
    "sâu",
    "sáu",
    "sàu",
    "sầu",
    "sấu"
  ],
  "gio": [
    "giờ",
    "gió",
    "giỏ"
  ],
  "phut": [
    "phút",
    "phụt"
  ],
  "nam": [
    "năm",
    "nằm",
    "nắm",
    "nám",
    "nẳm",
  ],
  "thang": [
    "tháng",
    "thắng",
    "thẳng"
  ],
  "tuan": [
    "tuần",
    "tuân"
  ],
  "cach": [
    "cách",
    "cách làm",
    "cách sửa"
  ],
  "huong": [
    "hướng",
    "hương",
    "hướng dẫn"
  ],
  "chia": [
    "chia",
    "chia sẻ",
  ],
  "gui": [
    "gửi",
    "gửi bạn"
  ],
  "nhan": [
    "nhận",
    "nhắn",
    "nhân",
    "nhấn"
  ],
  "chon": [
    "chọn",
    "chốn",
    "chồn"
  ],
  "chay": [
    "chạy",
    "cháy",
    "chảy"
  ],
  "mo": [
    "mở",
    "mơ",
    "mờ",
    "mỏ",
    "mò",
    "mõ",
    "mô",
    "mồ",
    "mố",
    "mổ",
    "mộ",
    "mớ",
    "mỡ",
    "mợ"
  ],
  "man": [
    "man",
    "màn",
    "mán",
    "mản",
    "mãn",
    "mạn",
    "măn",
    "mằn",
    "mắn",
    "mẳn",
    "mẵn",
    "mặn",
    "mân",
    "mần",
    "mấn",
    "mẩn",
    "mẫn",
    "mận"
  ],
  "mat": [
    "mát",
    "mạt",
    "mắt",
    "mặt",
    "mất",
    "mật"
  ],
  "may": [
    "may",
    "mày",
    "máy",
    "mảy",
    "mãy",
    "mạy",
    "mây",
    "mầy",
    "mấy",
    "mẩy",
    "mẫy",
    "mậy"
  ],
  "pha": [
    "pha",
    "phà",
    "phá",
    "phả",
    "phã",
    "phạ"
  ],
  "ra": [
    "ra",
    "rà",
    "rá",
    "rả",
    "rã",
    "rạ"
  ],
  "sa": [
    "sa",
    "sà",
    "sá",
    "sả",
    "sã",
    "sạ"
  ],
  "tai": [
    "tai",
    "tài",
    "tái",
    "tải",
    "tãi",
    "tại"
  ],
  "tam": [
    "tam",
    "tàm",
    "tám",
    "tảm",
    "tãm",
    "tạm",
    "tăm",
    "tằm",
    "tắm",
    "tẳm",
    "tẵm",
    "tặm",
    "tâm",
    "tầm",
    "tấm",
    "tẩm",
    "tẫm",
    "tậm"
  ],
  "tan": [
    "tan",
    "tàn",
    "tán",
    "tản",
    "tãn",
    "tạn",
    "tăn",
    "tằn",
    "tắn",
    "tẳn",
    "tẵn",
    "tặn",
    "tân",
    "tần",
    "tấn",
    "tẩn",
    "tẫn",
    "tận"
  ],
  "tay": [
    "tay",
    "tày",
    "táy",
    "tảy",
    "tãy",
    "tạy",
    "tây",
    "tầy",
    "tấy",
    "tẩy",
    "tẫy",
    "tậy"
  ],
  "thanh": [
    "thanh",
    "thành",
    "thánh",
    "thảnh",
    "thãnh",
    "thạnh"
  ],
  "thoi": [
    "thòi",
    "thói",
    "thỏi",
    "thọi",
    "thôi",
    "thối",
    "thổi",
    "thơi",
    "thời",
    "thới"
  ],
  "thu": [
    "thù",
    "thú",
    "thủ",
    "thụ",
    "thư",
    "thứ",
    "thử",
    "thự"
  ],
  "tien": [
    "tiên",
    "tiền",
    "tiến",
    "tiển",
    "tiễn",
    "tiện"
  ],
  "tinh": [
    "tình",
    "tính",
    "tỉnh",
    "tịnh"
  ],
  "to": [
    "tò",
    "tó",
    "tỏ",
    "tọ",
    "tô",
    "tố",
    "tổ",
    "tơ",
    "tờ",
    "tớ",
    "tở",
    "tợ"
  ],
  "tra": [
    "trà",
    "trá",
    "trả",
    "trạ"
  ],
  "troi": [
    "trói",
    "trọi",
    "trôi",
    "trồi",
    "trội",
    "trời",
  ],
  "va": [
    "va",
    "và",
    "vá",
    "vạ"
  ],
  "van": [
    "ván",
    "vạn",
    "văn",
    "vắn",
    "vặn",
    "vân",
    "vấn",
    "vận"
  ],
  "ve": [
    "vé",
    "vẻ",
    "vẽ",
    "vẹ",
    "vê",
    "về",
    "vế",
    "vệ"
  ],
  "vi": [
    "vi",
    "vì",
    "ví",
    "vỉ",
    "vĩ",
    "vị"
  ],
  "vo": [
    "vò",
    "vó",
    "vỏ",
    "vọ",
    "vô",
    "vơ",
    "vở",
    "vỡ",
    "vợ"
  ],
  "xa": [
    "xà",
    "xá",
    "xả",
    "xã",
    "xạ"
  ],
  "xe": [
    "xè",
    "xé",
    "xẻ",
    "xê",
    "xề",
    "xế",
    "xể",
    "xễ",
    "xệ"
  ],
  "xu": [
    "xù",
    "xú",
    "xứ",
    "xử",
    "xữ",
    "xự"
  ],
  "y": [
    "ý",
    "ỷ",
  ],
  "dong": [
    "đóng",
    "đông",
    "đồng",
    "dòng",
    "động",
"đồng"
  ],
  "bat": [
    "bật",
    "bắt",
    "bát"
  ],
  "tat": [
    "tắt",
    "tất",
    "tát"
  ],
  "loi": [
    "lỗi",
    "lời",
    "lợi",
    "lối"
  ],
  "phan": [
    "phần",
    "phân",
    "phấn"
  ],
};
  const DEFAULT_VISIBLE_COUNT = 8;

  let settings = { enabled: true, disabledDomains: [] };
  let activeEl = null;
  let suggestions = [];
  let isExpanded = false;
  let activeIndex = 0;
  let debounceTimer = null;
  let savedRange = null;
  let savedInputStart = 0;
  let savedInputEnd = 0;
  let isPointerInPopover = false;
  let blurCloseTimer = null;

  const popover = document.createElement("div");
  popover.className = "ss-popover";
  document.documentElement.appendChild(popover);

  popover.addEventListener("pointerenter", () => {
    isPointerInPopover = true;
    clearTimeout(blurCloseTimer);
  });
  popover.addEventListener("pointerleave", () => {
    isPointerInPopover = false;
  });
  popover.addEventListener("mousedown", () => {
    clearTimeout(blurCloseTimer);
  });

  function loadSettings() {
    chrome.storage.sync.get(["enabled", "disabledDomains"], (data) => {
      settings.enabled = data.enabled !== undefined ? data.enabled : true;
      settings.disabledDomains = data.disabledDomains || [];
      if (!isAllowedHere()) hidePopover();
    });
  }
  function isAllowedHere() {
    if (!settings.enabled) return false;
    return !settings.disabledDomains.includes(window.location.hostname);
  }
  loadSettings();
  chrome.storage.onChanged.addListener(() => loadSettings());

  function resolveTargetInput(el) {
    if (!el) return null;
    const node = el.nodeType === 1 ? el : el.parentElement;
    if (!node) return null;
    const tag = node.tagName.toLowerCase();
    if (tag === "textarea") return node;
    if (tag === "input") {
      const type = (node.type || "text").toLowerCase();
      if (["text", "search", ""].includes(type)) return node;
      const role = (node.getAttribute("role") || "").toLowerCase();
      if (["searchbox", "combobox"].includes(role)) return node;
      return null;
    }
    return node.closest('[contenteditable="true"], [contenteditable=""], [role="textbox"], [role="searchbox"], [role="combobox"]');
  }
  function isEditableEl(el) {
    const tag = el.tagName.toLowerCase();
    if (tag === "input" || tag === "textarea") return false;
    return el.isContentEditable || ["textbox", "searchbox", "combobox"].includes((el.getAttribute("role") || "").toLowerCase());
  }
  function saveSelection(el) {
    if (!el) return;
    if (isEditableEl(el)) {
      const sel = window.getSelection();
      if (sel && sel.rangeCount > 0) {
        const range = sel.getRangeAt(0);
        if (el.contains(range.commonAncestorContainer)) savedRange = range.cloneRange();
      }
    } else {
      savedInputStart = el.selectionStart || 0;
      savedInputEnd = el.selectionEnd || 0;
    }
  }
  function getTextNodeAndOffset(el) {
    const sel = window.getSelection();
    let range = null;
    if (sel && sel.rangeCount > 0 && el.contains(sel.anchorNode)) range = sel.getRangeAt(0);
    else if (savedRange && el.contains(savedRange.commonAncestorContainer)) range = savedRange;
    if (range) {
      let node = range.endContainer, offset = range.endOffset;
      if (node.nodeType === 3) return { node, offset };
      if (node.childNodes && node.childNodes.length > 0) {
        const idx = Math.max(0, Math.min(offset - 1, node.childNodes.length - 1));
        const walker = document.createTreeWalker(node.childNodes[idx], NodeFilter.SHOW_TEXT);
        let last = null;
        while (walker.nextNode()) last = walker.currentNode;
        if (last) return { node: last, offset: last.textContent.length };
      }
    }
    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    let lastText = null;
    while (walker.nextNode()) lastText = walker.currentNode;
    return lastText ? { node: lastText, offset: lastText.textContent.length } : { node: null, offset: 0 };
  }
  function getLastWord(el) {
    if (isEditableEl(el)) {
      const { node, offset } = getTextNodeAndOffset(el);
      if (!node) return { word: "", startOffset: 0, endOffset: 0, node: null };
      const textBefore = node.textContent.slice(0, offset);
      const match = textBefore.match(/([\p{L}\p{N}_-]+)$/u);
      return match ? { word: match[1], startOffset: offset - match[1].length, endOffset: offset, node } : { word: "", startOffset: offset, endOffset: offset, node };
    } else {
      const pos = el.selectionStart !== null ? el.selectionStart : savedInputStart;
      const textBefore = (el.value || "").slice(0, pos);
      const match = textBefore.match(/([\p{L}\p{N}_-]+)$/u);
      return match ? { word: match[1], startOffset: pos - match[1].length, endOffset: pos, pos } : { word: "", startOffset: pos, endOffset: pos, pos };
    }
  }
  function buildSuggestions(word) {
    if (!word) return [];
    const lower = word.toLowerCase();
    const list = [], seen = new Set();
    if (SPELL_FIXES[lower]) {
      for (const candidate of SPELL_FIXES[lower]) {
        if (candidate === word || seen.has(candidate)) continue;
        seen.add(candidate);
        list.push({ text: candidate, type: candidate.includes(" ") ? "Cụm từ" : "Sửa lỗi" });
      }
    }
    if (lower.length >= 2) {
      for (const [k, candidates] of Object.entries(SPELL_FIXES)) {
        if (k.startsWith(lower) && k !== lower) {
          const first = candidates[0];
          if (!seen.has(first) && first !== word) {
            seen.add(first);
            list.push({ text: first, type: "Gợi ý" });
          }
        }
      }
    }
    return list;
  }
  function positionPopover(el) {
    const rect = el.getBoundingClientRect();
    const scrollX = window.scrollX || document.documentElement.scrollLeft;
    const scrollY = window.scrollY || document.documentElement.scrollTop;
    popover.style.display = "block";
    const popRect = popover.getBoundingClientRect();
    let top = rect.bottom + scrollY + 6;
    let left = rect.left + scrollX;
    if (rect.bottom + popRect.height + 12 > window.innerHeight && rect.top > popRect.height + 12) top = rect.top + scrollY - popRect.height - 6;
    if (left + popRect.width > scrollX + window.innerWidth - 10) left = Math.max(8, scrollX + window.innerWidth - popRect.width - 10);
    popover.style.top = `${top}px`;
    popover.style.left = `${left}px`;
  }
  function renderPopover() {
    if (!activeEl || suggestions.length === 0) { hidePopover(); return; }
    popover.innerHTML = "";
    const visibleItems = isExpanded ? suggestions : suggestions.slice(0, DEFAULT_VISIBLE_COUNT);
    if (activeIndex >= visibleItems.length) activeIndex = visibleItems.length - 1;
    const listEl = document.createElement("div");
    listEl.className = "ss-list";
    visibleItems.forEach((item, idx) => {
      const row = document.createElement("div");
      row.className = "ss-item" + (idx === activeIndex ? " ss-active" : "");
      const label = document.createElement("span"); label.textContent = item.text;
      const badge = document.createElement("span"); badge.className = "ss-badge"; badge.textContent = item.type;
      row.appendChild(label); row.appendChild(badge);
      row.addEventListener("mouseenter", () => { activeIndex = idx; updateActiveHighlight(); });
      row.addEventListener("mousedown", (e) => { e.preventDefault(); e.stopPropagation(); applySuggestion(item.text); });
      listEl.appendChild(row);
    });
    popover.appendChild(listEl);
    if (suggestions.length > DEFAULT_VISIBLE_COUNT) {
      const remaining = suggestions.length - DEFAULT_VISIBLE_COUNT;
      const moreBtn = document.createElement("button");
      moreBtn.type = "button"; moreBtn.className = "ss-more-btn";
      moreBtn.textContent = isExpanded ? "▲ Thu gọn" : `▼ Xem thêm (${remaining} từ)`;
      moreBtn.addEventListener("mousedown", (e) => { e.preventDefault(); e.stopPropagation(); isExpanded = !isExpanded; renderPopover(); });
      popover.appendChild(moreBtn);
    }
    const hint = document.createElement("div");
    hint.className = "ss-hint";
    hint.textContent = "Tab / Enter để chọn • ↑↓ di chuyển • Esc đóng";
    popover.appendChild(hint);
    positionPopover(activeEl);
  }
  function updateActiveHighlight() {
    const rows = popover.querySelectorAll(".ss-item");
    rows.forEach((row, idx) => {
      if (idx === activeIndex) { row.classList.add("ss-active"); row.scrollIntoView({ block: "nearest" }); }
      else row.classList.remove("ss-active");
    });
  }
  function hidePopover() {
    clearTimeout(blurCloseTimer);
    isPointerInPopover = false;
    popover.style.display = "none";
    suggestions = [];
    isExpanded = false;
    activeIndex = 0;
  }
  function insertTextIntoFacebookOrEditable(el, newWord) {
    const info = getLastWord(el);
    if (!info.node) return;
    const textToInsert = newWord + " ";
    el.focus();
    const sel = window.getSelection();
    const range = document.createRange();
    range.setStart(info.node, info.startOffset);
    range.setEnd(info.node, info.endOffset);
    sel.removeAllRanges(); sel.addRange(range);
    let inserted = false;
    try {
      const beforeEvt = new InputEvent("beforeinput", { bubbles: true, cancelable: true, inputType: "insertText", data: textToInsert });
      el.dispatchEvent(beforeEvt);
      if (beforeEvt.defaultPrevented) inserted = true;
    } catch {}
    if (!inserted) {
      try {
        const dt = new DataTransfer(); dt.setData("text/plain", textToInsert);
        const pasteEvt = new ClipboardEvent("paste", { bubbles: true, cancelable: true, clipboardData: dt });
        el.dispatchEvent(pasteEvt);
        if (pasteEvt.defaultPrevented) inserted = true;
      } catch {}
    }
    if (!inserted) { try { document.execCommand("insertText", false, textToInsert); } catch {} }
  }
  function applySuggestion(newText) {
    if (!activeEl) return;
    if (isEditableEl(activeEl)) {
      insertTextIntoFacebookOrEditable(activeEl, newText);
    } else {
      activeEl.focus();
      const info = getLastWord(activeEl);
      const val = activeEl.value || "";
      const before = val.slice(0, info.startOffset);
      const after = val.slice(info.endOffset);
      const replacement = newText + " ";
      const nextVal = before + replacement + after;
      const nativeSetter = Object.getOwnPropertyDescriptor(
        activeEl.tagName.toLowerCase() === "textarea" ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype,
        "value"
      )?.set;
      if (nativeSetter) nativeSetter.call(activeEl, nextVal); else activeEl.value = nextVal;
      const newPos = before.length + replacement.length;
      activeEl.setSelectionRange(newPos, newPos);
      activeEl.dispatchEvent(new Event("input", { bubbles: true }));
      activeEl.dispatchEvent(new Event("change", { bubbles: true }));
    }
    hidePopover();
  }
  function handleTyping(el) {
    clearTimeout(blurCloseTimer);
    activeEl = el;
    saveSelection(el);
    clearTimeout(debounceTimer);
    debounceTimer = setTimeout(() => {
      const info = getLastWord(el);
      suggestions = buildSuggestions(info.word);
      isExpanded = false;
      activeIndex = 0;
      renderPopover();
    }, 100);
  }
  function onInput(e) {
    if (!isAllowedHere()) return;
    const target = (e.composedPath && e.composedPath()[0]) || e.target;
    const el = resolveTargetInput(target);
    if (!el) return;
    handleTyping(el);
  }
  function onKeyUp(e) {
    if (!isAllowedHere()) return;
    if (["ArrowDown", "ArrowUp", "Enter", "Tab", "Escape"].includes(e.key)) return;
    const target = (e.composedPath && e.composedPath()[0]) || e.target;
    const el = resolveTargetInput(target);
    if (!el) return;
    saveSelection(el);
  }
  function onKeyDown(e) {
    if (popover.style.display === "none" || suggestions.length === 0) return;
    const visibleCount = isExpanded ? suggestions.length : Math.min(DEFAULT_VISIBLE_COUNT, suggestions.length);
    if (e.key === "ArrowDown") {
      e.preventDefault(); e.stopPropagation();
      if (!isExpanded && activeIndex === visibleCount - 1 && suggestions.length > DEFAULT_VISIBLE_COUNT) {
        isExpanded = true; activeIndex = visibleCount; renderPopover();
      } else { activeIndex = (activeIndex + 1) % visibleCount; updateActiveHighlight(); }
    } else if (e.key === "ArrowUp") {
      e.preventDefault(); e.stopPropagation();
      activeIndex = (activeIndex - 1 + visibleCount) % visibleCount; updateActiveHighlight();
    } else if (e.key === "Tab" || e.key === "Enter") {
      e.preventDefault(); e.stopPropagation();
      const visibleItems = isExpanded ? suggestions : suggestions.slice(0, DEFAULT_VISIBLE_COUNT);
      applySuggestion(visibleItems[activeIndex].text);
    } else if (e.key === "Escape") { hidePopover(); }
  }

  document.addEventListener("input", onInput, true);
  document.addEventListener("keyup", onKeyUp, true);
  document.addEventListener("keydown", onKeyDown, true);
  document.addEventListener("selectionchange", () => { if (activeEl) saveSelection(activeEl); });
  document.addEventListener("focusin", (e) => {
    const target = (e.composedPath && e.composedPath()[0]) || e.target;
    if (popover.contains(target)) { clearTimeout(blurCloseTimer); return; }
    const el = resolveTargetInput(target);
    if (el) { clearTimeout(blurCloseTimer); activeEl = el; }
  }, true);
  document.addEventListener("blur", (e) => {
    const target = (e.composedPath && e.composedPath()[0]) || e.target;
    clearTimeout(blurCloseTimer);
    blurCloseTimer = setTimeout(() => {
      const active = document.activeElement;
      if (isPointerInPopover || (active && popover.contains(active)) || (target && popover.contains(target))) return;
      hidePopover();
    }, 350);
  }, true);
  window.addEventListener("scroll", (e) => {
    const target = (e.composedPath && e.composedPath()[0]) || e.target;
    if (target && popover.contains(target)) return;
    hidePopover();
  }, true);
  window.addEventListener("resize", hidePopover);
})();
