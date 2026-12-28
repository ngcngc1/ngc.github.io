/* ============================================================================
   content.js —— 网站全部可维护内容都在这个文件里
   ----------------------------------------------------------------------------
   修改网站内容只需要编辑本文件，index.html 一般不用动。详细步骤见 README.md。

   编辑时请注意（最常见的三类出错原因）：
     1. 文字要放在英文双引号 "..." 里；文字内部如需双引号，请改用中文引号“ ”或写成 \"
     2. 每一项 { ... } 之间、每一行 属性: 值 之间都要有英文逗号 ,
     3. 括号要成对： { }  [ ]

   图片统一放在 images/ 文件夹，这里只填文件名（如 "nc2026.jpg"）。
   ============================================================================ */

window.SITE = {

  /* ── 1. 个人信息（首屏）──────────────────────────────────────────────── */
  profile: {
    name: "Guochen Ning",
    nameZh: "宁国琛",
    role: "Assistant Professor & Principal Investigator",
    affiliation: "Tsinghua University",
    // 首屏大标题：headline 为黑色部分，headlineAccent 为紫色部分
    headline: "Autonomous medical robots,",
    headlineAccent: "from perception to action.",
    bio: "My research spans the structural design and autonomous control of medical robots — with a focus on robot learning at the intersection of robotics and AI, toward a future where medical robots can perceive, decide and act autonomously in clinical tasks.",
    motto: "To the pioneers who lead, the companions who walk beside, and the successors yet to stride.",
    email: "ningguochen@tsinghua.edu.cn",
    photo: "photo.jpg",
    // 学术主页链接：可增删
    links: [
      { label: "Google Scholar", url: "https://scholar.google.com.hk/citations?user=vSsdec8AAAAJ&hl=en" },
      { label: "ORCID",          url: "https://orcid.org/0000-0003-0282-7303" },
      { label: "ResearchGate",   url: "https://www.researchgate.net/profile/Guochen-Ning?ev=prf_overview" }
    ]
  },

  /* ── 2. 首屏下方的四个数字 ───────────────────────────────────────────────
     value 中可用自动统计： {publications} 论文总数   {directions} 研究方向数
                            {piProjects} 主持项目数   {yearRange} 论文年份范围     */
  stats: [
    { value: "{publications}", label: "Publications listed, {yearRange}, in Nature Communications, MIA, ICRA, IROS, MICCAI & IEEE journals" },
    { value: "{directions}",   label: "Research directions — robotic ultrasound, robot design, autonomous surgery & learning, image analysis" },
    { value: "{piProjects}",   label: "Research projects led as Principal Investigator" },
    { value: "¥2.0M",          label: "National Key R&D Program of China project as PI, 2026–2027" }
  ],

  /* ── 3. 研究方向 ─────────────────────────────────────────────────────────
     id 用于给论文分类（见下方 publications 里的 themes），请勿随意改动 id；
     short 是论文筛选按钮和标签上显示的简称。                                  */
  research: {
    title: "Four directions, one goal: autonomous medicine",
    lead: "Structure, sensing, learning and control are developed together — so that perception closes the loop into action, in the operating room and at the bedside.",
    directions: [
      {
        id: "us",
        title: "Robotic Ultrasound",
        titleZh: "机器人超声",
        short: "Robotic Ultrasound",
        desc: "Autonomous robotic ultrasound that guides the probe, servos in 3D and screens without a sonographer’s hand on it — from autonomous liver sonography and elastography-driven screening to gaze-driven hands-free scanning.",
        tags: ["Probe guidance", "3D ultrasound servoing", "Autonomous screening"],
        image: "rbme2025.jpg"
      },
      {
        id: "design",
        title: "Medical Robot Structural Design",
        titleZh: "医疗机器人结构设计",
        short: "Robot Design",
        desc: "Lightweight, compact mechanisms built for the clinic — cable-driven portable ultrasound robots, miniature spring-based continuum manipulators and soft-tip hydraulically steerable catheters.",
        tags: ["Cable-driven mechanisms", "Continuum manipulators", "Steerable catheters"],
        image: "tmrb2024.jpg"
      },
      {
        id: "auto",
        title: "Autonomous Surgical Manipulation & Robot Learning",
        titleZh: "自主手术操作与机器人学习",
        short: "Autonomous Surgery & Learning",
        desc: "Learned policies for manipulation in soft, deformable anatomy — reinforcement and imitation learning for autonomous tissue retraction, bronchoscope navigation and compliant contact control.",
        tags: ["Reinforcement learning", "Imitation learning", "Deformable tissue manipulation"],
        image: "tmrb2025.jpg"
      },
      {
        id: "imaging",
        title: "Medical Image Analysis",
        titleZh: "医学影像分析",
        short: "Image Analysis",
        desc: "Diffusion-based cross-modality synthesis, segmentation and registration, depth estimation and 3D surgical scene reconstruction — image understanding that feeds robotic perception and decision-making.",
        tags: ["Diffusion models", "Segmentation & registration", "3D scene reconstruction"],
        image: "miccai2025.jpg"
      }
    ]
  },

  /* ── 4. 代表成果（深紫色视频展示区）──────────────────────────────────────
     video 留空 "" 时显示图片摘要；填入后自动出现播放按钮。支持三种写法：
       · 本地视频：  "videos/nc2026.mp4"      （把 mp4 上传到 videos/ 文件夹，单个文件建议 < 25 MB）
       · B 站链接：  "https://www.bilibili.com/video/BV1xxxxxxxxx"
       · YouTube：   "https://www.youtube.com/watch?v=xxxxxxxxxxx"                 */
  featured: {
    title: "Selected results,",
    titleAccent: "in motion",
    lead: "Representative work across the lab’s research directions.",
    items: [
      {
        tab: "Portable Ultrasound Robot",
        venue: "Nature Communications · 2026",
        title: "A lightweight portable ultrasound robot for autonomous liver sonography",
        authors: "Zihan Li†, Yixiao Xu†, Lei Zhang, Taiyu Han, Xinshan Yang, Yingni Wang, Mingxuan Liu, Shenghai Xin, Linxun Liu, Hongen Liao*, Guochen Ning*",
        desc: "A portable robot that performs autonomous liver ultrasound acquisition end-to-end — bringing robotic sonography out of the lab toward lightweight, deployable clinical scanning.",
        tags: ["Robotic Ultrasound", "Robot Design", "Autonomous Scanning"],
        image: "nc2026.jpg",
        video: "",
        link: "https://www.nature.com/articles/s41467-026-79007-5"
      },
      {
        tab: "High-Frequency 3D Servoing",
        venue: "IEEE ICRA 2026 · Oral",
        title: "Breaking the Latency Barrier: Synergistic Perception and Control for High-Frequency 3D Ultrasound Servoing",
        authors: "Yizhao Qian, Yujie Zhu, Jiayuan Luo, Li Liu, Yixuan Yuan, Hongen Liao, Guochen Ning*",
        desc: "Co-designed perception and control that removes the latency bottleneck in 3D ultrasound servoing, enabling responsive closed-loop probe motion at high frequency.",
        tags: ["Robotic Ultrasound", "3D Servoing", "Perception–Control Co-design"],
        image: "icra2026.jpg",
        video: "",
        link: "https://ieeexplore.ieee.org/abstract/document/11697234"
      },
      {
        tab: "Autonomous Tissue Retraction",
        venue: "IEEE Robotics and Automation Letters · 2025",
        title: "Contact-aware Prediction for Reliable Autonomous Deformable Tissue Retraction in Robotic Surgery",
        authors: "Jiaqi Chen, Yujie Zhu, Guochen Ning*, Hongen Liao",
        desc: "Contact-aware prediction makes autonomous retraction of deformable tissue reliable — anticipating interaction before it happens, rather than reacting after.",
        tags: ["Autonomous Surgery", "Deformable Tissue", "Contact Prediction"],
        image: "ral2025.jpg",
        video: "",
        link: "https://ieeexplore.ieee.org/document/11123832"
      },
      {
        tab: "Cross-Modality Synthesis",
        venue: "Medical Image Analysis · 2026",
        title: "BeyondPixelAlignment: Anatomy- and Text-Guided Diffusion for CT/MRI-to-Ultrasound Synthesis",
        authors: "Yingni Wang†, Lei Zhang†, Chuanhao Zhang, Zhuhao Wang, Haojie Han, Jianwen Luo, Hongen Liao, Ye Li*, Fang Chen*, Guochen Ning*",
        desc: "Anatomy- and text-guided diffusion that synthesizes ultrasound from CT/MRI beyond pixel alignment — generating imaging data that respects anatomy, not just intensity.",
        tags: ["Image Analysis", "Diffusion Models", "Cross-Modality Synthesis"],
        image: "mia2026.jpg",
        video: "",
        link: "https://www.sciencedirect.com/science/article/pii/S1361841526004895?via%3Dihub"
      }
    ]
  },

  /* ── 5. 论文列表 ─────────────────────────────────────────────────────────
     · 新论文请加在最前面（列表按这里的先后顺序显示）
     · authors：通讯作者加 *，共同一作加 †；本人姓名（Guochen Ning / G Ning）会自动加粗
     · note：可选的小标签，如 "Oral"、"Early Accept"，没有就留空 ""
     · link：论文链接，没有就留空 ""
     · image：图片摘要文件名（放在 images/ 文件夹），没有就留空 ""
     · themes：所属研究方向，可多选： "us" 机器人超声   "design" 结构设计
                                      "auto" 自主手术操作与机器人学习   "imaging" 医学影像分析 */
  publications: [
    {
      year: 2026,
      title: "A lightweight portable ultrasound robot for autonomous liver sonography",
      authors: "Zihan Li†, Yixiao Xu†, Lei Zhang, Taiyu Han, Xinshan Yang, Yingni Wang, Mingxuan Liu, Shenghai Xin, Linxun Liu, Hongen Liao*, Guochen Ning*",
      venue: "Nature Communications",
      note: "",
      link: "https://www.nature.com/articles/s41467-026-79007-5",
      image: "nc2026.jpg",
      themes: ["us", "design"]
    },
    {
      year: 2026,
      title: "BeyondPixelAlignment: Anatomy- and Text-Guided Diffusion for CT/MRI-to-Ultrasound Synthesis",
      authors: "Yingni Wang†, Lei Zhang†, Chuanhao Zhang, Zhuhao Wang, Haojie Han, Jianwen Luo, Hongen Liao, Ye Li*, Fang Chen*, Guochen Ning*",
      venue: "Medical Image Analysis",
      note: "",
      link: "https://www.sciencedirect.com/science/article/pii/S1361841526004895?via%3Dihub",
      image: "mia2026.jpg",
      themes: ["imaging"]
    },
    {
      year: 2026,
      title: "Automatic probe guidance for volumetric liver ultrasound acquisition via imitation learning from a virtual expert",
      authors: "Taiyu Han, Hanying Liang, Qi Zeng, Yan Kang, Hongen Liao, Guochen Ning*, Septimiu E. Salcudean*",
      venue: "International Journal of Computer Assisted Radiology and Surgery",
      note: "",
      link: "https://link.springer.com/article/10.1007/s11548-026-03787-w",
      image: "ijcars2026.jpg",
      themes: ["us", "auto"]
    },
    {
      year: 2026,
      title: "From Gaze to Action: A Hands-Free Robotic Ultrasound System via Gaze-Embodied Perception",
      authors: "Taiyu Han, Jiayuan Liu, Hanying Liang, Yan Kang, Hongen Liao, Guochen Ning*",
      venue: "IEEE/RSJ IROS 2026",
      note: "",
      link: "https://ieeexplore.ieee.org/abstract/document/11777452",
      image: "iros2026_2.jpg",
      themes: ["us"]
    },
    {
      year: 2026,
      title: "HSD-MM: Hierarchical Shallow-Deep Multimodal Policy for Autonomous Bronchoscope Navigation and Control",
      authors: "Zhiwei Zhang, Yiguang Yang, Hongen Liao, Guochen Ning*",
      venue: "IEEE/RSJ IROS 2026",
      note: "",
      link: "https://rasevents.org/uploads/documents/pdfviewer/c1/86/232961-3414.pdf",
      image: "iros2026.jpg",
      themes: ["auto"]
    },
    {
      year: 2026,
      title: "GCM-Net: Anatomy-Aware Gaussian-Contrastive Multi-Layer Fusion Network for Abdominal Ultrasound Standard Plane Classification",
      authors: "Anqi Wang, Zihan Li, Lei Zhang, Xinye Zhang, Yingni Wang, Xinshan Yang, Mingxuan Liu, Xiuming Wang, Hongen Liao, Guochen Ning*",
      venue: "MICCAI 2026",
      note: "",
      link: "https://link.springer.com/chapter/10.1007/978-3-032-38236-8_22",
      image: "miccai2026.jpg",
      themes: ["us", "imaging"]
    },
    {
      year: 2026,
      title: "A Progressive Gaussian Splatting Framework for Monocular‑Only High‑Fidelity Surgical Scene Reconstruction",
      authors: "Yuchao Zheng, Jianing Zhang, Yutong Wu, Hongen Liao, Guochen Ning*",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "IEEE EMBC Top 7%",
      link: "https://doi.org/10.1109/TBME.2026.3701768",
      image: "tbme2026.jpg",
      themes: ["imaging"]
    },
    {
      year: 2026,
      title: "Breaking the Latency Barrier: Synergistic Perception and Control for High-Frequency 3D Ultrasound Servoing",
      authors: "Yizhao Qian, Yujie Zhu, Jiayuan Luo, Li Liu, Yixuan Yuan, Hongen Liao, Guochen Ning*",
      venue: "IEEE ICRA 2026",
      note: "Oral",
      link: "https://ieeexplore.ieee.org/abstract/document/11697234",
      image: "icra2026.jpg",
      themes: ["us"]
    },
    {
      year: 2025,
      title: "Quasi-static Elastography-driven Automated Robotic Ultrasound Screening and Localization",
      authors: "Hanying Liang, Shipeng Zhang, Guochen Ning*, Jianwen Luo, Hongen Liao",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "",
      link: "https://ieeexplore.ieee.org/document/11283009",
      image: "tbme2025_liang.jpg",
      themes: ["us"]
    },
    {
      year: 2025,
      title: "Toward Clinical Applications of Intelligent Robotic Ultrasound Systems",
      authors: "Taiyu Han, Guochen Ning*, Hanying Liang, Zihan Li, Zhongliang Jiang, Fang Chen, Yan Kang, Jianwen Luo, Hongen Liao*",
      venue: "IEEE Reviews in Biomedical Engineering",
      note: "",
      link: "https://ieeexplore.ieee.org/document/11190463",
      image: "rbme2025.jpg",
      themes: ["us"]
    },
    {
      year: 2025,
      title: "Contact-aware Prediction for Reliable Autonomous Deformable Tissue Retraction in Robotic Surgery",
      authors: "Jiaqi Chen, Yujie Zhu, Guochen Ning*, Hongen Liao",
      venue: "IEEE Robotics and Automation Letters",
      note: "",
      link: "https://ieeexplore.ieee.org/document/11123832",
      image: "ral2025.jpg",
      themes: ["auto"]
    },
    {
      year: 2025,
      title: "Seeing Beyond the Surface: Retinal Thickness Prediction from Color Fundus Photography for DME Management",
      authors: "Wenquan Cheng, Yihua Sun, Jinyuan Wang, Jia Guo, Zihan Li, Zhuhao Wang, Guochen Ning*, Yingfeng Zheng, Hongen Liao, Tienyin Wong, Sujeon Song*",
      venue: "MICCAI 2025",
      note: "Early Accept",
      link: "https://papers.miccai.org/miccai-2025/paper/1179_paper.pdf",
      image: "miccai2025.jpg",
      themes: ["imaging"]
    },
    {
      year: 2025,
      title: "SurGSplat: Progressive Geometry-Constrained Gaussian Splatting for Surgical Scene Reconstruction",
      authors: "Y Zheng, J Zhang, G Ning*, H Liao",
      venue: "IEEE EMBC 2025",
      note: "",
      link: "https://surgsplat.github.io/",
      image: "embc2025.jpg",
      themes: ["imaging"]
    },
    {
      year: 2025,
      title: "A Soft-Tip Hydraulically Steerable Catheter for Enhanced Flexibility and Safety in Vascular Interventions",
      authors: "J Kang, Y Wang, J Liu, Z Wang, X Yang, J Wang, G Ning*, B Zhang*, H Liao*",
      venue: "Advanced Intelligent Systems",
      note: "",
      link: "https://advanced.onlinelibrary.wiley.com/doi/10.1002/aisy.202500099",
      image: "ais2025.jpg",
      themes: ["design"]
    },
    {
      year: 2025,
      title: "Autonomous Deformable Tissue Retraction System Based on 2D Visual Representation and Asymmetric Reinforcement Learning for Robotic Surgery",
      authors: "J Chen, G Ning*, L Ma, H Liao",
      venue: "IEEE Transactions on Medical Robotics and Bionics",
      note: "",
      link: "https://doi.org/10.1109/TMRB.2025.3560399",
      image: "tmrb2025.jpg",
      themes: ["auto"]
    },
    {
      year: 2025,
      title: "Computational multi-angle optical coherence tomography using implicit neural representation",
      authors: "Y Li, C Zhang, T Huang, Y Fan, G Ning, H Liao*",
      venue: "Optics & Laser Technology",
      note: "",
      link: "https://doi.org/10.1016/j.optlastec.2025.112551",
      image: "olt.jpg",
      themes: ["imaging"]
    },
    {
      year: 2025,
      title: "Amber Light-Assisted CBI Endoscopy for Superior Deep Vascular Visualization and Blood-Containing Tissue Depth Differentiation",
      authors: "S Zhang, T Xie, G Tuya, G Ning, L Ma, Z Zhao, Y Fu, H Liao*",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "",
      link: "https://doi.org/10.1109/TBME.2025.3545853",
      image: "tbme2025_2.jpg",
      themes: ["imaging"]
    },
    {
      year: 2025,
      title: "A compact monocular dual-view 3D endoscope imaging system based on dichroic prism for minimally invasive surgery",
      authors: "X Wei, T Huang, G Ning, J Wang, S Zhang, H Liang, Y Zhai, L Ma, H Liao*",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "",
      link: "https://doi.org/10.1109/TBME.2025.3545764",
      image: "tbme2025_1.jpg",
      themes: ["imaging"]
    },
    {
      year: 2024,
      title: "Adversarial Diffusion Model for Domain-Adaptive Depth Estimation in Bronchoscopic Navigation",
      authors: "Y Yang, G Ning*, C Zhong, H Liao",
      venue: "MICCAI 2024",
      note: "",
      link: "https://doi.org/10.1007/978-3-031-72089-5_5",
      image: "miccai2024_2.jpg",
      themes: ["imaging"]
    },
    {
      year: 2024,
      title: "Airway Segmentation Based on Topological Structure Enhancement Using Multi-task Learning",
      authors: "X Yang, L Chen, Y Zheng, L Ma, F Chen, G Ning, H Liao*",
      venue: "MICCAI 2024",
      note: "",
      link: "https://doi.org/10.1007/978-3-031-72114-4_9",
      image: "miccai2024_1.jpg",
      themes: ["imaging"]
    },
    {
      year: 2024,
      title: "A Fast-scanning Protocol of Optical Coherence Tomography Angiography Based on Structure-Aware Attention",
      authors: "Y Zheng, J Liao, L Ma, G Ning, F Chen, C Li, H Liao",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "",
      link: "https://doi.org/10.1109/TBME.2024.3424285",
      image: "tbme2024_1.jpg",
      themes: ["imaging"]
    },
    {
      year: 2024,
      title: "Cable-Driven Light-Weighting and Portable System for Robotic Medical Ultrasound Imaging",
      authors: "G Ning*, J Wang, H Liao",
      venue: "IEEE Transactions on Medical Robotics and Bionics",
      note: "",
      link: "https://doi.org/10.1109/TMRB.2024.3422608",
      image: "tmrb2024.jpg",
      themes: ["us", "design"]
    },
    {
      year: 2024,
      title: "Inverse-reinforcement-learning-based robotic ultrasound active compliance control in uncertain environments",
      authors: "G Ning, H Liang, X Zhang, H Liao*",
      venue: "IEEE Transactions on Industrial Electronics",
      note: "",
      link: "https://doi.org/10.1109/TIE.2023.3250767",
      image: "tie2024.jpg",
      themes: ["us", "auto"]
    },
    {
      year: 2024,
      title: "One-shot neuroanatomy segmentation through online data augmentation and confidence aware pseudo label",
      authors: "L Zhang, G Ning, H Liang, B Han, H Liao",
      venue: "Medical Image Analysis",
      note: "",
      link: "https://doi.org/10.1016/j.media.2024.103182",
      image: "mia2024.jpg",
      themes: ["imaging"]
    },
    {
      year: 2023,
      title: "Large language models and their impact in ophthalmology",
      authors: "Bjorn Kaijun Betzler, Haichao Chen, Ching-Yu Cheng, Cecilia S Lee, G Ning, Su Jeong Song, Aaron Y Lee, Ryo Kawasaki, Peter van Wijngaarden, Andrzej Grzybowski, Mingguang He, Dawei Li, An Ran Ran, Daniel Shu Wei Ting, Kelvin Teo, Paisan Ruamviboonsuk, Sobha Sivaprasad, Varun Chaudhary, Ramin Tadayoni, Xiaofei Wang, Carol Y Cheung, Yingfeng Zheng, Ya Xing Wang, Yih Chung Tham, Tien Yin Wong",
      venue: "The Lancet Digital Health",
      note: "",
      link: "https://doi.org/10.1016/S2589-7500(23)00201-7",
      image: "ldh2023.jpg",
      themes: []
    },
    {
      year: 2023,
      title: "A segmentation framework with unsupervised learning-based label mapper for the ventricular target of intracranial germ cell tumor",
      authors: "X Wang, S Liu, N Yang, F Chen, L Ma, G Ning, H Zhang, X Qiu, H Liao*",
      venue: "IEEE Journal of Biomedical and Health Informatics",
      note: "",
      link: "https://doi.org/10.1109/JBHI.2023.3310492",
      image: "jbhi2023.jpg",
      themes: ["imaging"]
    },
    {
      year: 2023,
      title: "Anatomically constrained and attention-guided deep feature fusion for joint segmentation and deformable medical image registration",
      authors: "HG Khor, G Ning, Y Sun, X Lu, X Zhang, H Liao*",
      venue: "Medical Image Analysis",
      note: "",
      link: "https://doi.org/10.1016/j.media.2023.102811",
      image: "mia2023.jpg",
      themes: ["imaging"]
    },
    {
      year: 2023,
      title: "The potential of 'Segment Anything' (SAM) for universal intelligent ultrasound image guidance",
      authors: "G Ning*, H Liang, Z Jiang, H Zhang, H Liao",
      venue: "BioScience Trends",
      note: "",
      link: "https://doi.org/10.5582/bst.2023.01119",
      image: "bst2023.jpg",
      themes: ["us", "imaging"]
    },
    {
      year: 2023,
      title: "Autonomous robotic ultrasound vascular imaging system with decoupled control strategy for external-vision-free environments",
      authors: "G Ning, H Liang, X Zhang, H Liao",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "",
      link: "https://doi.org/10.1109/TBME.2023.3279114",
      image: "tbme2023.jpg",
      themes: ["us"]
    },
    {
      year: 2023,
      title: "Doppler image-based weakly-supervised vascular ultrasound segmentation with transformer",
      authors: "G Ning, H Liang, F Chen, X Zhang, H Liao*",
      venue: "ISBI",
      note: "",
      link: "",
      image: "isbi2023.jpg",
      themes: ["us", "imaging"]
    },
    {
      year: 2023,
      title: "A novel miniature spring-based continuum manipulator for minimally invasive surgery: Design and evaluation",
      authors: "J Wang, C Hu, G Ning, L Ma, X Zhang, H Liao*",
      venue: "IEEE/ASME Transactions on Mechatronics",
      note: "",
      link: "https://doi.org/10.1109/TMECH.2023.3252279",
      image: "tmech2023.jpg",
      themes: ["design"]
    },
    {
      year: 2023,
      title: "Symmetric pyramid network for medical image inverse consistent diffeomorphic registration",
      authors: "L Zhang, G Ning, L Zhou, H Liao*",
      venue: "Computerized Medical Imaging and Graphics",
      note: "",
      link: "",
      image: "cmig2022.jpg",
      themes: ["imaging"]
    },
    {
      year: 2023,
      title: "Immunohistochemical index prediction of breast cancer by using hybrid ultrasound data",
      authors: "F Chen, H Han, G Ning, B Wen, H Liao, W Kong, D Zhang",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "",
      link: "",
      image: "tbme2022.jpg",
      themes: ["imaging"]
    },
    {
      year: 2022,
      title: "Spatial position estimation method for 3d ultrasound reconstruction based on hybrid transformers",
      authors: "G Ning, H Liang, L Zhou, X Zhang, H Liao",
      venue: "ISBI",
      note: "",
      link: "",
      image: "isbi2022.jpg",
      themes: ["us", "imaging"]
    },
    {
      year: 2022,
      title: "Ultrasound speckle reduction using wavelet-based generative adversarial network",
      authors: "HG Khor#, G Ning#, X Zhang, H Liao*",
      venue: "IEEE Journal of Biomedical and Health Informatics",
      note: "",
      link: "",
      image: "jbhi2022.jpg",
      themes: ["imaging"]
    },
    {
      year: 2022,
      title: "Force-guided autonomous robotic ultrasound scanning control method for soft uncertain environment",
      authors: "G Ning, J Chen, X Zhang, H Liao*",
      venue: "International Journal of Computer Assisted Radiology and Surgery",
      note: "",
      link: "",
      image: "ijcars2021.jpg",
      themes: ["us", "auto"]
    },
    {
      year: 2021,
      title: "Autonomic robotic ultrasound imaging system based on reinforcement learning",
      authors: "G Ning, X Zhang, H Liao*",
      venue: "IEEE Transactions on Biomedical Engineering",
      note: "",
      link: "",
      image: "tbme2021.jpg",
      themes: ["us", "auto"]
    },
    {
      year: 2020,
      title: "Real-time and multimodality image-guided intelligent HIFU therapy for uterine fibroid",
      authors: "G Ning, X Zhang, Q Zhang, Z Wang, H Liao*",
      venue: "Theranostics",
      note: "",
      link: "",
      image: "thro2020.jpg",
      themes: ["imaging"]
    },
    {
      year: 2019,
      title: "Morphological active contour without edge‐based model for real‐time and non‐rigid uterine fibroid tracking in HIFU treatment",
      authors: "G Ning, X Zhang, H Liao",
      venue: "Healthcare Technology Letters",
      note: "",
      link: "",
      image: "hlt2019.jpg",
      themes: ["imaging"]
    },
    {
      year: 2018,
      title: "Augmented reality surgical navigation with accurate CBCT-patient registration for dental implant placement",
      authors: "L Ma, W Jiang, B Zhang, X Qu, G Ning, X Zhang, H Liao",
      venue: "Medical & Biological Engineering & Computing",
      note: "",
      link: "",
      image: "",
      themes: []
    },
    {
      year: 2018,
      title: "Moving-tolerant augmented reality surgical navigation system using autostereoscopic three-dimensional image overlay",
      authors: "C Ma, G Chen, X Zhang, G Ning, H Liao",
      venue: "IEEE Journal of Biomedical and Health Informatics",
      note: "",
      link: "",
      image: "",
      themes: []
    }
  ],

  /* ── 6. 科研项目 ───────────────────────────────────────────────────────── */
  projects: {
    title: "Research projects led as PI",
    lead: "National and university programs led by the lab, alongside investigator roles in major national efforts on intelligent medical robotics.",
    // 主持项目
    pi: [
      { period: "2026–2027", name: "National Key Research & Development Program of China", detail: "Grant 2025YFC****700 · Principal Investigator", amount: "¥2,000,000" },
      { period: "2025–2029", name: "National Natural Science Foundation of China",          detail: "Grant 824***** · Principal Investigator",       amount: "¥480,000" },
      { period: "2024–2026", name: "Young Talent Promoting Project",                        detail: "青年人才托举 · Principal Investigator",          amount: "¥300,000" },
      { period: "2023–2025", name: "National Natural Science Foundation of China",          detail: "Grant 622***** · Principal Investigator",       amount: "¥300,000" },
      { period: "2021–2023", name: "“Tsinghua Huiyan” Talent Foundation",                   detail: "Tsinghua University · Principal Investigator",  amount: "¥600,000" },
      { period: "2021–2023", name: "China Postdoctoral Science Foundation",                 detail: "Grant 2021M****** · Principal Investigator",    amount: "¥80,000" }
    ],
    // 参与项目（右侧卡片）
    investigatorTitle: "National programs as investigator",
    investigatorLead: "Core contributor to large-scale national projects on medical robotics and intelligent imaging systems.",
    investigator: [
      { name: "National Key R&D Program, 2022–2025", amount: "¥51.2M" },
      { name: "National Key R&D Program, 2023–2026", amount: "¥2.55M" },
      { name: "NSFC, 2020–2024",                     amount: "¥7.31M" },
      { name: "National Key R&D Program, 2015–2019", amount: "¥7.0M" }
    ]
  },

  /* ── 7. 联系方式（页面底部）────────────────────────────────────────────── */
  contact: {
    title: "Get in touch",
    text: "For research exchange and collaboration in medical robotics, robot learning and medical image analysis, please reach out by email.",
    // 联系卡片中的行：有 url 则显示为链接
    rows: [
      { label: "Email",        text: "ningguochen@tsinghua.edu.cn", url: "mailto:ningguochen@tsinghua.edu.cn" },
      { label: "Affiliation",  text: "Assistant Professor, Tsinghua University", url: "" },
      { label: "Scholar",      text: "Google Scholar ↗",       url: "https://scholar.google.com.hk/citations?user=vSsdec8AAAAJ&hl=en" },
      { label: "ORCID",        text: "0000-0003-0282-7303 ↗",  url: "https://orcid.org/0000-0003-0282-7303" },
      { label: "ResearchGate", text: "Profile ↗",              url: "https://www.researchgate.net/profile/Guochen-Ning?ev=prf_overview" }
    ]
  }

};
