const galleryBase = "/projects/project001/images/gallery";

const img = (name) => `${galleryBase}/${name}.webp`;

export const projects = [
  {
    id: "project001",
    title: "中原盛世城璟苑 8-3201",
    titleEn: "Zhongyuan Shengshi Chengjingyuan 8-3201",
    location: "中国",
    year: "2026",
    type: "住宅空间",
    style: "当代静奢",
    area: "待补充",
    sourcePdf: "/projects/project001/source.pdf",
    heroImage: img("zhongyuan-8-3201-05-p03"),
    coverImage: img("zhongyuan-8-3201-08-p04"),
    concept:
      "以深木、浅石、黑色大理石与暖色线性光组织公共空间的秩序，让开放客餐厅在克制的材质关系中形成安静而有尺度的居住场景。",
    materials: ["深色木饰面", "浅色石材", "黑色大理石", "烟熏玻璃", "金属", "皮革", "纱帘"],
    colors: ["#11100E", "#F5F3EE", "#B08A62", "#7E1F25", "#4E5C4A"],
    keywords: ["光与空间", "材质秩序", "温暖极简", "开放客餐厅", "静奢住宅"],
    gallery: [
      img("zhongyuan-8-3201-05-p03"),
      img("zhongyuan-8-3201-06-p03"),
      img("zhongyuan-8-3201-08-p04"),
      img("zhongyuan-8-3201-10-p05"),
      img("zhongyuan-8-3201-11-p06"),
      img("zhongyuan-8-3201-15-p08"),
      img("zhongyuan-8-3201-19-p10"),
      img("zhongyuan-8-3201-24-p12"),
    ],
    spaces: [
      { label: "客厅", image: img("zhongyuan-8-3201-05-p03") },
      { label: "餐厨", image: img("zhongyuan-8-3201-08-p04") },
      { label: "卧室", image: img("zhongyuan-8-3201-11-p06") },
      { label: "书房", image: img("zhongyuan-8-3201-15-p08") },
      { label: "卫浴", image: img("zhongyuan-8-3201-24-p12") },
    ],
  },
];

export const heroThemes = [
  {
    id: "light",
    number: "01",
    title: "光与空间",
    subtitle: "LIGHT AND SPACE",
    image: img("zhongyuan-8-3201-05-p03"),
    statement: "以光，\n组织家的\n秩序。",
    caption: "A home composed with light.",
    body: "我们以空间尺度、材质秩序与自然光线，重塑居住者的日常体验。",
  },
  {
    id: "material",
    number: "02",
    title: "材质故事",
    subtitle: "MATERIAL STORY",
    image: img("zhongyuan-8-3201-19-p10"),
    statement: "让材质，\n成为空间的\n低声叙事。",
    caption: "A quiet dialogue of material and detail.",
    body: "石材、木饰面、金属与玻璃被控制在精准比例中，形成触感与光影之间的平衡。",
  },
  {
    id: "life",
    number: "03",
    title: "生活场景",
    subtitle: "LIFE SCENE",
    image: img("zhongyuan-8-3201-06-p03"),
    statement: "从建筑，\n回到日常\n生活。",
    caption: "A residence shaped for everyday rituals.",
    body: "空间不止完成视觉表达，也承载真实的晚餐、阅读、休息与家庭相处。",
  },
];

export const services = ["高端住宅设计", "别墅空间设计", "改善型公寓改造", "全案设计服务"];

export const process = [
  ["01", "需求研究", "理解居住者的生活秩序、审美偏好与空间矛盾。"],
  ["02", "概念提案", "建立风格方向、空间结构、材质语汇与核心体验。"],
  ["03", "深化设计", "完成平面、立面、节点、灯光、软装与预算协同。"],
  ["04", "施工配合", "跟进现场落地，控制比例、收口、材质与光线效果。"],
  ["05", "完成交付", "以空间摄影与项目归档形成可持续增长的作品库。"],
];
