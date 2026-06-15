window.SITE = {
  person: {
    name: "懿水",
    note: "记录、观察和一点想法",
    email: "yujunyi1018@gmail.com"
  },
  homeNotes: [
    {
      title: "碎片",
      summary: "一句话、一个场景、一个还没展开的问题。",
      href: "collection.html#articles"
    },
    {
      title: "观察",
      summary: "对工具、产品、AI 应用和日常细节的留意。",
      href: "collection.html#articles"
    },
    {
      title: "路上",
      summary: "阶段性的经历、学习和小实验。",
      href: "collection.html#projects"
    }
  ],
  homeStats: [
    { value: "日常", label: "留下一些很小的观察" },
    { value: "想法", label: "把没想完的东西先记住" },
    { value: "工具", label: "记录用过、试过和改过的流程" },
    { value: "实验", label: "放一点轻量的小尝试" }
  ],
  projects: [
    {
      id: "chunhui-rag",
      name: "AI 客服",
      type: "经历回看",
      summary: "围绕官网咨询场景，整理过知识库、测试问题、评测口径和一些后续维护记录。现在回头看，它更像是一段从零把事情理顺的经历。",
      status: "慢慢整理",
      action: "看总览",
      link: "https://gcnvei5du6ce.feishu.cn/wiki/RuEJwQuGpiFSkwkvoOpcnkaKn6b"
    },
    {
      id: "chunhui-geo",
      name: "GEO",
      type: "经历回看",
      summary: "那段时间一直在看生成式问答平台里的内容呈现，也试着把资料、写作、审核和监控放进一个比较稳定的日常节奏里。",
      status: "慢慢整理",
      action: "看总览",
      link: "https://gcnvei5du6ce.feishu.cn/wiki/Yca3w48pwis4xVkxTAicV6IInlo"
    },
    {
      id: "xinghuo",
      name: "教育模型",
      type: "经历回看",
      summary: "在教育场景里做过数据审核、模型回答评测和错误分类，也顺手留下一些流程与回看的口径。",
      status: "先放着",
      action: "看回顾",
      link: "https://gcnvei5du6ce.feishu.cn/wiki/EKCCw8ip8imXT9kBQL8cSEkan8c"
    },
    {
      id: "xinjing-mvp",
      name: "在做的项目 MVP",
      type: "正在做",
      summary: "一个还在搭建和调整的小项目入口，先把能看到的版本放在这里，方便之后继续回看和修改。",
      status: "正在试",
      action: "打开项目",
      link: "https://xinjing-6-14.vercel.app/"
    }
  ],
  outputCategories: [
    { id: "article", label: "写下的字" },
    { id: "workflow", label: "用过的办法" },
    { id: "document", label: "留下的纸页" }
  ],
  outputs: [
    {
      title: "关于 GEO 的一点整理",
      category: "article",
      project: "GEO",
      value: "试着梳理内容怎样在生成式搜索里被看见、被引用、被信任。",
      tags: ["GEO", "内容运营", "AI 搜索"],
      status: "草稿放着",
      action: "看文章",
      href: "https://mp.weixin.qq.com/s/HImpJa5G5fPZf8zhIxptZA"
    },
    {
      title: "一次 Dify 流程整理",
      category: "workflow",
      project: "GEO",
      value: "当时为了把内容生产这件事做得更稳，留下的一套处理顺序和检查习惯。",
      tags: ["Dify", "内容生产", "审核"],
      status: "慢慢整理",
      action: "看流程",
      href: "https://gcnvei5du6ce.feishu.cn/wiki/JTJPwE35Ri3BXmkf2IocVVWpnod"
    },
    {
      title: "看看别人怎么说",
      category: "document",
      project: "GEO",
      value: "从别人的表达里捡起几颗石子，也许哪天，就成了自己路上的一小段。",
      tags: ["竞品分析", "GEO"],
      status: "先放着",
      action: "看规则",
      href: "https://gcnvei5du6ce.feishu.cn/wiki/QDyzwFugeiVIjokKoDtckk9fnBe"
    },
    {
      title: "给资料找个位置",
      category: "document",
      project: "AI 客服",
      value: "把零散的知识条目理一理，清掉杂枝，分好轻重，再慢慢放进库里。",
      tags: ["RAG", "知识库", "数据清洗"],
      status: "先放着",
      action: "看资料",
      href: "https://gcnvei5du6ce.feishu.cn/wiki/SSUdwebf7iP0RPkP9oucEavpnbg"
    },
    {
      title: "听它慢慢说",
      category: "document",
      project: "AI 客服",
      value: "坐一会儿，看看哪里顺，哪里偏，哪里还差一点意思。",
      tags: ["评测", "上线准入"],
      status: "先放着",
      action: "看评测",
      href: "https://gcnvei5du6ce.feishu.cn/wiki/VW0tw3hUiiRmockfGCPc6BAzne2"
    },
    {
      title: "把坏例子先留下",
      category: "document",
      project: "AI 客服",
      value: "出错的地方不急着删，先标出来，顺着痕迹往回找，看看问题从哪里开始。",
      tags: ["Bad Case", "归因", "复测"],
      status: "先放着",
      action: "看流程",
      href: "https://gcnvei5du6ce.feishu.cn/wiki/FvPxwBJqZiVefjkPvuNcHQEwnRg"
    },
    {
      title: "给回答留条小路",
      category: "document",
      project: "教育模型",
      value: "让问题有地方被接住，也让答案有方向往下走。",
      tags: ["SFT", "标注规则"],
      status: "慢慢整理",
      action: "看规则",
      href: "https://gcnvei5du6ce.feishu.cn/wiki/XM8ewkFKiiL5EIkuSu9c1KE7nIr"
    },
    {
      title: "看回答时的小纸条",
      category: "document",
      project: "教育模型",
      value: "哪些说清了，哪些答偏了，哪些还要再看一眼，都先记在这里，方便回头翻。",
      tags: ["模型评测", "错误分类"],
      status: "慢慢整理",
      action: "看评测",
      href: "https://gcnvei5du6ce.feishu.cn/wiki/HXtTwSfswiTfzAk8Qsic8fFRnCc"
    }
  ]
};
