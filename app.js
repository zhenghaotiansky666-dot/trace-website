/* ==========================================================================
   TRACE 刻迹 — Interactive Controllers
   Zero external dependencies · Instant static load · Config-driven portals
   ========================================================================== */

(function () {
  "use strict";

  const CONFIG = window.TRACE_CONFIG || {
    studioUrl: "",
    giteeUrl: "",
    studioCtaLabel: "进入 3D 算法实验室",
    projectBadge: "BayHack 2026 · 硬件赛道 · 健康医疗主题"
  };

  /* ------------------------------------------------------------------------
     1. Hydrate Config-Driven Labels
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-studio-label]").forEach((el) => {
    if (CONFIG.studioCtaLabel) el.textContent = CONFIG.studioCtaLabel;
  });
  document.querySelectorAll("[data-project-badge]").forEach((el) => {
    if (CONFIG.projectBadge) el.textContent = CONFIG.projectBadge;
  });

  /* ------------------------------------------------------------------------
     2. Sticky Header Scroll & Polarity Shift (Dark Obsidian ↔ Warm Stone)
     ------------------------------------------------------------------------ */
  const header = document.getElementById("siteHeader");
  const lightSections = document.querySelectorAll('[data-nav-theme="light"]');

  function updateHeaderState() {
    const scrollY = window.scrollY;
    header.classList.toggle("is-scrolled", scrollY > 28);

    const headerMid = scrollY + 42;
    let inLight = false;
    lightSections.forEach((sec) => {
      const top = sec.offsetTop;
      const bottom = top + sec.offsetHeight;
      if (headerMid >= top && headerMid < bottom) {
        inLight = true;
      }
    });
    header.classList.toggle("is-light-section", inLight);
  }

  window.addEventListener("scroll", updateHeaderState, { passive: true });
  window.addEventListener("resize", updateHeaderState, { passive: true });
  updateHeaderState();

  /* ------------------------------------------------------------------------
     3. Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  const navToggle = document.getElementById("navToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");

  function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    navToggle.setAttribute("aria-expanded", "false");
  }

  if (navToggle && mobileDrawer) {
    navToggle.addEventListener("click", () => {
      const opening = !mobileDrawer.classList.contains("is-open");
      mobileDrawer.classList.toggle("is-open", opening);
      mobileDrawer.setAttribute("aria-hidden", String(!opening));
      navToggle.setAttribute("aria-expanded", String(opening));
    });

    mobileDrawer.querySelectorAll("[data-drawer-link]").forEach((link) => {
      link.addEventListener("click", closeDrawer);
    });
  }

  /* ------------------------------------------------------------------------
     4. Scroll Reveal Observer (Progressive + Hash-Safe + Never Traps Content)
     ------------------------------------------------------------------------ */
  const revealEls = Array.from(document.querySelectorAll(".reveal"));

  function markVisibleIfNearViewport() {
    const vh = window.innerHeight || 900;
    revealEls.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh + 120 && rect.bottom > -120) {
        el.classList.add("is-visible");
      }
    });
  }

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-reveal-ready");
    markVisibleIfNearViewport();

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.01, rootMargin: "120px 0px 120px 0px" }
    );
    revealEls.forEach((el) => {
      if (!el.classList.contains("is-visible")) {
        revealObserver.observe(el);
      }
    });

    window.addEventListener("hashchange", () => {
      window.setTimeout(markVisibleIfNearViewport, 120);
    });
    window.addEventListener("scroll", markVisibleIfNearViewport, { passive: true });
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  /* ------------------------------------------------------------------------
     5. Dual-Ring Wearing Mode Switcher
     ------------------------------------------------------------------------ */
  const MODES = {
    equipment: {
      img: "./assets/mode-equipment.jpg",
      alt: "TRACE 刻迹 电子核拆卸吸附至铁质器械",
      badge: "单手推拆 · 电子核贴合铁质器械"
    },
    wrist: {
      img: "./assets/mode-wrist.jpg",
      alt: "TRACE 刻迹 单环佩戴于手腕进行拉索训练",
      badge: "单环独立运行 · 腕间无感贴合"
    },
    arm: {
      img: "./assets/mode-arm.jpg",
      alt: "TRACE 刻迹 调长换戴大臂",
      badge: "折面金属滑扣 · 无级调长适配大臂"
    },
    dual: {
      img: "./assets/lifestyle-gym-man.jpg",
      alt: "TRACE 刻迹 双环同构套装协同场景",
      badge: "双环同构套装 · 腕部 + 器械协同（P1）"
    }
  };

  const modeImage = document.getElementById("modeImage");
  const modeBadge = document.getElementById("modeBadge");
  const modeButtons = document.querySelectorAll("[data-mode]");

  modeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.getAttribute("data-mode");
      const data = MODES[key];
      if (!data) return;

      modeButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      modeImage.classList.add("is-switching");
      window.setTimeout(() => {
        modeImage.src = data.img;
        modeImage.alt = data.alt;
        modeBadge.textContent = data.badge;
        modeImage.classList.remove("is-switching");
      }, 150);
    });
  });

  /* ------------------------------------------------------------------------
     6. Algorithm Between-Sets Evaluation Showcase (4 Standard Movements)
        Strictly aligned with TRACE v2.0 scoring.json weights & references
     ------------------------------------------------------------------------ */
  const MOVEMENTS = {
    curl: {
      plane: "矢状面弯举弧线 · dumbbell_curl",
      cycle: "2.60 s",
      eccentric: "1.40 s",
      range: "93%",
      setMeta: "第 3 组 · 8 次",
      score: 91,
      tag: "动作控制稳定",
      weight: "语音自报 · 单侧 12.5 kg",
      coach: "前六次顶点高度与回落节奏都很扎实；最后两次离心略微加快，下一组下放再稳住半拍，轨迹会更干净。",
      metrics: [
        { name: "动作完成度", weight: "35%", value: 94 },
        { name: "轨迹相似度", weight: "20%", value: 91 },
        { name: "稳定平滑度", weight: "15%", value: 90 },
        { name: "节奏与离心", weight: "15%", value: 86 },
        { name: "组内保持度", weight: "15%", value: 92 }
      ],
      svg: {
        ref: "M 54 218 C 122 212, 168 62, 234 58 C 300 54, 344 210, 408 218",
        conc: "M 54 218 C 120 208, 174 68, 236 60",
        ecc: "M 236 60 C 296 54, 348 198, 408 215",
        px: 236,
        py: 60,
        label: "到位触发 · 轻震 1 次"
      }
    },
    press: {
      plane: "垂直推举路径 · overhead_press",
      cycle: "2.85 s",
      eccentric: "1.50 s",
      range: "92%",
      setMeta: "第 2 组 · 10 次",
      score: 88,
      tag: "轨迹微漂移",
      weight: "语音自报 · 单侧 15 kg",
      coach: "推举顶点锁定非常干脆，整体发力节奏稳；后半程第 7–9 次有轻度外飘，下一组向上推时注意收紧核心沿直线推进。",
      metrics: [
        { name: "动作完成度", weight: "35%", value: 92 },
        { name: "轨迹相似度", weight: "20%", value: 82 },
        { name: "稳定平滑度", weight: "15%", value: 88 },
        { name: "节奏与离心", weight: "15%", value: 89 },
        { name: "组内保持度", weight: "15%", value: 86 }
      ],
      svg: {
        ref: "M 70 218 C 140 214, 178 48, 230 48 C 282 48, 320 214, 390 218",
        conc: "M 70 218 C 138 206, 172 62, 224 52",
        ecc: "M 224 52 C 288 46, 336 196, 390 216",
        px: 224,
        py: 52,
        label: "顶点到位 · 轻震 1 次"
      }
    },
    lateral: {
      plane: "冠状面侧举弧线 · lateral_raise",
      cycle: "3.20 s",
      eccentric: "1.60 s",
      range: "94%",
      setMeta: "第 4 组 · 12 次",
      score: 84,
      tag: "末段疲劳 · 轻度晃动",
      weight: "语音自报 · 单侧 7.5 kg",
      coach: "前八次平举高度非常标准，肩部张力保持得很好；第 9 次后幅度出现轻微回落，下一组可放慢举起初段、减少借力惯性。",
      metrics: [
        { name: "动作完成度", weight: "35%", value: 86 },
        { name: "轨迹相似度", weight: "20%", value: 85 },
        { name: "稳定平滑度", weight: "15%", value: 80 },
        { name: "节奏与离心", weight: "15%", value: 87 },
        { name: "组内保持度", weight: "15%", value: 79 }
      ],
      svg: {
        ref: "M 48 214 C 118 208, 166 78, 232 76 C 298 74, 346 208, 412 214",
        conc: "M 48 214 C 116 198, 162 96, 230 88",
        ecc: "M 230 88 C 296 84, 354 198, 412 212",
        px: 230,
        py: 88,
        label: "平举到位 · 轻震 1 次"
      }
    },
    row: {
      plane: "水平回拉轨迹 · seated_cable_row",
      cycle: "2.95 s",
      eccentric: "1.55 s",
      range: "92%",
      setMeta: "第 3 组 · 10 次",
      score: 92,
      tag: "全程流畅稳定",
      weight: "语音自报 · 配重 45 kg",
      coach: "整组回拉幅度饱满、离心放回非常克制，几乎没有多余横向摆动；保持这个节奏即可稳步递增下一周期的负重。",
      metrics: [
        { name: "动作完成度", weight: "35%", value: 93 },
        { name: "轨迹相似度", weight: "20%", value: 94 },
        { name: "稳定平滑度", weight: "15%", value: 93 },
        { name: "节奏与离心", weight: "15%", value: 90 },
        { name: "组内保持度", weight: "15%", value: 91 }
      ],
      svg: {
        ref: "M 52 178 C 124 176, 174 88, 232 88 C 290 88, 340 176, 408 178",
        conc: "M 52 178 C 122 174, 176 86, 233 87",
        ecc: "M 233 87 C 292 88, 342 174, 408 177",
        px: 233,
        py: 87,
        label: "回拉到位 · 轻震 1 次"
      }
    }
  };

  const els = {
    plane: document.getElementById("movePlane"),
    cycle: document.getElementById("moveCycle"),
    eccentric: document.getElementById("moveEccentric"),
    range: document.getElementById("moveRange"),
    setMeta: document.getElementById("moveSetMeta"),
    score: document.getElementById("moveScore"),
    tag: document.getElementById("moveTag"),
    weight: document.getElementById("moveWeight"),
    coach: document.getElementById("moveCoachTip"),
    metricsList: document.getElementById("metricsList"),
    refPath: document.getElementById("svgRefPath"),
    concPath: document.getElementById("svgConcPath"),
    eccPath: document.getElementById("svgEccPath"),
    peakHalo: document.getElementById("svgPeakHalo"),
    peakDot: document.getElementById("svgPeakDot"),
    peakLabel: document.getElementById("svgPeakLabel")
  };

  function renderMovement(key) {
    const m = MOVEMENTS[key];
    if (!m) return;

    els.plane.textContent = m.plane;
    els.cycle.textContent = m.cycle;
    els.eccentric.textContent = m.eccentric;
    els.range.textContent = m.range;
    els.setMeta.textContent = m.setMeta;
    els.score.textContent = String(m.score);
    els.tag.textContent = m.tag;
    els.weight.textContent = m.weight;
    els.coach.textContent = m.coach;

    // Update SVG & re-trigger subtle draw animation
    els.refPath.setAttribute("d", m.svg.ref);
    els.concPath.setAttribute("d", m.svg.conc);
    els.eccPath.setAttribute("d", m.svg.ecc);
    els.peakHalo.setAttribute("cx", String(m.svg.px));
    els.peakHalo.setAttribute("cy", String(m.svg.py));
    els.peakDot.setAttribute("cx", String(m.svg.px));
    els.peakDot.setAttribute("cy", String(m.svg.py));
    els.peakLabel.setAttribute("x", String(m.svg.px + 15));
    els.peakLabel.setAttribute("y", String(m.svg.py - 3));
    els.peakLabel.textContent = m.svg.label;

    [els.concPath, els.eccPath].forEach((p) => {
      p.classList.remove("traj-path-animated");
      void p.getBoundingClientRect();
      p.classList.add("traj-path-animated");
    });

    // Update 5 weighted metric bars
    els.metricsList.innerHTML = m.metrics
      .map(
        (item) => `
          <div class="metric-row">
            <span class="metric-name">${item.name} <span class="metric-weight tabular">${item.weight}</span></span>
            <span class="metric-val tabular">${item.value}</span>
            <div class="metric-bar-track">
              <div class="metric-bar-fill" style="width: ${item.value}%;"></div>
            </div>
          </div>
        `
      )
      .join("");
  }

  const moveTabs = document.querySelectorAll("[data-move]");
  moveTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-move");
      moveTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      renderMovement(key);
    });
  });

  renderMovement("curl");

  /* ------------------------------------------------------------------------
     7. CMF Atelier Interactive Explorer (3 Metals × 6 Braided Cords = 18 SKU)
     ------------------------------------------------------------------------ */
  const CMF_METALS = {
    silver: { name: "拉丝钛银", note: "冷调拉丝金属光泽，自带工业冷静气质。" },
    gold: { name: "拉丝香槟金", note: "低饱和暖金拉丝质感，更贴近日常珠宝首饰佩戴。" },
    gunmetal: { name: "拉丝枪灰黑", note: "深邃暗灰金属饰面，低调克制、融于纯黑穿搭。" }
  };

  const CMF_CORDS = {
    charcoal: { name: "石墨炭灰", note: "主推编织绳色，取代沉闷纯黑，与机械表自然融合。" },
    cobalt: { name: "克莱因钴蓝", note: "高辨识度克制蓝调，在深色健身房与户外光线下极具层次。" },
    terracotta: { name: "陶土橘", note: "温暖哑光编织质感，为极简运动衣橱点亮克制焦糖气息。" },
    forest: { name: "森林墨绿", note: "沉稳自然墨绿斜纹编织，兼具复古与户外质感。" },
    burgundy: { name: "勃艮第酒红", note: "低饱和深酒红，在拉丝金属映衬下呈现高级质感。" },
    oat: { name: "燕麦沙米", note: "柔和浅米编织，轻盈清爽，适合全天候浅色穿搭。" }
  };

  function resolveCmfVisual(metal, cord) {
    if (metal === "silver" && cord === "charcoal") {
      return {
        img: "./assets/craft-3view-hero.jpg",
        alt: "拉丝钛银配石墨炭灰官方三视图"
      };
    }
    if (cord === "cobalt") {
      return {
        img: metal === "gold" ? "./assets/cmf-gold.jpg" : "./assets/lifestyle-tennis.jpg",
        alt: "克莱因钴蓝编织佩戴与配色展示"
      };
    }
    if (cord === "terracotta") {
      return {
        img: "./assets/lifestyle-casual.jpg",
        alt: "陶土橘全编织绳日常佩戴展示"
      };
    }
    if (cord === "oat") {
      return {
        img: "./assets/lifestyle-run.jpg",
        alt: "燕麦沙米编织绳户外佩戴展示"
      };
    }
    if (metal === "gold") {
      return {
        img: "./assets/cmf-gold.jpg",
        alt: "拉丝香槟金系列配色展示"
      };
    }
    if (metal === "gunmetal") {
      return {
        img: "./assets/cmf-mix.jpg",
        alt: "拉丝枪灰黑与多色金属编织系列展示"
      };
    }
    return {
      img: "./assets/cmf-silver.jpg",
      alt: "拉丝钛银多色编织系列展示"
    };
  }

  let currentMetal = "silver";
  let currentCord = "charcoal";
  const cmfImage = document.getElementById("cmfImage");
  const cmfTitle = document.getElementById("cmfTitle");
  const cmfNote = document.getElementById("cmfNote");

  function updateCmf() {
    const m = CMF_METALS[currentMetal];
    const c = CMF_CORDS[currentCord];
    const visual = resolveCmfVisual(currentMetal, currentCord);

    cmfTitle.textContent = `${m.name} × ${c.name}`;
    cmfNote.textContent = `${m.note}${c.note}`;

    if (!cmfImage.src.endsWith(visual.img.replace("./", ""))) {
      cmfImage.classList.add("is-switching");
      window.setTimeout(() => {
        cmfImage.src = visual.img;
        cmfImage.alt = visual.alt;
        cmfImage.classList.remove("is-switching");
      }, 150);
    }
  }

  document.querySelectorAll("[data-metal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentMetal = btn.getAttribute("data-metal");
      document.querySelectorAll("[data-metal]").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateCmf();
    });
  });

  document.querySelectorAll("[data-cord]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentCord = btn.getAttribute("data-cord");
      document.querySelectorAll("[data-cord]").forEach((b) => b.classList.toggle("is-active", b === btn));
      updateCmf();
    });
  });

  /* ------------------------------------------------------------------------
     8. External Portals & Graceful Modal (3D Studio / Gitee / Async Agent)
     ------------------------------------------------------------------------ */
  const modalBackdrop = document.getElementById("modalBackdrop");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalActions = document.getElementById("modalActions");
  const modalClose = document.getElementById("modalClose");

  function openModal(title, bodyHtml, actionsHtml) {
    modalTitle.textContent = title;
    modalBody.innerHTML = bodyHtml;
    modalActions.innerHTML = actionsHtml;
    modalBackdrop.classList.add("is-open");
    modalBackdrop.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    modalBackdrop.classList.remove("is-open");
    modalBackdrop.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  modalClose.addEventListener("click", closeModal);
  modalBackdrop.addEventListener("click", (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  function handleOpenStudio() {
    closeDrawer();
    const url = (CONFIG.studioUrl || "").trim();
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    openModal(
      "TRACE 3D 算法实验室入口",
      `
        <p class="modal-text">
          当前入口已预留完成，暂未填入外部 3D Studio 部署地址。只需在网站根目录打开 <strong>config.js</strong>，将队友部署的 3D Studio 链接填入 <code>studioUrl</code>，全站所有算法入口即可一键直达。
        </p>
        <div class="modal-code">window.TRACE_CONFIG = {
  studioUrl: "https://your-3d-studio-url.example.com",
  giteeUrl:  "https://gitee.com/your-team/trace-keji"
};</div>
        <p class="modal-text" style="margin-bottom: 0; color: #8A8F96; font-size: 13px;">
          * 提示：也可先浏览页面「04 · 算法引擎」板块中的四大动作轨迹对照与动作间百分制评价示例。
        </p>
      `,
      `
        <a href="#intelligence" class="btn btn--subtle" id="modalJumpIntel">查看站内算法展示</a>
        <button type="button" class="btn btn--primary" id="modalOkBtn">知道了</button>
      `
    );

    const ok = document.getElementById("modalOkBtn");
    const jump = document.getElementById("modalJumpIntel");
    if (ok) ok.addEventListener("click", closeModal);
    if (jump) jump.addEventListener("click", closeModal);
  }

  function handleOpenGitee() {
    const url = (CONFIG.giteeUrl || "").trim();
    if (url) {
      window.open(url, "_blank", "noopener,noreferrer");
      return;
    }
    openModal(
      "BayHack 2026 · Gitee 公开仓库",
      `
        <p class="modal-text">
          请在网站根目录 <strong>config.js</strong> 中填写团队公开仓库地址 <code>giteeUrl</code>，即可免登录直达 TRACE 刻迹代码、硬件结构与路演 Deck 归档页。
        </p>
        <div class="modal-code">giteeUrl: "https://gitee.com/your-team/trace-keji"</div>
      `,
      `<button type="button" class="btn btn--primary" id="modalOkBtn">关闭</button>`
    );
    const ok = document.getElementById("modalOkBtn");
    if (ok) ok.addEventListener("click", closeModal);
  }

  function handleOpenAgentModal() {
    openModal(
      "练后异步 Agent 摘要示例（可选扩展层）",
      `
        <p class="modal-text">
          TRACE 刻迹严守<strong>「练中零实时流式对话」</strong>边界：训练中不把高频传感流推给大模型，仅在组间或整场练后输出结构化 Markdown 摘要或只读 MCP 接口，安全交给用户的个人 AI Agent 做长期训练规划。
        </p>
        <div class="modal-code">## TRACE 刻迹 · 练后结构化摘要
- 动作：哑铃二头弯举 (dumbbell_curl)
- 自报负重：单侧 12.5 kg（用户口述元数据）
- 组次与来源：第 3 组 · 8 次 · data_source: simulated
- 综合参考分：91 / 100
  · 完成度 94 | 轨迹 91 | 平滑 90 | 节奏 86 | 保持 92
- 教练口吻建议：前六次顶点高度与回落节奏都很扎实；
  下一组下放再稳住半拍，离心控制会更干净。</div>
      `,
      `
        <button type="button" class="btn btn--subtle" id="copySummaryBtn">复制 Markdown 示例</button>
        <button type="button" class="btn btn--primary" id="modalOkBtn">关闭</button>
      `
    );

    const ok = document.getElementById("modalOkBtn");
    if (ok) ok.addEventListener("click", closeModal);

    const copyBtn = document.getElementById("copySummaryBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", () => {
        const text = modalBody.querySelector(".modal-code").textContent;
        if (navigator.clipboard) {
          navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = "已复制到剪贴板";
          });
        }
      });
    }
  }

  document.querySelectorAll('[data-action="open-studio"]').forEach((btn) => {
    btn.addEventListener("click", handleOpenStudio);
  });
  document.querySelectorAll('[data-action="open-gitee"]').forEach((btn) => {
    btn.addEventListener("click", handleOpenGitee);
  });
  document.querySelectorAll('[data-action="open-agent-modal"]').forEach((btn) => {
    btn.addEventListener("click", handleOpenAgentModal);
  });
})();
