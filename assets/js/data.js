/**
 * Single Source of Truth for Panzhong Lu's Bilingual Homepage (EN / ZH)
 * Edit this file to update both index.html (English) and zh.html (Chinese).
 */

window.SITE_DATA = {
  meta: {
    siteUrl: "https://nlpz.cn",
    authorEn: "Panzhong Lu",
    authorZh: "卢攀忠",
    email: "panzhong171@gmail.com",
    cvUrl: "meta/CV_260523.pdf",
    scholarUrl: "https://scholar.google.com/citations?user=5u4mhmoAAAAJ&hl=en",
    githubUrl: "https://github.com/Blubo127",
    twitterUrl: "https://twitter.com/nlpz_127",
    avatar: "images/profile.jpg",
    favicon: "images/pi.png",
  },

  ui: {
    en: {
      pageTitle: "Panzhong Lu's Homepage",
      pageDesc:
        "Panzhong Lu is a Ph.D. student in the joint program of Zhejiang University and Westlake University, advised by Prof. Yue Zhang. Research interests: Multimodal Learning and LLM-based Agents.",
      brandName: "Panzhong Lu",
      langToggle: "中文",
      langToggleTitle: "切换到中文",
      themeToggleTitle: "Toggle dark / light theme",
      menuLabel: "Navigation",
      copyEmail: "Copy",
      emailCopied: "Email copied",
      bibtexCopied: "BibTeX copied",
      nav: [
        { id: "about", label: "About" },
        { id: "news", label: "News" },
        { id: "publications", label: "Publications" },
        { id: "projects", label: "Projects" },
        { id: "experience", label: "Experience" },
        { id: "patents", label: "Patents" },
        { id: "awards", label: "Awards & Service" },
      ],
      hero: {
        name: "Panzhong Lu",
        altName: "卢攀忠",
        position: "Ph.D. Student (since 2025)",
        affiliationHtml:
          '<a href="https://www.zju.edu.cn/english/" target="_blank" rel="noopener">Zhejiang University</a> &amp; <a href="https://en.westlake.edu.cn/" target="_blank" rel="noopener">Westlake University</a> (Joint Program)',
        advisorHtml:
          'Advisor: Prof. <a href="https://frcchang.github.io/" target="_blank" rel="noopener">Yue Zhang</a> (<a href="https://westlakenlp.com/" target="_blank" rel="noopener">WestlakeNLP</a>)',
        location: "Hangzhou, China",
        cvBtn: "CV",
        scholarBtn: "Google Scholar",
        githubBtn: "GitHub",
        twitterBtn: "Twitter / X",
      },
      sections: {
        about: "Biography",
        news: "News",
        publications: "Publications",
        projects: "Projects",
        experience: "Education & Experience",
        patents: "Patents",
        awards: "Awards",
        service: "Academic Service",
        skills: "Skills",
      },
      about: {
        paragraphs: [
          'I am a second-year Ph.D. student in the joint program between <a href="https://www.zju.edu.cn/english/" target="_blank" rel="noopener">Zhejiang University</a> and <a href="https://en.westlake.edu.cn/" target="_blank" rel="noopener">Westlake University</a> (2025&ndash;), advised by Prof. <a href="https://frcchang.github.io/" target="_blank" rel="noopener">Yue Zhang</a> at <a href="https://westlakenlp.com/" target="_blank" rel="noopener">WestlakeNLP</a>. My research interests focus on <strong>Multimodal Learning</strong> (especially long-context multimodal coreference resolution) and <strong>LLM-based Agents</strong>, with applications in AI for Science and scholarly infrastructure.',
          'Alongside academic research, I enjoy building practical software systems and exploring innovation projects. I have contributed to the backend AI API of <a href="https://airalogy.com/" target="_blank" rel="noopener">Airalogy</a>, co-developed <a href="https://airaxiv.com/" target="_blank" rel="noopener">AiraXiv</a>, and built the full-stack user, payment, and token-billing modules for <a href="https://fastdetect.net/" target="_blank" rel="noopener">FastDetectGPT</a>, while also working on new product ideas such as Voycard and CareerSim.',
        ],
      },
      newsControls: {
        showAll: "Show all",
        showLess: "Show less",
      },
      pubControls: {
        subtitle: "Full list on",
        equalNote: "* Equal contribution",
        filters: [
          { key: "all", label: "All" },
          { key: "conference", label: "Conference" },
          { key: "preprint", label: "Preprints" },
        ],
        scholarLabel: (d) =>
          `Citations: <strong>${d.citations}</strong> · h-index: <strong>${d.h_index}</strong> · i10-index: <strong>${d.i10_index}</strong>` +
          (d.updated && d.updated !== "pending"
            ? ` <span class="muted">(updated ${d.updated})</span>`
            : ""),
        bibtexBtn: "BibTeX",
        copyBibtex: "Copy BibTeX",
      },
      projectControls: {
        filters: [
          { key: "all", label: "All" },
          { key: "platform", label: "Platforms" },
          { key: "venture", label: "Product Explorations" },
          { key: "system", label: "Systems & Robotics" },
        ],
        closeModal: "Close",
      },
      patentStatus: {
        granted: "Granted",
        published: "Published",
      },
      serviceGroups: {
        reviewer: "Reviewer",
        teaching: "Teaching Assistant",
      },
      footer: {
        copyright: (year) => `© ${year} Panzhong Lu.`,
        backToTop: "Back to top",
      },
    },

    zh: {
      pageTitle: "卢攀忠的主页",
      pageDesc:
        "卢攀忠，浙江大学与西湖大学联合培养博士研究生（导师：张岳教授），研究方向为多模态学习与基于大模型的 Agent。",
      brandName: "卢攀忠",
      langToggle: "English",
      langToggleTitle: "Switch to English",
      themeToggleTitle: "切换深色 / 浅色模式",
      menuLabel: "页面导航",
      copyEmail: "复制",
      emailCopied: "邮箱已复制",
      bibtexCopied: "BibTeX 已复制",
      nav: [
        { id: "about", label: "关于" },
        { id: "news", label: "动态" },
        { id: "publications", label: "论文" },
        { id: "projects", label: "项目" },
        { id: "experience", label: "经历" },
        { id: "patents", label: "专利" },
        { id: "awards", label: "荣誉与服务" },
      ],
      hero: {
        name: "卢攀忠",
        altName: "Panzhong Lu",
        position: "博士研究生（2025级）",
        affiliationHtml:
          '<a href="https://www.zju.edu.cn/" target="_blank" rel="noopener">浙江大学</a> &amp; <a href="https://www.westlake.edu.cn/" target="_blank" rel="noopener">西湖大学</a>（联合培养）',
        advisorHtml:
          '导师：<a href="https://frcchang.github.io/" target="_blank" rel="noopener">张岳</a> 教授（<a href="https://westlakenlp.com/" target="_blank" rel="noopener">WestlakeNLP</a>）',
        location: "中国 · 杭州",
        cvBtn: "简历",
        scholarBtn: "Google Scholar",
        githubBtn: "GitHub",
        twitterBtn: "Twitter / X",
      },
      sections: {
        about: "个人简介",
        news: "动态",
        publications: "论文发表",
        projects: "项目经历",
        experience: "教育与科研经历",
        patents: "专利",
        awards: "荣誉奖项",
        service: "学术服务",
        skills: "技术栈",
      },
      about: {
        paragraphs: [
          '我是<a href="https://www.zju.edu.cn/" target="_blank" rel="noopener">浙江大学</a>与<a href="https://www.westlake.edu.cn/" target="_blank" rel="noopener">西湖大学</a>联合培养的 2025 级博士研究生（博二），师从 <a href="https://westlakenlp.com/" target="_blank" rel="noopener">WestlakeNLP</a> 实验室<a href="https://frcchang.github.io/" target="_blank" rel="noopener">张岳</a>教授。我的研究兴趣聚焦于<strong>多模态学习</strong>（特别是长上下文多模态共指消解）与<strong>基于大模型的 Agent</strong>，并关注人工智能在科研自动化与学术基础设施中的应用。',
          '在科研之外，我注重将研究落地为可用系统，并持续参与创新创业实践：参与建设科研自动化平台 <a href="https://airalogy.com/" target="_blank" rel="noopener">Airalogy</a> 的后台 AI API 系统、共同开发开放学术平台 <a href="https://airaxiv.com/" target="_blank" rel="noopener">AiraXiv</a>、独立完成 <a href="https://fastdetect.net/" target="_blank" rel="noopener">FastDetectGPT</a> 的用户、支付与 Token 计费模块，也在推进 Voycard、CareerSim 等新产品尝试。',
        ],
      },
      newsControls: {
        showAll: "展开全部",
        showLess: "收起",
      },
      pubControls: {
        subtitle: "完整列表见",
        equalNote: "* 共同第一作者",
        filters: [
          { key: "all", label: "全部" },
          { key: "conference", label: "会议论文" },
          { key: "preprint", label: "预印本" },
        ],
        scholarLabel: (d) =>
          `总引用：<strong>${d.citations}</strong> · h-index：<strong>${d.h_index}</strong> · i10-index：<strong>${d.i10_index}</strong>` +
          (d.updated && d.updated !== "pending"
            ? ` <span class="muted">（更新于 ${d.updated}）</span>`
            : ""),
        bibtexBtn: "BibTeX",
        copyBibtex: "复制 BibTeX",
      },
      projectControls: {
        filters: [
          { key: "all", label: "全部" },
          { key: "platform", label: "线上平台" },
          { key: "venture", label: "产品探索" },
          { key: "system", label: "系统与具身交互" },
        ],
        closeModal: "关闭",
      },
      patentStatus: {
        granted: "已授权",
        published: "已公开",
      },
      serviceGroups: {
        reviewer: "审稿",
        teaching: "助教",
      },
      footer: {
        copyright: (year) => `© ${year} 卢攀忠 (Panzhong Lu).`,
        backToTop: "返回顶部",
      },
    },
  },

  news: [
    {
      date: "2026.08",
      en: 'One paper (<em>From AI Reviewers to Evidence Assistants</em>) was accepted by <a href="https://2026.emnlp.org/" target="_blank" rel="noopener">EMNLP 2026</a> (Main Track).',
      zh: '一篇论文（<em>From AI Reviewers to Evidence Assistants</em>）被 <a href="https://2026.emnlp.org/" target="_blank" rel="noopener">EMNLP 2026</a> 主会接受。',
    },
    {
      date: "2026.04",
      en: 'Two papers (<em>AiraXiv</em> and <em>AutoFigure-Edit</em>) were accepted by <a href="https://2026.aclweb.org/" target="_blank" rel="noopener">ACL 2026</a> (Demo Track).',
      zh: '两篇论文（<em>AiraXiv</em> 与 <em>AutoFigure-Edit</em>）被 <a href="https://2026.aclweb.org/" target="_blank" rel="noopener">ACL 2026</a> Demo Track 接受。',
    },
    {
      date: "2026.04",
      en: 'One paper (<em>AutoFigure</em>) was accepted by <a href="https://iclr.cc/Conferences/2026" target="_blank" rel="noopener">ICLR 2026</a> (Main Track).',
      zh: '一篇论文（<em>AutoFigure</em>）被 <a href="https://iclr.cc/Conferences/2026" target="_blank" rel="noopener">ICLR 2026</a> 主会接受。',
    },
    {
      date: "2025.09",
      en: 'Started my Ph.D. in the joint program of <a href="https://www.zju.edu.cn/english/" target="_blank" rel="noopener">Zhejiang University</a> &amp; <a href="https://en.westlake.edu.cn/" target="_blank" rel="noopener">Westlake University</a>, advised by Prof. <a href="https://frcchang.github.io/" target="_blank" rel="noopener">Yue Zhang</a>.',
      zh: '进入<a href="https://www.zju.edu.cn/" target="_blank" rel="noopener">浙江大学</a>与<a href="https://www.westlake.edu.cn/" target="_blank" rel="noopener">西湖大学</a>联合培养项目攻读博士学位，导师为<a href="https://frcchang.github.io/" target="_blank" rel="noopener">张岳</a>教授。',
    },
    {
      date: "2024.07",
      en: 'One paper was accepted by <a href="https://eccv.ecva.net/" target="_blank" rel="noopener">ECCV 2024</a>.',
      zh: '一篇论文被 <a href="https://eccv.ecva.net/" target="_blank" rel="noopener">ECCV 2024</a> 接受。',
    },
    {
      date: "2023.04",
      en: 'Joined <a href="https://westlakenlp.com/" target="_blank" rel="noopener">WestlakeNLP</a> as a Research Assistant at <a href="https://en.westlake.edu.cn/" target="_blank" rel="noopener">Westlake University</a>.',
      zh: '加入<a href="https://www.westlake.edu.cn/" target="_blank" rel="noopener">西湖大学</a> <a href="https://westlakenlp.com/" target="_blank" rel="noopener">WestlakeNLP</a> 实验室担任科研助理。',
    },
    {
      date: "2023.01",
      en: 'Graduated from <a href="http://www.tju.edu.cn/english/index.htm" target="_blank" rel="noopener">Tianjin University</a> with an M.Eng. degree.',
      zh: '毕业于<a href="http://www.tju.edu.cn/" target="_blank" rel="noopener">天津大学</a>，获得工学硕士学位。',
    },
    {
      date: "2022.10",
      en: 'One paper was accepted by <a href="https://2022.emnlp.org/" target="_blank" rel="noopener">EMNLP 2022</a> (Main Track).',
      zh: '一篇论文被 <a href="https://2022.emnlp.org/" target="_blank" rel="noopener">EMNLP 2022</a> 主会接受。',
    },
  ],

  education: [
    {
      period: "2025.09 – Present",
      periodZh: "2025.09 – 至今",
      institutionEn: "Zhejiang University & Westlake University (Joint Program)",
      institutionZh: "浙江大学 & 西湖大学（联合培养）",
      roleEn: "Ph.D. Student · WestlakeNLP",
      roleZh: "博士研究生 · WestlakeNLP",
      locationEn: "Hangzhou",
      locationZh: "杭州",
      detailsEn:
        'Advisor: Prof. <a href="https://frcchang.github.io/" target="_blank" rel="noopener">Yue Zhang</a>. Researching Multimodal Learning (long-context multimodal coreference resolution) and LLM-based Agents.',
      detailsZh:
        '导师：<a href="https://frcchang.github.io/" target="_blank" rel="noopener">张岳</a>教授。主要研究多模态学习（长上下文多模态共指消解）与大模型 Agent。',
    },
    {
      period: "2023.04 – 2025.07",
      periodZh: "2023.04 – 2025.07",
      institutionEn: "Westlake University",
      institutionZh: "西湖大学",
      roleEn: "Research Assistant, School of Engineering",
      roleZh: "科研助理 · 工学院",
      locationEn: "Hangzhou",
      locationZh: "杭州",
      detailsEn:
        'Supervisor: Prof. <a href="https://frcchang.github.io/" target="_blank" rel="noopener">Yue Zhang</a>. Worked on Airalogy AI API, FastDetectGPT user/billing stack, Virtual Digital Human, and Online Quiz System.',
      detailsZh:
        '导师：<a href="https://frcchang.github.io/" target="_blank" rel="noopener">张岳</a>教授。参与 Airalogy 后台 AI API、FastDetectGPT 用户与计费系统、虚拟数字人及在线测评系统研发。',
    },
    {
      period: "2020.09 – 2023.01",
      periodZh: "2020.09 – 2023.01",
      institutionEn: "Tianjin University",
      institutionZh: "天津大学",
      roleEn: "M.Eng. in Computer Technology",
      roleZh: "工学硕士 · 计算机技术",
      locationEn: "Tianjin",
      locationZh: "天津",
      detailsEn:
        'Supervisor: Prof. <a href="https://scholar.google.com/citations?user=k-chMpIAAAAJ&hl=en" target="_blank" rel="noopener">Meishan Zhang</a>. Built the VD-Ref pronoun grounding dataset (EMNLP 2022) and UAV visual-language interaction systems.',
      detailsZh:
        '导师：<a href="https://scholar.google.com/citations?user=k-chMpIAAAAJ&hl=en" target="_blank" rel="noopener">张梅山</a>教授。构建视觉对话代词指代数据集 VD-Ref（EMNLP 2022），开展无人机视觉语言交互与导航研究。',
    },
    {
      period: "2016.09 – 2020.06",
      periodZh: "2016.09 – 2020.06",
      institutionEn: "Huazhong Agricultural University",
      institutionZh: "华中农业大学",
      roleEn: "B.Sc. in Information and Computing Sciences",
      roleZh: "理学学士 · 信息与计算科学",
      locationEn: "Wuhan",
      locationZh: "武汉",
      detailsEn:
        "Weighted average: 90.52 (Top 5%, GPA 3.78/4.0). Participated in biomedical NLP corpus construction (IEEE BIBM 2019).",
      detailsZh:
        "加权成绩 90.52（专业前 5%，GPA 3.78/4.0）。本科期间参与生物医学 NLP 语料库构建（IEEE BIBM 2019）。",
    },
  ],

  publications: [
    {
      id: "wang2026reviewers",
      type: "conference",
      year: 2026,
      venue: "EMNLP 2026",
      venueDetail: "Main",
      title:
        "From AI Reviewers to Evidence Assistants: Quantifying the Human-AI Responsibility Boundary in Peer Review",
      url: "https://aclanthology.org/2026.emnlp-main.1296/",
      authors: [
        "Zhouyang Wang",
        "Qiujie Xie",
        "Minjun Zhu",
        "Shichen Li",
        "Shulin Huang",
        "Han Cui",
        "Yiran Ding",
        "Panzhong Lu",
        "Zhenhao Liu",
        "Fuchen Shen",
        "Junshu Pan",
        "Dalv Yin",
        "Ke Sun",
        "Zhiyuan Ning",
        "Yixuan Weng",
        "Peifeng Li",
        "Yue Zhang",
      ],
      tldrEn:
        "Quantifies human-AI responsibility boundaries in academic peer review and introduces a Review Copilot workflow.",
      tldrZh:
        "量化同行评审中的人机责任边界，提出以证据辅助为核心的 Review Copilot 协作流程。",
      links: [
        {
          label: "Paper",
          url: "https://aclanthology.org/2026.emnlp-main.1296/",
        },
      ],
      bibtex: `@inproceedings{wang-etal-2026-ai-reviewers,
  title = {From {AI} Reviewers to Evidence Assistants: Quantifying the Human-{AI} Responsibility Boundary in Peer Review},
  author = {Wang, Zhouyang and Xie, Qiujie and Zhu, Minjun and Li, Shichen and Huang, Shulin and Cui, Han and Ding, Yiran and Lu, Panzhong and Liu, Zhenhao and Shen, Fuchen and Pan, Junshu and Yin, Dalv and Sun, Ke and Ning, Zhiyuan and Weng, Yixuan and Li, Peifeng and Zhang, Yue},
  booktitle = {Proceedings of the 2026 Conference on Empirical Methods in Natural Language Processing (EMNLP)},
  year = {2026},
  url = {https://aclanthology.org/2026.emnlp-main.1296/}
}`,
    },
    {
      id: "pan2026airaxiv",
      type: "conference",
      year: 2026,
      venue: "ACL 2026",
      venueDetail: "Demo",
      title:
        "AiraXiv: An AI-Driven Open-Access Platform for Human and AI Scientists",
      url: "https://aclanthology.org/2026.acl-demo.63/",
      authors: [
        "Junshu Pan*",
        "Panzhong Lu*",
        "Yixuan Weng*",
        "QiYao Sun*",
        "Fang Guo",
        "Zijie Yang",
        "Qiji Zhou",
        "Yue Zhang",
      ],
      tldrEn:
        "Open-access platform for human and AI scientists supporting iterative paper refinement and MCP integration.",
      tldrZh:
        "面向人类学者与 AI 科学家的开放学术平台，支持论文持续迭代与 MCP 协议接入。",
      links: [
        {
          label: "Paper",
          url: "https://aclanthology.org/2026.acl-demo.63/",
        },
        { label: "arXiv", url: "https://arxiv.org/abs/2605.21481" },
        { label: "Platform", url: "https://airaxiv.com/" },
      ],
      bibtex: `@inproceedings{pan-etal-2026-airaxiv,
  title = {{AiraXiv}: An {AI}-Driven Open-Access Platform for Human and {AI} Scientists},
  author = {Pan, Junshu and Lu, Panzhong and Weng, Yixuan and Sun, QiYao and Guo, Fang and Yang, Zijie and Zhou, Qiji and Zhang, Yue},
  booktitle = {Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations)},
  year = {2026},
  url = {https://aclanthology.org/2026.acl-demo.63/}
}`,
    },
    {
      id: "lin2026autofigureedit",
      type: "conference",
      year: 2026,
      venue: "ACL 2026",
      venueDetail: "Demo",
      title:
        "AutoFigure-Edit: Generating Editable Scientific Illustrations via Reference-Guided Styling",
      url: "https://aclanthology.org/2026.acl-demo.6/",
      authors: [
        "Zhen Lin",
        "Qiujie Xie",
        "Minjun Zhu",
        "Shichen Li",
        "QiYao Sun",
        "Enhao Gu",
        "Yiran Ding",
        "Ke Sun",
        "Fang Guo",
        "Panzhong Lu",
        "Zhiyuan Ning",
        "Yixuan Weng",
        "Yue Zhang",
      ],
      tldrEn:
        "Generates natively editable vector (SVG) scientific illustrations from technical text with reference-guided styling.",
      tldrZh:
        "基于参考风格引导，从学术文本端到端生成可编辑的原生 SVG 科学插图。",
      links: [
        {
          label: "Paper",
          url: "https://aclanthology.org/2026.acl-demo.6/",
        },
        { label: "arXiv", url: "https://arxiv.org/abs/2603.06674" },
        { label: "Code", url: "https://github.com/ResearAI/AutoFigure-Edit" },
      ],
      bibtex: `@inproceedings{lin-etal-2026-autofigure-edit,
  title = {{AutoFigure-Edit}: Generating Editable Scientific Illustrations via Reference-Guided Styling},
  author = {Lin, Zhen and Xie, Qiujie and Zhu, Minjun and Li, Shichen and Sun, QiYao and Gu, Enhao and Ding, Yiran and Sun, Ke and Guo, Fang and Lu, Panzhong and Ning, Zhiyuan and Weng, Yixuan and Zhang, Yue},
  booktitle = {Proceedings of the 64th Annual Meeting of the Association for Computational Linguistics (Volume 3: System Demonstrations)},
  year = {2026},
  url = {https://aclanthology.org/2026.acl-demo.6/}
}`,
    },
    {
      id: "zhu2026autofigure",
      type: "conference",
      year: 2026,
      venue: "ICLR 2026",
      venueDetail: "Main",
      title:
        "AutoFigure: Generating and Refining Publication-Ready Scientific Illustrations",
      url: "https://arxiv.org/abs/2602.03828",
      authors: [
        "Minjun Zhu",
        "Zhen Lin",
        "Yixuan Weng",
        "Panzhong Lu",
        "Qiujie Xie",
        "Yifan Wei",
        "Sifan Liu",
        "Qiyao Sun",
        "Yue Zhang",
      ],
      tldrEn:
        "Introduces FigureBench and a dual-agent review-refine framework for generating scientific figures from long-form text.",
      tldrZh:
        "提出 FigureBench 基准与双智能体生成-评审迭代框架，从长文本自动生成并优化科学插图。",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2602.03828" },
        { label: "Code", url: "https://github.com/ResearAI/AutoFigure" },
      ],
      bibtex: `@inproceedings{zhu2026autofigure,
  title = {{AutoFigure}: Generating and Refining Publication-Ready Scientific Illustrations},
  author = {Zhu, Minjun and Lin, Zhen and Weng, Yixuan and Lu, Panzhong and Xie, Qiujie and Wei, Yifan and Liu, Sifan and Sun, Qiyao and Zhang, Yue},
  booktitle = {International Conference on Learning Representations (ICLR)},
  year = {2026},
  url = {https://arxiv.org/abs/2602.03828}
}`,
    },
    {
      id: "liu2024multit",
      type: "conference",
      year: 2024,
      venue: "ECCV 2024",
      venueDetail: "Main",
      title:
        "Rethinking Unsupervised Outlier Detection via Multiple Thresholding",
      url: "https://arxiv.org/abs/2407.05382",
      authors: [
        "Zhonghang Liu",
        "Panzhong Lu",
        "Guoyang Xie",
        "Zhichao Lu",
        "Wen-Yan Lin",
      ],
      tldrEn:
        "Multi-thresholding module for improving feature representation and anomaly scoring in unsupervised outlier detection.",
      tldrZh:
        "提出多阈值判别方法，提升无监督视觉异常检测的特征表征与离群评分效果。",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2407.05382" },
        { label: "Code", url: "https://github.com/zhliu-uod/Multi-T" },
      ],
      bibtex: `@inproceedings{liu2024rethinking,
  title = {Rethinking Unsupervised Outlier Detection via Multiple Thresholding},
  author = {Liu, Zhonghang and Lu, Panzhong and Xie, Guoyang and Lu, Zhichao and Lin, Wen-Yan},
  booktitle = {European Conference on Computer Vision (ECCV)},
  year = {2024},
  url = {https://arxiv.org/abs/2407.05382}
}`,
    },
    {
      id: "lu2022grounding",
      type: "conference",
      year: 2022,
      venue: "EMNLP 2022",
      venueDetail: "Main",
      title: "Extending Phrase Grounding with Pronouns in Visual Dialogues",
      url: "https://aclanthology.org/2022.emnlp-main.518",
      authors: ["Panzhong Lu", "Xin Zhang", "Meishan Zhang", "Min Zhang"],
      tldrEn:
        "Creates the VD-Ref dataset and incorporates coreference chains into MDETR for pronoun grounding in visual dialogues.",
      tldrZh:
        "构建含代词的视觉对话指代数据集 VD-Ref，并在 MDETR 中引入共指链信息提升短语定位效果。",
      links: [
        {
          label: "Paper",
          url: "https://aclanthology.org/2022.emnlp-main.518",
        },
        {
          label: "Code",
          url: "https://github.com/izhx/Phrase-Grounding-with-Pronoun",
        },
      ],
      bibtex: `@inproceedings{lu-etal-2022-extending,
  title = {Extending Phrase Grounding with Pronouns in Visual Dialogues},
  author = {Lu, Panzhong and Zhang, Xin and Zhang, Meishan and Zhang, Min},
  booktitle = {Proceedings of the 2022 Conference on Empirical Methods in Natural Language Processing (EMNLP)},
  pages = {7648--7659},
  year = {2022},
  url = {https://aclanthology.org/2022.emnlp-main.518}
}`,
    },
    {
      id: "wang2019bibm",
      type: "conference",
      year: 2019,
      venue: "IEEE BIBM 2019",
      venueDetail: "CCF-B",
      title:
        "An Active Gene Annotation Corpus and Its Application on Anti-Epilepsy Drug Discovery",
      url: "https://ieeexplore.ieee.org/abstract/document/8983031",
      authors: [
        "Yuxing Wang",
        "Kaiyin Zhou",
        "Jin-Dong Kim",
        "Kevin B. Cohen",
        "Mina Gachloo",
        "Yuxin Ren",
        "Shanghui Nie",
        "Xuan Qin",
        "Panzhong Lu",
        "Jingbo Xia",
      ],
      tldrEn:
        "Active gene annotation corpus (AGAC) for biomedical relation extraction and anti-epilepsy drug discovery.",
      tldrZh:
        "构建生物医学基因功能变化语料库 AGAC，并应用于抗癫痫药物发现。",
      links: [
        {
          label: "IEEE Xplore",
          url: "https://ieeexplore.ieee.org/abstract/document/8983031",
        },
      ],
      bibtex: `@inproceedings{wang2019active,
  title = {An Active Gene Annotation Corpus and Its Application on Anti-Epilepsy Drug Discovery},
  author = {Wang, Yuxing and Zhou, Kaiyin and Kim, Jin-Dong and Cohen, Kevin Bretonnel and Gachloo, Mina and Ren, Yuxin and Nie, Shanghui and Qin, Xuan and Lu, Panzhong and Xia, Jingbo},
  booktitle = {2019 IEEE International Conference on Bioinformatics and Biomedicine (BIBM)},
  year = {2019},
  doi = {10.1109/BIBM47256.2019.8983031}
}`,
    },
    {
      id: "yang2025airalogy",
      type: "preprint",
      year: 2025,
      venue: "arXiv 2025",
      venueDetail: "Preprint",
      title:
        "Airalogy: AI-Empowered Universal Data Digitization for Research Automation",
      url: "https://arxiv.org/abs/2506.18586",
      authors: [
        "Zijie Yang",
        "Qiji Zhou",
        "Fang Guo",
        "Sijie Zhang",
        "Yexun Xi",
        "Jinglei Nie",
        "Yudian Zhu",
        "Liping Huang",
        "Chou Wu",
        "Yonghe Xia",
        "Xiaoyu Ma",
        "Yingming Pu",
        "Panzhong Lu",
        "Junshu Pan",
        "Mingtao Chen",
        "Tiannan Guo",
        "Yanmei Dou",
        "Hongyu Chen",
        "Anping Zeng",
        "Jiaxing Huang",
        "Tian Xu",
        "Yue Zhang",
      ],
      tldrEn:
        "Universal framework combining standardized protocols and AI copilots for cross-disciplinary lab data digitization.",
      tldrZh:
        "结合标准化协议与 AI 副驾驶的通用科研数据数字化框架，助力跨学科实验自动化。",
      links: [
        { label: "arXiv", url: "https://arxiv.org/abs/2506.18586" },
        { label: "Code", url: "https://github.com/airalogy/airalogy" },
        { label: "Website", url: "https://airalogy.com/" },
      ],
      bibtex: `@article{yang2025airalogy,
  title = {Airalogy: {AI}-empowered universal data digitization for research automation},
  author = {Yang, Zijie and Zhou, Qiji and Guo, Fang and Zhang, Sijie and Xi, Yexun and Nie, Jinglei and Zhu, Yudian and Huang, Liping and Wu, Chou and Xia, Yonghe and Ma, Xiaoyu and Pu, Yingming and Lu, Panzhong and Pan, Junshu and Chen, Mingtao and Guo, Tiannan and Dou, Yanmei and Chen, Hongyu and Zeng, Anping and Huang, Jiaxing and Xu, Tian and Zhang, Yue},
  journal = {arXiv preprint arXiv:2506.18586},
  year = {2025},
  url = {https://arxiv.org/abs/2506.18586}
}`,
    },
    {
      id: "zhou2024iot",
      type: "preprint",
      year: 2024,
      venue: "arXiv 2024",
      venueDetail: "Preprint",
      title:
        "Image-of-Thought Prompting for Visual Reasoning Refinement in Multimodal Large Language Models",
      url: "https://arxiv.org/abs/2405.13872",
      authors: [
        "Qiji Zhou",
        "Ruochen Zhou",
        "Zike Hu",
        "Panzhong Lu",
        "Siyang Gao",
        "Yue Zhang",
      ],
      tldrEn:
        "Decomposes visual reasoning into explicit intermediate visual steps to refine MLLM reasoning.",
      tldrZh:
        "提出 Image-of-Thought 提示方法，通过显式中间视觉步骤增强多模态大模型推理。",
      links: [{ label: "arXiv", url: "https://arxiv.org/abs/2405.13872" }],
      bibtex: `@article{zhou2024image,
  title = {Image-of-Thought Prompting for Visual Reasoning Refinement in Multimodal Large Language Models},
  author = {Zhou, Qiji and Zhou, Ruochen and Hu, Zike and Lu, Panzhong and Gao, Siyang and Zhang, Yue},
  journal = {arXiv preprint arXiv:2405.13872},
  year = {2024},
  url = {https://arxiv.org/abs/2405.13872}
}`,
    },
  ],

  projects: [
    {
      id: "airalogy",
      year: "2025",
      category: "platform",
      image: "images/airalogy.png",
      titleEn: "Airalogy",
      titleZh: "Airalogy",
      roleEn: "Co-lead · Backend AI API",
      roleZh: "后台 AI API 负责人之一",
      descEn:
        "A cross-disciplinary platform for digitizing, automating, and accelerating scientific research, currently in live operation. I co-lead the backend AI API system.",
      descZh:
        "全学科通用的科研电子化、自动化与加速平台，目前已上线运行并开源。参与并共同负责后台 AI API 系统研发。",
      tags: ["FastAPI", "LLM API", "AI4Science"],
      links: [
        { labelEn: "Website", labelZh: "官网", url: "https://airalogy.com/" },
        {
          labelEn: "GitHub",
          labelZh: "代码",
          url: "https://github.com/airalogy/airalogy",
        },
        {
          labelEn: "Paper",
          labelZh: "论文",
          url: "https://arxiv.org/abs/2506.18586",
        },
      ],
    },
    {
      id: "airaxiv",
      year: "2026",
      category: "platform",
      coverType: "airaxiv",
      titleEn: "AiraXiv",
      titleZh: "AiraXiv",
      roleEn: "Co-developer · ACL 2026 Demo",
      roleZh: "核心开发者 · ACL 2026 Demo",
      descEn:
        "An AI-driven open-access publishing platform for human and AI scientists, supporting continuous feedback-driven iteration and programmatic MCP access.",
      descZh:
        "面向人类学者与 AI 科学家的开放获取学术平台，支持反馈驱动的论文迭代与 MCP 协议接入。",
      tags: ["MCP", "Open Access", "ACL 2026"],
      links: [
        { labelEn: "Website", labelZh: "官网", url: "https://airaxiv.com/" },
        {
          labelEn: "Paper",
          labelZh: "论文",
          url: "https://aclanthology.org/2026.acl-demo.63/",
        },
      ],
    },
    {
      id: "fastdetectgpt",
      year: "2025",
      category: "platform",
      image: "images/fastdetectgpt.png",
      titleEn: "FastDetectGPT",
      titleZh: "FastDetectGPT",
      roleEn: "Full-Stack User, Payment & Billing",
      roleZh: "独立负责用户、支付与计费系统",
      descEn:
        "A live commercialized AI text detection product. Independently built the full-stack user account system, backend payment pipeline, and token-billing & metering system.",
      descZh:
        "团队在运营中的商业化 AI 文本检测产品。独立完成前后端用户系统、后台支付流程以及 Token 计算与计费系统开发。",
      tags: ["Full-Stack", "Payments", "Token Metering"],
      links: [
        { labelEn: "Website", labelZh: "官网", url: "https://fastdetect.net/" },
      ],
    },
    {
      id: "voycard",
      year: "2026",
      category: "venture",
      coverType: "voycard",
      titleEn: "Voycard",
      titleZh: "Voycard",
      roleEn: "Product & AI Development",
      roleZh: "产品与 AI 开发",
      descEn:
        "A travel companion product offering personalized pre-trip itinerary planning, in-trip local anecdotes and fun facts, and post-trip generation of personalized travel maps.",
      descZh:
        "智能旅行伴侣产品：行前个性化行程规划、行中目的地趣闻与故事推送、行后生成专属个性化旅行地图。",
      tags: ["Travel AI", "LLM Agent", "Map Generation"],
      links: [],
    },
    {
      id: "careersim",
      year: "2026",
      category: "venture",
      coverType: "careersim",
      titleEn: "CareerSim",
      titleZh: "CareerSim",
      roleEn: "Product & Interactive AI",
      roleZh: "产品与交互式 AI",
      descEn:
        "A career simulation game that lets users experience the daily challenges of different professions, helping them explore future career options with practical guidance.",
      descZh:
        "职业模拟体验游戏，让用户在互动场景中体验不同职业的日常工作与挑战，辅助职业探索与规划。",
      tags: ["Role-Play Agent", "Simulation", "Career Guidance"],
      links: [],
    },
    {
      id: "quiz",
      year: "2024",
      category: "system",
      image: "images/lesson.png",
      titleEn: "Students Online Quiz System",
      titleZh: "学生在线测评系统",
      roleEn: "Independent Full-Stack (Django)",
      roleZh: "独立设计与开发（Django）",
      descEn:
        "Independently designed and implemented an online quiz system with Django, deployed on a cloud server for teachers to conduct classes and students to take tests.",
      descZh:
        "独立设计并基于 Django 实现的在线测评系统，部署于云服务器，支持教师组织课堂与学生在线完成测试。",
      tags: ["Django", "Python", "MySQL"],
      links: [
        {
          labelEn: "Link",
          labelZh: "链接",
          url: "https://www.westlakenlp.cn",
        },
      ],
    },
    {
      id: "vdm",
      year: "2023",
      category: "system",
      image: "images/VDM-crop-1.png",
      titleEn: "Customized Virtual Digital Human",
      titleZh: "定制化虚拟数字人",
      roleEn: "Multimodal Pipeline",
      roleZh: "多模态交互链路",
      descEn:
        "Combined Large Language Models, Automatic Speech Recognition, Text-to-Speech, and Talking Head Generation to develop interactive, customizable virtual digital personas.",
      descZh:
        "结合大语言模型、语音识别、语音合成与说话人面部生成技术，打造可交互、可定制的虚拟数字人。",
      tags: ["LLM", "ASR / TTS", "Talking Head"],
      links: [
        {
          labelEn: "Demo",
          labelZh: "演示",
          url: "meta/vdm.mp4",
          isVideo: true,
        },
      ],
    },
    {
      id: "drone-sim",
      year: "2022",
      category: "system",
      image: "images/drone.png",
      titleEn: "Human-Computer Interaction in Simulation",
      titleZh: "仿真环境下的人机交互",
      roleEn: "System Developer",
      roleZh: "系统开发",
      descEn:
        "Used UAV camera streams in CARLA / ANAFI Ai simulation with image captioning, object detection, and coreference resolution to direct flight, plus a pixel-tracking distance estimator.",
      descZh:
        "基于 CARLA 与 ANAFI Ai 仿真环境，融合图像描述、目标检测与共指消解实现自然语言指挥无人机，并提出基于像素变化的测距方法。",
      tags: ["CARLA", "Coreference", "UAV HCI"],
      links: [
        {
          labelEn: "Demo",
          labelZh: "演示",
          url: "meta/drone.mp4",
          isVideo: true,
        },
      ],
    },
    {
      id: "vln-real",
      year: "2021",
      category: "system",
      image: "images/VLN-crop-1.png",
      titleEn: "Visual-Language Navigation in Real Environment",
      titleZh: "真实环境下的视觉语言导航",
      roleEn: "System Developer",
      roleZh: "系统开发",
      descEn:
        "Explored real-world UAV visual-language navigation using the VLN-CE model, transmitting natural language instructions and RGB/depth streams to an Amov P450 UAV via ROS.",
      descZh:
        "基于 VLN-CE 模型探索无人机真实环境视觉语言导航，通过 ROS 传输指令与 RGB-D 视觉信息控制 Amov P450 无人机。",
      tags: ["VLN-CE", "ROS", "RGB-D"],
      links: [
        {
          labelEn: "Code",
          labelZh: "代码",
          url: "https://github.com/Blubo127/p450",
        },
      ],
    },
  ],

  patents: [
    {
      status: "published",
      number: "CN120013466A",
      appNumber: "CN202510086469.X",
      dateEn: "Filed Jan 20, 2025 · Published May 16, 2025",
      dateZh: "申请日 2025-01-20 · 公开日 2025-05-16",
      titleEn:
        "A Scientific Research Activity Management and Application Platform Supporting Multi-Disciplinary Sharing",
      titleZh: "一种支持多学科共用的科研活动管理与应用平台",
      inventorsEn: [
        "Yue Zhang",
        "Zijie Yang",
        "Fang Guo",
        "Qiji Zhou",
        "Panzhong Lu",
        "Junshu Pan",
        "Tian Xu",
      ],
      inventorsZh: [
        "张岳",
        "杨子杰",
        "郭放",
        "周启楫",
        "卢攀忠",
        "潘俊树",
        "许田",
      ],
    },
    {
      status: "published",
      number: "CN120011362A",
      appNumber: "CN202510086467.0",
      dateEn: "Filed Jan 20, 2025 · Published May 16, 2025",
      dateZh: "申请日 2025-01-20 · 公开日 2025-05-16",
      titleEn:
        "Multimodal Scientific Research Data Recording Method, System, Terminal, and Storage Medium",
      titleZh: "多模态科研数据记录方法、系统、终端及存储介质",
      inventorsEn: [
        "Yue Zhang",
        "Zijie Yang",
        "Qiji Zhou",
        "Fang Guo",
        "Junshu Pan",
        "Panzhong Lu",
        "Tian Xu",
      ],
      inventorsZh: [
        "张岳",
        "杨子杰",
        "周启楫",
        "郭放",
        "潘俊树",
        "卢攀忠",
        "许田",
      ],
    },
    {
      status: "granted",
      number: "CN202210478381.9",
      appNumber: "CN202210478381.9",
      dateEn: "Filed May 5, 2022 · Granted Sep 13, 2022",
      dateZh: "申请日 2022-05-05 · 授权日 2022-09-13",
      titleEn:
        "A Multi-Modal-Oriented Interactive Data Annotation Method and System",
      titleZh: "一种面向多模态的交互式数据标注方法及系统",
      inventorsEn: ["Meishan Zhang", "Panzhong Lu (1st student)", "Yueheng Sun"],
      inventorsZh: ["张梅山", "卢攀忠（学生一作）", "孙越恒"],
    },
    {
      status: "granted",
      number: "CN202210659318.5",
      appNumber: "CN202210659318.5",
      dateEn: "Filed Jun 13, 2022 · Granted Nov 11, 2022",
      dateZh: "申请日 2022-06-13 · 授权日 2022-11-11",
      titleEn:
        "A Method and Device for Analyzing Human-Computer Interaction Instructions Based on Multi-Modal Semantic Role Recognition",
      titleZh: "基于多模态语义角色识别的人机交互指令解析方法及装置",
      inventorsEn: [
        "Meishan Zhang",
        "Panzhong Lu (1st student)",
        "Zhichao Lin",
        "Yueheng Sun",
      ],
      inventorsZh: ["张梅山", "卢攀忠（学生一作）", "林智超", "孙越恒"],
    },
  ],

  awards: [
    {
      year: "2025–2026",
      en: "Outstanding Graduate Student, Zhejiang University",
      zh: "浙江大学优秀研究生",
    },
    {
      year: "2025–2026",
      en: "Outstanding Student Cadre, Zhejiang University",
      zh: "浙江大学优秀班干部",
    },
    {
      year: "2023",
      en: "2nd Place, Faculty & Staff Men's 200m, Westlake University Games",
      zh: "西湖大学教职工运动会男子 200 米第二名",
    },
    {
      year: "2021",
      en: "Merit Student, Tianjin University",
      zh: "天津大学优秀学生",
    },
    {
      year: "2020",
      en: "Third Prize, Humor Recognition Evaluation Task, CCL 2020",
      zh: "中国中文信息学会（CCL 2020）幽默识别评测任务三等奖",
    },
    {
      year: "2020",
      en: "Outstanding Undergraduate Graduate, Huazhong Agricultural University",
      zh: "华中农业大学优秀本科毕业生",
    },
    {
      year: "2017, 2018",
      en: "National Encouragement Scholarship",
      zh: "国家励志奖学金（两次）",
    },
  ],

  service: {
    reviewer: [
      {
        year: "2026",
        en: "Main Reviewer, NeurIPS 2026",
        zh: "NeurIPS 2026 会议主审稿人",
      },
    ],
    teaching: [
      {
        year: "2023 Fall",
        yearZh: "2023 秋",
        en: "Teaching Assistant, <em>Introduction to Computer Science and Programming</em>, Westlake University",
        zh: "助教，《<em>计算机科学与编程导论</em>》，西湖大学",
      },
    ],
  },

  skills: [
    {
      groupEn: "Programming",
      groupZh: "编程语言",
      items: [
        "Python",
        "C / C++",
        "JavaScript / HTML / CSS",
        "Java",
        "SQL",
        "Shell",
        "MATLAB / R",
        "LaTeX",
      ],
    },
    {
      groupEn: "Frameworks & Tools",
      groupZh: "框架与工具",
      items: ["PyTorch", "TensorFlow", "FastAPI", "Django", "Flask", "ROS", "Git", "MySQL"],
    },
    {
      groupEn: "Languages",
      groupZh: "自然语言",
      itemsEn: ["Chinese (Native)", "English (Fluent · IELTS 6.5)"],
      itemsZh: ["中文（母语）", "英文（流利 · IELTS 6.5）"],
    },
  ],
};
