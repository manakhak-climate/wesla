const modal = document.getElementById("modal");
const title = document.getElementById("modalTitle");
const eyebrow = document.getElementById("modalEyebrow");
const text = document.getElementById("modalText");
const nameInput = document.getElementById("personName");
const detailInput = document.getElementById("personDetail");
const note = document.getElementById("formNote");
let mode = "volunteer";

function openModal(kind) {
  mode = kind;
  note.textContent = "";
  nameInput.value = "";
  detailInput.value = "";
  if (kind === "need") {
    eyebrow.textContent = "شارك احتياجًا"; title.textContent = "ما المساعدة المطلوبة؟";
    text.textContent = "اكتب وصفًا عامًا للاحتياج دون إضافة أرقام هاتف أو بيانات خاصة.";
    document.getElementById("nameLabel").firstChild.textContent = "عنوان الاحتياج";
    document.getElementById("personName").placeholder = "مثال: مساعدة في تعلم الحاسوب";
    document.getElementById("detailLabel").firstChild.textContent = "تفاصيل ومجال الاحتياج";
    detailInput.placeholder = "اشرح كيف يمكن للمجتمع المساعدة";
  } else {
    eyebrow.textContent = "ساهم معنا"; title.textContent = kind === "join" ? "أبدِ رغبتك في المساهمة" : "خلّينا نوصلك بالخير";
    text.textContent = "هذه نسخة تجريبية؛ لا ترسل بيانات شخصية أو معلومات حساسة.";
    document.getElementById("nameLabel").firstChild.textContent = "الاسم الأول";
    document.getElementById("personName").placeholder = "اكتب اسمك الأول فقط";
    document.getElementById("detailLabel").firstChild.textContent = "كيف تحب تساهم؟";
    detailInput.placeholder = "اكتب المجال أو المهارة التي تستطيع تقديمها";
  }
  modal.showModal();
}
document.getElementById("addNeedBtn").addEventListener("click", () => openModal("need"));
document.getElementById("volunteerBtn").addEventListener("click", () => openModal("volunteer"));
document.querySelectorAll(".join-btn").forEach(b => b.addEventListener("click", () => openModal("join")));
document.getElementById("loginBtn").addEventListener("click", () => {
  eyebrow.textContent = "حسابات وصلة"; title.textContent = "التسجيل غير متاح بعد";
  text.textContent = "هذه نسخة استعراضية للتجربة فقط. لا يوجد تسجيل دخول أو حسابات حقيقية حاليًا.";
  document.getElementById("nameLabel").hidden = true;
  document.getElementById("detailLabel").hidden = true;
  document.getElementById("saveBtn").hidden = true;
  modal.showModal();
});
modal.addEventListener("close", () => {
  document.getElementById("nameLabel").hidden = false;
  document.getElementById("detailLabel").hidden = false;
  document.getElementById("saveBtn").hidden = false;
});
document.querySelector(".close").addEventListener("click", () => modal.close());

document.getElementById("saveBtn").addEventListener("click", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim(), detail = detailInput.value.trim();
  if (!name || !detail) { note.textContent = "من فضلك أكمل الحقلين."; return; }
  if (mode === "need") {
    const card = document.createElement("article");
    card.className = "need-card";
    card.dataset.category = "مجتمع";
    card.innerHTML = '<span class="tag">مجتمع</span><div class="card-icon">✨</div>';
    const h = document.createElement("h3"); h.textContent = name;
    const p = document.createElement("p"); p.textContent = detail;
    const foot = document.createElement("div"); foot.className = "card-foot"; foot.innerHTML = "<span>احتياج مضاف محليًا</span>";
    card.append(h,p,foot); document.getElementById("needCards").prepend(card);
    document.getElementById("needCount").textContent = "١٣+";
  }
  note.textContent = "تم تسجيل طلبك تجريبيًا على هذه الصفحة فقط.";
  setTimeout(() => modal.close(), 1300);
});

document.getElementById("filters").addEventListener("click", (e) => {
  const btn = e.target.closest(".filter"); if (!btn) return;
  document.querySelectorAll(".filter").forEach(x => x.classList.remove("active"));
  btn.classList.add("active");
  const category = btn.dataset.filter;
  document.querySelectorAll("#needCards .need-card").forEach(card => {
    card.hidden = category !== "الكل" && card.querySelector(".tag")?.textContent !== category;
  });
});

document.getElementById("suggestBtn").addEventListener("click", () => {
  const field = document.getElementById("interest").value;
  const messages = {
    "تعليم":"يمكنك مساعدة طالب في فهم درس، أو مشاركة ملخصات تعليمية موثوقة.",
    "تقنية":"قدّم جلسة مبسطة عن استخدام الحاسوب أو أساسيات البرمجة.",
    "بيئة":"شارك في نشاط نظافة أو تشجير بالتنسيق مع جهة موثوقة.",
    "مجتمع":"ابدأ بسؤال مؤسسة مجتمعية قريبة عن احتياجاتها التطوعية."
  };
  document.getElementById("suggestion").textContent = messages[field] || "اختر مجالًا أولًا لنقترح عليك خطوة مناسبة.";
});
