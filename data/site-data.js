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
      link: ""
    },
    {
      id: "chunhui-geo",
      name: "GEO",
      type: "经历回看",
      summary: "那段时间一直在看生成式问答平台里的内容呈现，也试着把资料、写作、审核和监控放进一个比较稳定的日常节奏里。",
      status: "慢慢整理",
      link: ""
    },
    {
      id: "xinghuo",
      name: "教育模型",
      type: "经历回看",
      summary: "在教育场景里接触过数据审核、模型回答评测和错误分类，也顺手整理了一些数据处理流程。很多细节现在看起来，都是理解 AI 应用怎么落地的入口。",
      status: "先放着",
      link: ""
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
      href: ""
    },
    {
      title: "看大模型行业时记下的一些事",
      category: "article",
      project: "行业观察",
      value: "把大模型行业里资本、产品和商业化方向的一些观察先记下来。",
      tags: ["AI 行业", "研究"],
      status: "先放着",
      href: ""
    },
    {
      title: "一次 Dify 流程整理",
      category: "workflow",
      project: "GEO",
      value: "当时为了把内容生产这件事做得更稳，留下的一套处理顺序和检查习惯。",
      tags: ["Dify", "内容生产", "审核"],
      status: "慢慢整理",
      href: ""
    },
    {
      title: "整理数据时用过的一段流程",
      category: "workflow",
      project: "教育模型",
      value: "处理数据时留下的一段流程，后来发现它也能帮我看清一件事从粗到细的过程。",
      tags: ["SFT", "预标注", "质检"],
      status: "慢慢整理",
      href: ""
    },
    {
      title: "RAG 资料怎么整理",
      category: "document",
      project: "AI 客服",
      value: "记录知识条目怎么清洗、拆分、标优先级，以及怎么入库留版本。",
      tags: ["RAG", "知识库", "数据清洗"],
      status: "先放着",
      href: ""
    },
    {
      title: "AI 客服回答怎么检查",
      category: "document",
      project: "AI 客服",
      value: "把准确性、召回相关性、完整性、拒答和安全性这些判断口径写下来。",
      tags: ["评测", "上线准入"],
      status: "先放着",
      href: ""
    },
    {
      title: "遇到坏例子时怎么处理",
      category: "document",
      project: "AI 客服",
      value: "遇到坏例子时，按发现、归因、修复、复测和记录慢慢往回找。",
      tags: ["Bad Case", "归因", "复测"],
      status: "先放着",
      href: ""
    },
    {
      title: "SFT 标注时留的口径",
      category: "document",
      project: "教育模型",
      value: "问题质量、答案质量、审核口径和一票否决项，都先写清楚。",
      tags: ["SFT", "标注规则"],
      status: "慢慢整理",
      href: ""
    },
    {
      title: "看模型回答时用过的口径",
      category: "document",
      project: "教育模型",
      value: "给模型回答留一套评测维度、错误分类和双盲流程，方便回看。",
      tags: ["模型评测", "错误分类"],
      status: "慢慢整理",
      href: ""
    },
    {
      title: "AI 客服那次流程记录",
      category: "document",
      project: "AI 客服",
      value: "项目目标、模块拆解、RAG 管道、评测和维护交接，都在这里留一份。",
      tags: ["项目流程", "交付"],
      status: "先放着",
      href: ""
    }
  ]
};
