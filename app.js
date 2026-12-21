/* 贝肯个人网站 — 前端交互
 * 纯静态实现：哈希路由 + 移动端菜单 + 导航高亮 + 案例筛选 + 科研分诊
 * 无外部依赖、无外部追踪脚本
 */
(function () {
  "use strict";

  var PAGES = ["home", "cases", "services", "about", "triage"];
  var DEFAULT_PAGE = "home";

  var menuButton = document.getElementById("menuButton");
  var siteNav = document.getElementById("siteNav");

  /* ============================================================
   * 科研分诊数据
   * 不同数据 / 基础 × 不同要求 → 适合的文章类型
   * ============================================================ */
  var TRIAGE_DATA = {
    imaging: {
      types: {
        steady: ["影像组学（单病种）", "临床预测模型"],
        high: ["影像组学 + 多组学", "深度学习 / 分割模型"],
        fast: ["影像组学", "AI 模型（分类 / 预测）"],
        learn: ["影像组学全流程", "影像 + 临床联合模型"]
      },
      desc: "影像 + 临床资料是影像组学最好的起步数据。",
      case: "2026 · CT 影像组学预测治疗反应（二区在投）"
    },
    chart: {
      types: {
        steady: ["回顾性临床研究", "列线图预测模型"],
        high: ["多中心 / 前瞻性验证", "影像组学联合临床"],
        fast: ["单中心回顾性队列", "倾向性评分匹配"],
        learn: ["回顾性研究全流程", "预测模型从建模到验证"]
      },
      desc: "从日常病历里切题，回顾性研究是最稳的起点。",
      case: "2026 · 单中心回顾性队列：术式疗效比较（三区已接收）"
    },
    public: {
      types: {
        steady: ["临床预测模型", "真实世界研究"],
        high: ["多数据库联合验证", "因果推断 / 目标试验模拟"],
        fast: ["MIMIC 重症预后", "NHANES 横断面"],
        learn: ["公共数据库提取到建模全流程", "预测模型 + 验证"]
      },
      desc: "没有自己的数据也能做：公共数据库 + 成熟方法，适合要求不高的起步。",
      case: "2025 · MIMIC-IV 重症预后研究（IF 3.9）"
    },
    bioinfo: {
      types: {
        steady: ["生信 + 机器学习", "预后模型"],
        high: ["多组学联合", "深度学习 + 病理"],
        fast: ["TCGA / GEO 双队列分析", "单基因生信"],
        learn: ["从数据下载到建模全流程", "生信 + 统计 + 机器学习"]
      },
      desc: "生信数据公开、可复现，适合做模型和机制两条线。",
      case: "2025 · 生信 + 机器学习：肿瘤诊断与分期模型（IF 7.0）"
    },
    gbd: {
      types: {
        steady: ["疾病负担趋势分析", "预测模型（ARIMA / BAPC）"],
        high: ["多疾病 / 多风险因素", "前沿预测方法"],
        fast: ["GBD 单病种趋势", "疾病负担预测"],
        learn: ["GBD 数据提取到可视化全流程", "趋势 + 预测"]
      },
      desc: "GBD 数据公开发表快，适合要求不高、想先出结果的起步。",
      case: "2025 · 疾病负担趋势与预测（IF 5.8）"
    },
    survey: {
      types: {
        steady: ["横断面研究", "影响因素分析"],
        high: ["纵向随访 / 干预研究", "结构方程模型"],
        fast: ["横断面问卷", "信效度与影响因素"],
        learn: ["问卷设计 + 统计 + 写作", "横断面全流程"]
      },
      desc: "问卷 / 量表数据适合横断面与影响因素研究。",
      case: "2026 · 问卷横断面研究（中文核心录用）"
    },
    nursing: {
      types: {
        steady: ["护理个案", "护理干预研究"],
        high: ["护理干预 RCT / 队列", "质性研究"],
        fast: ["护理个案 / 经验总结", "护理管理调查"],
        learn: ["护理研究设计与写作", "个案 / 干预全流程"]
      },
      desc: "护理方向从个案和经验切入最快。",
      case: "2025 · 护理个案（中文期刊）"
    },
    none: {
      types: {
        steady: ["AI 模型 / 机器学习", "公共数据库二次分析"],
        high: ["生信 + AI 模型", "影像组学（公开数据）"],
        fast: ["AI 模型（要求不高）", "公共数据库 + Meta"],
        learn: ["Python 入门 + 建模全流程", "从数据到写作完整走一遍"]
      },
      desc: "没有自己的数据也能起步：公开数据 + AI 模型，要求不高也能做。",
      case: "2026 · 病理图像分类与预后预测（四区在投）"
    }
  };

  var TRIAGE_GOAL = {
    steady: "求稳：优先现成数据 + 成熟方法，周期可控，能毕业 / 晋升就行。",
    high: "冲二区：在基础方向上叠一个增量——影像组学、多组学、深度学习。",
    fast: "时间紧：优先 Meta / AI 模型 / 公共数据库 / 影像组学，快的话 1 个月出稿。",
    learn: "想学方法：选能完整走一遍的流程，从数据到写作每一步自己上手。"
  };

  /* 分诊结果 → 案例库方向筛选 */
  var TRIAGE_CASE_DIR = {
    imaging: "dir-imaging",
    chart: "dir-clinical",
    public: "dir-clinical",
    bioinfo: "dir-bioinfo",
    gbd: "dir-clinical",
    survey: "dir-clinical",
    nursing: "dir-clinical",
    none: "dir-ml"
  };

  var TRIAGE_DIR_LABEL = {
    "dir-imaging": "影像组学",
    "dir-bioinfo": "生信",
    "dir-ml": "机器学习",
    "dir-meta": "Meta",
    "dir-clinical": "临床研究",
    "dir-review": "综述",
    "dir-thesis": "研究生论文"
  };

  var activeData = "imaging";
  var activeGoal = "steady";

  function renderTriage() {
    var box = document.getElementById("triageResult");
    if (!box) return;
    var d = TRIAGE_DATA[activeData];
    var g = TRIAGE_GOAL[activeGoal];
    if (!d || !g) return;
    var chips = (d.types[activeGoal] || []).map(function (t) {
      return "<span>" + t + "</span>";
    }).join("");

    var dataBtn = document.querySelector('[data-triage-data="' + activeData + '"]');
    var goalBtn = document.querySelector('[data-triage-goal="' + activeGoal + '"]');
    var dataTitle = dataBtn ? dataBtn.querySelector("strong").textContent : "";
    var goalTitle = goalBtn ? goalBtn.querySelector("strong").textContent : "";
    var dir = TRIAGE_CASE_DIR[activeData] || "all";
    var dirLabel = TRIAGE_DIR_LABEL[dir] || "相关";

    box.innerHTML =
      '<div class="report">' +
        '<div class="report-top">' +
          '<div class="report-inputs">' +
            '<div class="report-input"><span>你的基础</span><strong>' + dataTitle + '</strong></div>' +
            '<div class="report-input"><span>你的目标</span><strong>' + goalTitle + '</strong></div>' +
          '</div>' +
          '<div class="report-arrow" aria-hidden="true">→</div>' +
          '<div class="report-output">' +
            '<span class="report-label">建议的文章类型</span>' +
            '<div class="type-chips">' + chips + '</div>' +
          '</div>' +
        '</div>' +
        '<p class="triage-desc">' + d.desc + '</p>' +
        '<p class="triage-note">' + g + '</p>' +
        '<p class="triage-case">参考案例：' + d.case + '</p>' +
        '<p class="triage-link"><a href="#/cases" data-case-filter="' + dir + '">看「' + dirLabel + '」方向的案例 ›</a></p>' +
      '</div>';

    document.querySelectorAll("[data-triage-data]").forEach(function (btn) {
      var on = btn.getAttribute("data-triage-data") === activeData;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    document.querySelectorAll("[data-triage-goal]").forEach(function (btn) {
      var on = btn.getAttribute("data-triage-goal") === activeGoal;
      btn.classList.toggle("active", on);
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* ============================================================
   * 案例库筛选
   * ============================================================ */
  var activeFilter = "all";

  function applyCaseFilter() {
    document.querySelectorAll("#case-library .case-row").forEach(function (card) {
      var cats = (card.getAttribute("data-cats") || "").split(/\s+/);
      card.hidden = activeFilter !== "all" && cats.indexOf(activeFilter) === -1;
    });
    document.querySelectorAll("[data-filter]").forEach(function (btn) {
      var on = btn.getAttribute("data-filter") === activeFilter;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  /* ============================================================
   * 哈希路由
   * ============================================================ */
  function currentRoute() {
    var hash = window.location.hash || "";
    var match = hash.match(/^#\/([a-z]+)/);
    var page = match ? match[1] : "";
    return PAGES.indexOf(page) >= 0 ? page : DEFAULT_PAGE;
  }

  function render() {
    var route = currentRoute();

    PAGES.forEach(function (p) {
      var el = document.getElementById("page-" + p);
      if (el) {
        el.classList.toggle("current", p === route);
      }
    });

    document.querySelectorAll(".nav-links a[data-route]").forEach(function (a) {
      if (a.getAttribute("data-route") === route) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });

    window.scrollTo(0, 0);
    closeMenu();
    applyCaseFilter();
  }

  function closeMenu() {
    if (siteNav) siteNav.classList.remove("open");
    if (menuButton) menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }

  /* ============================================================
   * 事件绑定
   * ============================================================ */
  if (menuButton && siteNav) {
    menuButton.addEventListener("click", function () {
      var open = siteNav.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("menu-open", open);
    });
    siteNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
  }

  document.querySelectorAll("[data-triage-data]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeData = btn.getAttribute("data-triage-data");
      renderTriage();
    });
  });

  document.querySelectorAll("[data-triage-goal]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeGoal = btn.getAttribute("data-triage-goal");
      renderTriage();
    });
  });

  document.querySelectorAll("[data-filter]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter");
      applyCaseFilter();
    });
  });

  /* 分诊结果里的「看相关方向案例」链接：设置筛选并跳转 */
  document.addEventListener("click", function (e) {
    var link = e.target.closest("a[data-case-filter]");
    if (!link) return;
    activeFilter = link.getAttribute("data-case-filter");
    if (currentRoute() === "cases") {
      applyCaseFilter();
    }
  });

  /* 手机端默认折叠时间节奏与 FAQ */
  var mqMobile = window.matchMedia("(max-width: 900px)");
  function applyMobileCollapse() {
    var mobile = mqMobile.matches;
    var timeline = document.getElementById("timelineDetails");
    if (timeline) timeline.open = !mobile;
    document.querySelectorAll(".service-detail").forEach(function (d, i) {
      d.open = !mobile && i === 0;
    });
  }
  if (mqMobile.addEventListener) {
    mqMobile.addEventListener("change", applyMobileCollapse);
  } else if (mqMobile.addListener) {
    mqMobile.addListener(applyMobileCollapse);
  }

  /* ============================================================
   * 启动
   * ============================================================ */
  window.addEventListener("hashchange", render);
  render();
  renderTriage();
  applyCaseFilter();
  applyMobileCollapse();
})();
