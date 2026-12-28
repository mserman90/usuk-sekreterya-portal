const CHECKLIST = [
  {
    group: "Su Hukuku Dairesi (Sekreterya Koordinasyonu)",
    items: [
      "Taslak ve nihai gündemin hazırlanması",
      "DSİ salon tahsis yazısının yazılması",
      "Gündem akışının hazırlanması",
      "Bakanın konuşma akışı ve ana ekran sunum akışı",
      "Bakanın açılış ve kapanış konuşma metinleri",
      "Resmi davet yazılarının gönderilmesi",
      "Katılım/katılımcı listelerinin hazırlanması ve teyidi",
      "Toplantı öncesi basın bildirisi, davet ve X metni",
      "Toplantı sonrası basın bildirisi ve X metni"
    ]
  },
  {
    group: "İlgili Daire Başkanlıkları (Teknik İçerik)",
    items: [
      "A4 bilgi notlarının ve A5 bilgi kartlarının hazırlanması",
      "Sunumların hazırlanması ve Genel Müdür arzı",
      "Taslak kararların hazırlanması ve kurum görüşleri",
      "Havza ölçekli planların (SSTP/TYP) yönetici özetlerinin buluta yüklenmesi"
    ]
  },
  {
    group: "İdari İşler ve Koordinasyon Dairesi (Lojistik)",
    items: [
      "Protokol harici salon oturma düzeninin belirlenmesi",
      "Bakanlık logolu kurul üyesi isimlik kartlarının yazımı",
      "Görevli yaka kartı ve salon yönlendirme yazıları",
      "Yazıcı, A4 kağıt ve 2 adet sunum laptopu temini",
      "DSİ ile yemek/ikram ve teknik destek koordinasyonu",
      "Misafir karşılama ve araç ayarlama ekibi"
    ]
  }
];

const T_DAYS = [
  { code: "T-30", offset: -30, task: "Gündem önerisi yazılarının gönderilmesi", owner: "Su Hukuku D." },
  { code: "T-21", offset: -21, task: "Odak noktaları ve taslak gündem", owner: "Su Hukuku D. & İlgili D." },
  { code: "T-14", offset: -14, task: "DSİ salon ve USUK davet yazıları", owner: "Su Hukuku D." },
  { code: "T-7", offset: -7, task: "A4/A5 notlar, sunum arzı, taslak kararlar", owner: "İlgili Daireler" },
  { code: "T-5", offset: -5, task: "Bakan konuşma metni, basın/X taslakları", owner: "Su Hukuku D." },
  { code: "T-3", offset: -3, task: "Katılımcı teyidi ve salon/lojistik hazırlık", owner: "Su Hukuku & İdari İşler" },
  { code: "T+1", offset: 1, task: "Basın bildirisi, X metni ve nihai arşiv", owner: "Su Hukuku D." }
];

const DEFAULT_AGENDA = [
  { title: "Havza Ölçekli Planların Onaya Sunulması (SSTP/TYP)", unit: "HYDB / TKYDB", duration: "-", decision: "Hazırlığı tamamlanan planların onaylanması.", scores: [5,5,5,5,4,5] },
  { title: "Şebeke Kayıplarının Önlenmesi ve Su Verimliliği", unit: "Su Verimliliği D.", duration: "15’", decision: "Kayıp-kaçak azaltım hedeflerinin güncellenmesi.", scores: [5,5,5,4,5,4] },
  { title: "İklim Değişikliği ve Kuraklık Erken Uyarı", unit: "TKYDB", duration: "15’", decision: "Erken uyarı ve müdahale protokollerinin güçlendirilmesi.", scores: [5,4,4,4,5,5] },
  { title: "HSK Çıktıları ve Önceki Kararların Takibi", unit: "HYDB / Su Hukuku D.", duration: "15’", decision: "Öncelikli HSK önerilerinin ulusal takvime bağlanması.", scores: [5,4,4,5,4,5] },
  { title: "Arıtma Tesisi Bulunmayan Belediyeler ve OSB’ler", unit: "ÇŞİDB / HYDB", duration: "15’", decision: "Öncelikli yatırım/izleme listesinin oluşturulması.", scores: [4,4,4,4,4,5] },
  { title: "USBS ve Coğrafi Su Verilerinin Entegrasyonu", unit: "İSBSDB", duration: "10’", decision: "Servis tabanlı veri paylaşımının yaygınlaştırılması.", scores: [4,4,4,4,3,4] }
];

const DEFAULT_DECISIONS = [
  { code: "K1", summary: "Öncelikli HSK önerilerinin ulusal eylem takvimine bağlanması", owner: "SYGM (HYDB)", pct: 60, note: "3 havzadan ek veri bekleniyor." },
  { code: "K2", summary: "Şebeke kayıp-kaçak azaltım hedeflerinin güncellenmesi", owner: "SYGM (SVDB)", pct: 45, note: "Takvim içinde ilerliyor." },
  { code: "K3", summary: "Havza ölçekli kuraklık erken uyarı protokolleri", owner: "SYGM (TKYDB)", pct: 35, note: "Veri paylaşım protokolü imzası bekleniyor." },
  { code: "K4", summary: "Arıtma tesisi olmayan belediye/OSB öncelik listesi", owner: "ÇŞİDB (ÇYGM)", pct: 20, note: "Mevzuat taslağı onayı bekleniyor." },
  { code: "K5", summary: "Hazırlığı tamamlanan SSTP ve TYP’lerin onaylanması", owner: "HYDB / TKYDB", pct: 100, note: "Yönetici özetleri yayımlandı." }
];

let doneSet = new Set(JSON.parse(localStorage.getItem("usuk_done") || "[]"));
let agendaList = JSON.parse(localStorage.getItem("usuk_agenda") || "null") || DEFAULT_AGENDA;
let decisions = JSON.parse(localStorage.getItem("usuk_decisions") || "null") || DEFAULT_DECISIONS;
let selectedDecisionIdx = 2;

const $ = (id) => document.getElementById(id);

function getMeta() {
  const no = $("metaNo").value || "8";
  const dateRaw = $("metaDate").value || "2027-02-15";
  const time = $("metaTime").value || "10:00";
  const venue = $("metaVenue").value || "DSİ Genel Müdürlüğü Konferans Salonu";
  const [y, m, d] = dateRaw.split("-");
  return { no, dateRaw, dateStr: `${d}.${m}.${y}`, time, venue };
}

function addDays(isoDate, days) {
  const dt = new Date(isoDate + "T00:00:00");
  dt.setDate(dt.getDate() + days);
  return `${String(dt.getDate()).padStart(2, "0")}.${String(dt.getMonth() + 1).padStart(2, "0")}.${dt.getFullYear()}`;
}

function statusOf(pct, idx) {
  if (pct >= 100) return { label: "Tamamlandı", cls: "green" };
  if (idx === 2 && pct < 50) return { label: "Gecikmede", cls: "red" };
  if (pct <= 20) return { label: "Beklemede", cls: "gray" };
  return { label: "Devam Ediyor", cls: "yellow" };
}

function renderOverview() {
  const meta = getMeta();
  const totalChecks = CHECKLIST.reduce((s, g) => s + g.items.length, 0);
  const doneChecks = [...doneSet].length;
  const avgPct = Math.round(decisions.reduce((s, d) => s + d.pct, 0) / decisions.length);

  $("kpiGrid").innerHTML = `
    <div class="kpi"><div class="label">Aktif Toplantı</div><div class="value">${meta.no}. USUK</div></div>
    <div class="kpi"><div class="label">Hazırlık İlerlemesi</div><div class="value">${doneChecks}/${totalChecks}</div></div>
    <div class="kpi"><div class="label">Taslak Gündem</div><div class="value">${agendaList.length} Madde</div></div>
    <div class="kpi"><div class="label">Karar Ortalaması</div><div class="value">%${avgPct}</div></div>
  `;

  $("checklistProgress").textContent = `${doneChecks} / ${totalChecks}`;
  $("checklistContainer").innerHTML = CHECKLIST.map((g, gi) => `
    <div class="check-group">
      <h3>${g.group}</h3>
      ${g.items.map((item, ii) => {
        const key = `${gi}-${ii}`;
        const checked = doneSet.has(key);
        return `<label class="check-item ${checked ? "done" : ""}">
          <input type="checkbox" data-key="${key}" ${checked ? "checked" : ""} />
          <span>${item}</span>
        </label>`;
      }).join("")}
    </div>
  `).join("");

  $("checklistContainer").querySelectorAll("input[type=checkbox]").forEach(cb => {
    cb.addEventListener("change", (e) => {
      const k = e.target.dataset.key;
      if (e.target.checked) doneSet.add(k); else doneSet.delete(k);
      localStorage.setItem("usuk_done", JSON.stringify([...doneSet]));
      renderOverview();
    });
  });

  $("tdayBody").innerHTML = T_DAYS.map(t => `
    <tr>
      <td><strong>${t.code}</strong></td>
      <td>${addDays(meta.dateRaw, t.offset)}</td>
      <td>${t.task}</td>
      <td>${t.owner}</td>
    </tr>
  `).join("");
}

function renderAgenda() {
  const sorted = agendaList
    .map((a, idx) => ({ ...a, idx, total: a.scores.reduce((s, v) => s + Number(v), 0) }))
    .sort((a, b) => b.total - a.total);

  $("agendaBody").innerHTML = sorted.map((a, i) => {
    const isMain = a.total >= 25;
    return `<tr>
      <td>${i + 1}</td>
      <td>${a.duration || "15’"}</td>
      <td><strong>${a.title}</strong><br><small style="color:#64748b">${a.decision || ""}</small></td>
      <td>${a.unit}</td>
      <td><strong>${a.total}/30</strong></td>
      <td><span class="badge ${isMain ? "primary" : "gray"}">${isMain ? "Öncelikli Ana" : "Alternatif / Bilgi"}</span></td>
      <td><button class="btn-del" data-idx="${a.idx}" title="Sil">✕</button></td>
    </tr>`;
  }).join("");

  $("agendaBody").querySelectorAll(".btn-del").forEach(btn => {
    btn.addEventListener("click", () => {
      agendaList.splice(Number(btn.dataset.idx), 1);
      localStorage.setItem("usuk_agenda", JSON.stringify(agendaList));
      renderAgenda();
      renderOverview();
    });
  });
}

function renderDecisions() {
  const meta = getMeta();
  const completed = decisions.filter(d => d.pct >= 100).length;
  const delayed = decisions.filter((d, i) => statusOf(d.pct, i).cls === "red").length;
  const ongoing = decisions.filter((d, i) => statusOf(d.pct, i).cls === "yellow").length;

  $("decKpiGrid").innerHTML = `
    <div class="kpi"><div class="label">Toplam Karar</div><div class="value">${decisions.length}</div></div>
    <div class="kpi"><div class="label">Tamamlanan (Yeşil)</div><div class="value">${completed}</div></div>
    <div class="kpi"><div class="label">Devam Eden (Sarı)</div><div class="value">${ongoing}</div></div>
    <div class="kpi"><div class="label">Gecikmede (Kırmızı)</div><div class="value">${delayed}</div></div>
  `;

  $("decisionsBody").innerHTML = decisions.map((d, i) => {
    const st = statusOf(d.pct, i);
    return `<tr class="clickable" data-i="${i}">
      <td><strong>USUK-${meta.no} / ${d.code}</strong></td>
      <td>${d.summary}</td>
      <td>${d.owner}</td>
      <td><input type="range" min="0" max="100" step="5" value="${d.pct}" data-range="${i}" /> <strong>%${d.pct}</strong></td>
      <td><span class="badge ${st.cls}">${st.label}</span></td>
    </tr>`;
  }).join("");

  $("decisionsBody").querySelectorAll("tr.clickable").forEach(tr => {
    tr.addEventListener("click", () => {
      selectedDecisionIdx = Number(tr.dataset.i);
      renderA5();
    });
  });

  $("decisionsBody").querySelectorAll("input[type=range]").forEach(r => {
    r.addEventListener("input", (e) => {
      e.stopPropagation();
      const idx = Number(e.target.dataset.range);
      decisions[idx].pct = Number(e.target.value);
      localStorage.setItem("usuk_decisions", JSON.stringify(decisions));
      selectedDecisionIdx = idx;
      renderDecisions();
      renderOverview();
    });
  });

  renderA5();
}

function renderA5() {
  const meta = getMeta();
  const d = decisions[selectedDecisionIdx] || decisions[0];
  const st = statusOf(d.pct, selectedDecisionIdx);
  $("a5Preview").innerHTML = `
    <h3>${meta.no}. USUK | USUK-${meta.no} / ${d.code}</h3>
    <div class="a5-row"><strong>Karar:</strong> ${d.summary}</div>
    <div class="a5-row"><strong>Sorumlu:</strong> ${d.owner}</div>
    <div class="a5-row"><strong>Gerçekleşme:</strong> %${d.pct} — <span class="badge ${st.cls}">${st.label}</span></div>
    <div class="a5-row"><strong>Risk / Güncel Not:</strong> ${d.note}</div>
  `;
}

function renderTemplate() {
  const m = getMeta();
  const t = $("templateSelect").value;
  const templates = {
    salon: `T.C.\nTARIM VE ORMAN BAKANLIĞI\nSu Yönetimi Genel Müdürlüğü\n\nKonu: ${m.no}. Ulusal Su Kurulu Toplantısı Salon Tahsisi\nDağıtım: Devlet Su İşleri Genel Müdürlüğüne\n\n${m.no}. Ulusal Su Kurulu Toplantısı'nın ${m.dateStr} tarihinde saat ${m.time}'da Genel Müdürlüğünüz ${m.venue}'nda gerçekleştirilmesi planlanmaktadır.\n\nSalonun tahsisi, teknik destek ve ikram/yemek hizmetleri hususunda gereğini arz/rica ederim.`,
    davet: `T.C.\nTARIM VE ORMAN BAKANLIĞI\nSu Yönetimi Genel Müdürlüğü\n\nKonu: ${m.no}. Ulusal Su Kurulu Toplantısı Daveti\nDağıtım: Dağıtım Yerlerine\n\n${m.no}. Ulusal Su Kurulu Toplantısı, ${m.dateStr} tarihinde saat ${m.time}'da ${m.venue}'nda gerçekleştirilecektir.\n\nKatılım durumunuzun en geç ${addDays(m.dateRaw, -5)} tarihine kadar bildirilmesi hususunda gereğini arz/rica ederim.\n\nEk: Toplantı Gündemi`,
    gundem_talep: `T.C.\nTARIM VE ORMAN BAKANLIĞI\nSu Yönetimi Genel Müdürlüğü\n\nKonu: ${m.no}. Ulusal Su Kurulu Toplantısı Gündem Önerileri\nDağıtım: İlgili Kurum / Daire Başkanlıklarına\n\n${m.no}. Ulusal Su Kurulu Toplantısı gündem hazırlıkları başlatılmıştır. Görüş ve önerilerinizin en geç ${addDays(m.dateRaw, -30)} tarihine kadar iletilmesini arz/rica ederim.`,
    basin: `${m.dateStr} – Ankara\n${m.no}. Ulusal Su Kurulu Toplantısı Gerçekleştirildi\n\nTarım ve Orman Bakanlığı koordinesinde ${m.venue}'nda düzenlenen ${m.no}. Ulusal Su Kurulu Toplantısı'nda su kaynaklarının sürdürülebilir yönetimi ve iklim değişikliğine uyum başlıkları ele alındı.`,
    tweet: `Toplantı Öncesi:\n${m.no}. Ulusal Su Kurulu Toplantısı, ${m.dateStr} tarihinde ${m.venue}'nda gerçekleştiriliyor. #UlusalSuKurulu #SuYönetimi\n\nToplantı Sonrası:\n${m.no}. Ulusal Su Kurulu Toplantımızı tamamladık. Suyumuzun geleceği için önemli kararlar aldık. 💧 #UlusalSuKurulu #SuyunuKoru`,
    konusma: `AÇILIŞ:\nSayın Bakan Yardımcılarım, Değerli Kurul Üyeleri;\n${m.no}. Ulusal Su Kurulu Toplantımıza hoş geldiniz. Bugün ${m.dateStr} tarihinde su kaynaklarımızın geleceği için kritik başlıkları değerlendireceğiz.\n\nKAPANIŞ:\nKatkılarınız için teşekkür ediyor, alınan kararların ilgili kurumlarca titizlikle takip edilmesini diliyorum.`
  };
  $("templateOutput").value = templates[t] || "";
}

document.querySelectorAll(".tab").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".tab, .panel").forEach(el => el.classList.remove("active"));
    btn.classList.add("active");
    $(`tab-${btn.dataset.tab}`).classList.add("active");
  });
});

["metaNo", "metaDate", "metaTime", "metaVenue"].forEach(id => {
  $(id).addEventListener("input", () => {
    renderOverview();
    renderDecisions();
    renderTemplate();
  });
});

$("agendaForm").addEventListener("submit", (e) => {
  e.preventDefault();
  agendaList.push({
    title: $("agTitle").value.trim(),
    unit: $("agUnit").value.trim(),
    duration: $("agDuration").value.trim() || "15’",
    decision: $("agDecision").value.trim(),
    scores: [1,2,3,4,5,6].map(n => Math.min(5, Math.max(1, Number($(`sc${n}`).value) || 3)))
  });
  localStorage.setItem("usuk_agenda", JSON.stringify(agendaList));
  e.target.reset();
  renderAgenda();
  renderOverview();
});

$("templateSelect").addEventListener("change", renderTemplate);
$("copyBtn").addEventListener("click", () => {
  const area = $("templateOutput");
  const done = () => {
    $("copyBtn").textContent = "Kopyalandı!";
    setTimeout(() => ($("copyBtn").textContent = "Panoya Kopyala"), 1500);
  };
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(area.value).then(done).catch(() => {
      area.select();
      document.execCommand("copy");
      done();
    });
  } else {
    area.select();
    document.execCommand("copy");
    done();
  }
});

renderOverview();
renderAgenda();
renderDecisions();
renderTemplate();
