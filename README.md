# Bosong Chai 的英文学术主页

英文主页采用 Minimal Light，由 Jekyll 生成。首页地址为 `/`。以前保存的 `/en.html` 链接也能打开这个首页。[Minimal Light](https://github.com/yaoyao-liu/minimal-light)

## 在桌面编辑

| 内容 | 文件 |
| --- | --- |
| 英文简介、Award 获奖记录和章节顺序 | `_pages/en.md` |
| 可滚动的 News 动态 | `_data/news.yml` |
| 教育经历、研究助理经历和单位标志 | `_data/education.yml` |
| 署名、单位、照片、邮箱、简历、Google Scholar 和 ORCID 链接 | `_config.yml` |
| Google Scholar 引用次数、h-index、i10-index 快照 | `_data/research_metrics.yml` |
| Live Flag Counter 访客组件、统计页地址 | `_config.yml` 中的 `visitors` |
| 论文、架构图、PDF 和代码链接 | `_data/publications.yml` |
| 已授权专利、发明人、授权公告号、首次公开日期和授权日期 | `_data/patents.yml` |
| 期刊、会议类型和有出处的分区、等级、影响因子 | `_data/venue_metrics.yml` |
| 顶部导航的名称和顺序、按钮文字 | `_data/ui.yml` |

添加动态时，在 `_data/news.yml` 顶部复制一个条目，填写日期、显示用日期和英文正文。正文支持 Markdown 链接。个人照片直接引用仓库顶层的 `20261120121755_85_441.jpg`，按原图比例完整显示。以后更换照片时，在 `_config.yml` 中修改图片路径和原始宽高。

Biography 中的「20 余篇」论文总量按本人提供的信息表述，不由当前展示的论文条目数推算。期刊审稿经历也融入 Biography，不另设 Service 栏目，不表示编委身份。引用指标来自本人于 2026-11-30 提供的 Google Scholar 截图（354 次引用、h-index 11、i10-index 13），Biography 简写为 300+ citations、h-index 11、i10-index 13，Google Scholar 链接提示说明记录月份；点击可查看最新数据，不自动更新。左侧 ORCID 链接为 `https://orcid.org/my-orcid?orcid=0000-0002-7554-0373`。

News 中的论文作者身份优先写 `Co-first author` 或 `Corresponding author`，不再重复作者位次；其他作者才写具体位次。硕士毕业动态为 June 2023；2023 年兰大黄河论坛动态使用用户指定的[国际在线电脑版专题报道](https://news.cri.cn/n/20231215/d54d2729-ddf8-44e3-88f8-6df3e8a7b789.html)，包含论坛现场照片和参会人员合照。英文名称参照兰州大学资源环境学院[2024 届官方英文公告](https://geoscience.lzu.edu.cn/info/1102/7060.htm)中的 `Lanzhou University Young Scholars "Yellow River Forum"`，参加年份保留 2023；名称来源不作为 2023 年参会证明。

## 添加一篇论文

打开 `_data/publications.yml`，在现有论文下方另起一个 `- title:` 条目，缩进与现有条目对齐。`title` 填正式发表的题目，`url` 填出版方的论文页面。把原文框架图放在 `assets/img/publications/`，分别在 `image`、`image_alt`、`image_caption` 和 `image_source` 填写图片路径、英文说明、原文图号和出处。点击缩略图可以放大。图号和出处保存在页面的图片元数据中。

共同第一作者姓名后加 `<sup>*</sup>`，在该条目填写 `equal_contribution: true`，页面会统一显示 *\* Equal contribution.*。通讯作者用 † 单独标注。

论文的 `conference_short` 对应 `_data/venue_metrics.yml` 里的期刊或会议简称。页面按该条目的 `kind: Conference` 或 `kind: Journal` 自动归入 Conference Papers 或 Journal Articles。点击论文旁的指标标签可以打开对应来源。目前采用 2025 年中科院大类分区、2025 年 JIF 和 JCR 学科分区，以及 2026 年发布的 CCF 第七版目录。按本人要求，中文期刊不标影响因子；没有最新年度 JIF 的期刊不使用历史值补位。

论文在各类别内按 `publication_date` 从新到旧自动排序。优先填正式卷期或论文集日期（带引号的 `YYYY-MM-DD`、`YYYY-MM` 或 `YYYY`）；尚未编入卷期的网络首发论文填网络首发日期，不补造未知月份。ICONIP 2024 的论文集引用年份为 2026，因此按 2026 排序。

Conference Papers 和 Journal Articles 分别使用右侧滚动条，窗口高度按各自前五篇论文的实际高度计算；Patents 完整展开。新增论文后会自动重新计算。

预印本设置 `preprint: true`，并用 `publication_type: Journal` 或 `publication_type: Conference` 决定所在栏目。页面只显示独立的 `Preprint` 标签，不给未正式发表的预印本套用期刊分区或会议等级。2026-12-01 新增 DiffX（期刊栏）与 VaME（会议栏）；已有的 LaME 正式会议条目保持不变。

2026-12-01 新增论文的作者身份已核对：LDNF（RESS）、数据再生与 TTT（Sensors）、先验—后验混合专家寿命预测（Neurocomputing）的首页均明确标注 Qifan Zhou 与 Bosong Chai 贡献相同，因此两人姓名后标 `*` 并显示 `Equal contribution`。ICBSP 冠脉斑块论文由本人确认非共一；CoroJA、DiffX、VaME 原文均未将 Bosong Chai 标为共一。ICBSP 的作者、页码和日期来自 ACM 登记的 Crossref 元数据（DOI `10.1145/3707172.3707185`）；框架图已从本人提供的 `3707172.3707185.pdf` 第 5 页直接提取 Fig. 5，保留原图 1171 × 565 像素，不显示图注，原 PDF 不随网站发布。

新增原图分别使用 LDNF 的 Fig. 1（[UCL 接收稿](https://discovery.ucl.ac.uk/id/eprint/10230040/)，PDF 第 8 页）、Neurocomputing 的 Fig. 10（[香港理工大学机构库](https://ira.lib.polyu.edu.hk/handle/10397/120840)，PDF 第 8 页）、[CoroJA 的 Fig. 7](https://latamt.ieeer9.org/index.php/transactions/article/view/9889)（PDF 第 5 页）、[Sensors 的 Fig. 11](https://www.mdpi.com/1424-8220/25/12/3745)、[DiffX v5 的 Fig. 4](https://arxiv.org/abs/2407.15488) 和 [VaME v2 的 Fig. 2](https://arxiv.org/abs/2609.33402)（后两篇均在 PDF 第 4 页）。论文中原有文字与模块完整保留，页面不显示图注。LDNF 已分配到 RESS 第 277 卷、Part 2（2027 年 1 月），按出版社正式卷期年写为 2027。

2026-12-01 已逐篇查验全部 25 条论文：13 篇展示核实后的 2025 年 JIF；MTAP 的 1 篇论文因没有最新年度 JIF 而不标注；2 篇中文期刊按本人要求不标注影响因子；7 篇正式会议论文和 2 篇预印本不适用期刊 JIF。所有影响因子使用相同的金色标签，位置统一放在分区标签之后。

| 期刊 | 已核实的影响因子 | 数据年份与来源 |
| --- | --- | --- |
| Reliability Engineering & System Safety | JIF 13.7 | 2025 · [Elsevier](https://shop.elsevier.com/journals/reliability-engineering-and-system-safety/0951-8320) |
| Advanced Engineering Informatics | JIF 11.5 | 2025 · [Elsevier](https://shop.elsevier.com/journals/advanced-engineering-informatics/1474-0346) |
| Results in Engineering | JIF 9.4 | 2025 · [香港大学图书馆](https://libguides.lib.hku.hk/c.php?g=766195&p=5502329) |
| Pattern Recognition | JIF 9.1 | 2025 · [Elsevier](https://shop.elsevier.com/journals/pattern-recognition/0031-3203) |
| Neurocomputing | JIF 6.7 | 2025 · [Elsevier](https://shop.elsevier.com/journals/neurocomputing/0925-2312) |
| Alexandria Engineering Journal | JIF 6.4 | 2025 · [香港大学图书馆](https://libguides.lib.hku.hk/c.php?g=766195&p=5502329) |
| Biomedical Signal Processing and Control（两篇） | JIF 5.7 | 2025 · [Elsevier](https://shop.elsevier.com/journals/biomedical-signal-processing-and-control/1746-8094) |
| Complex & Intelligent Systems | JIF 4.5 | 2025 · [Springer Nature](https://link.springer.com/journal/40747) |
| IEEE Sensors Journal | JIF 4.5 | 2025 · [IEEE 2026 年期刊表，第 2 页](https://open.ieee.org/wp-content/uploads/IEEE-Title-List-September-2026-CAPES.pdf#page=2) |
| Sensors | JIF 4.0 | 2025 · [MDPI](https://www.mdpi.com/journal/sensors/imprint) |
| IEEE Latin America Transactions | JIF 1.6 | 2025 · [期刊官网](https://latamt.ieeer9.org/index.php/transactions/about) |
| International Journal of Pattern Recognition and Artificial Intelligence | JIF 0.9 | 2025 · [BioxBio 年度表](https://www.bioxbio.com/journal/INT-J-PATTERN-RECOGN) |
| Multimedia Tools and Applications | 不标注 | 无最新年度 JIF；保留 EI、CCF C |
| 北京航空航天大学学报 | 不标注 | 按本人要求，中文期刊不展示影响因子 |
| 西安邮电大学学报 | 不标注 | 按本人要求，中文期刊不展示影响因子 |

Results in Engineering 的收录类型按 2026 年发布的 JCR 表记为 ESCI。Multimedia Tools and Applications 的 3.0 是 2023 年历史 JIF；[图书馆移除记录](https://lib.hrbmu.edu.cn/__local/0/DB/41/CC17CF2F9C4E600D93B0C0AE4CC_DE8150FC_7A8CD.pdf#page=3)与[历史检索证明](https://lib.nbt.edu.cn/subject/indexed/paper_print.php?sid=7401&son=if&whatdb=scie)可用于查证。按本人要求，主页不显示其历史 JIF 或旧 JCR 分区。

Relation-Fused Attention 一文的出版社正式引用年为 2026，会议名称为 ICONIP 2024，首次上线日期为 2025-07-07；BibTeX 保留三者的区别。框架图使用用户提供 PDF 第 4 页（印刷页 288）Fig. 1，直接以 432 dpi 渲染原始矢量图区域为 2016 × 1140 PNG，保留完整模块与标签；页面不显示图注。

CIS-RAM 的 `CAA B` 对应中国自动化学会推荐国际学术会议 B 类，见 2024 年目录第 13 页。[中国自动化学会推荐学术会议目录](https://www.caa.org.cn/Uploads/image/file/20260129/20260129160146_77907.pdf#page=13)

```yaml
main:
  - title: "Original paper title"
    authors: "作者列表"
    conference: "期刊或会议名称，年份"
    image: "assets/img/paper.jpg"
    pdf: "assets/files/paper.pdf"
    code: "https://github.com/OWNER/REPOSITORY"
```

将示例替换为实际资料。没有配图或链接时可以省略相应字段。

## 本地预览和发布

访客统计使用 **Live Flag Counter**，只接入一个图片计数器。主页直接显示世界地图，有访客的国家使用固定的多色配色，图例列出对应国家，悬停可查看该国访客数量；地图下方显示独立访客数、浏览量和国家数。[实时统计页面](https://liveflagcounter.com/stats/tK2060VI)保留访问时间等详细记录。统计图片以一个不可见的 1 像素元素完成计数，不再展示旗帜列表。

服务端设置为仅统计来源域名 `chaibosong.github.io`，本地预览不增加公开站点的计数。页面只发送一次计数图片请求，不依赖第三方 JavaScript。计数方式为每位访问者只计一次，另行累计浏览量；统计时区为 Asia/Shanghai。新记录从 2026-11-30 切换时开始，旧服务的历史记录没有合并。

地图直接读取实时国家级汇总数据：打开页面后先等待计数图片加载，再请求最新统计；页面处于可见状态时每 30 秒刷新一次，切回页面时也会刷新。API 位于 `https://bosong-visitor-stats.mysticpelican16.chatgpt.site/api/visitors`，只转发公开的国家汇总，使用 `no-store`，不传递访客 IP、Cookie 或登录信息。接口源码保存在 `C:/Users/HP/Desktop/gpt/homepage-visitor-api`，由 Sites 托管；电脑关机不影响。读取汇总不增加浏览量，本地与线上读取同一个接口。

地图下方显示最近成功读取数据的具体时间。接口暂时不可用时保留有效数据并显示 `Last available update`，不会把旧数据标成最新。`assets/visitor-stats.json` 和内嵌地图仅作为备用快照；GitHub Actions 每小时更新该快照。需要更新本地备用快照时运行 `python scripts/update_visitors.py`，再构建主页。新加坡由于在简化地图中没有轮廓，以国家位置圆点表示。国家颜色保存在 `_data/visitor_colors.json`，采用 12 色配色；未访问国家保持浅灰色。

国家由服务商根据访问者的公网 IP 识别；使用代理时显示的是代理出口所在国家，并不代表访客的实际位置。本方案展示国家级统计，不提供精确城市定位。[管理入口](https://liveflagcounter.com/edit/tK2060VI)需要创建时生成的私人编辑密钥；不要将密钥加入源码仓库。

双击 `_site/index.html` 可以查看已经生成的主页。要在修改源码时同步预览，在装有 Ruby 和 Bundler 的电脑上，从本文件夹运行 `bundle install`，再运行 `bundle exec jekyll serve`，打开终端显示的本地网址。

主页已配置到 [https://chaibosong.github.io/](https://chaibosong.github.io/)。源码仓库为 [chaibosong/chaibosong.github.io](https://github.com/chaibosong/chaibosong.github.io)，[Pages 设置](https://github.com/chaibosong/chaibosong.github.io/settings/pages)的发布来源为 **GitHub Actions**，并启用 HTTPS。以后在本文件夹编辑内容，提交并推送到 main，**Deploy homepage** 工作流会自动更新网页。[查看构建状态](https://github.com/chaibosong/chaibosong.github.io/actions/workflows/pages.yml)。

## 访问、暂停与恢复主页

- 日常访问：打开 [https://chaibosong.github.io/](https://chaibosong.github.io/)，关掉电脑也不影响网页访问。
- 暂停公开访问：先打开 [Actions → Deploy homepage](https://github.com/chaibosong/chaibosong.github.io/actions/workflows/pages.yml)，在右上角菜单选择 **Disable workflow**，并取消仍在运行的部署；然后打开 [Settings → Pages](https://github.com/chaibosong/chaibosong.github.io/settings/pages)，选择 **Unpublish site**。这样每小时的地图更新不会自动重新发布网站。
- 恢复访问：在上述工作流页面选择 **Enable workflow**，然后点击 **Run workflow**，分支选 `main`。Settings → Pages 的发布来源保持 **GitHub Actions**。
- 取消发布只关闭网页网址，不隐藏公开仓库中的源码。若也需要隐藏个人资料的源文件，需要同时调整仓库可见性。
- 本地查看不受上线状态影响，仍可双击 `_site/index.html`。

[GitHub 官方取消发布与恢复说明](https://docs.github.com/en/pages/getting-started-with-github-pages/unpublishing-a-github-pages-site)

## 主题来源

本项目沿用了 Minimal Light 的双栏布局和论文样式。模板和字体各自的许可随源文件保留在 `assets/licenses/` 与 `assets/fonts/`。[上游版本 3786d5d](https://github.com/yaoyao-liu/minimal-light/tree/3786d5d480d2cfb1e384ae83bf43752998d78f80)

访客世界地图的国家轮廓来自 [jsvectormap 1.7.0](https://github.com/themustafaomar/jsvectormap) 的 `dist/maps/world.js`，转换为 `_data/world_map.json`，以站内 SVG 渲染，不加载外部地图库脚本。MIT 许可保存在 `assets/licenses/jsvectormap.txt`。

SPT 架构图取自 Wu、Chai 等人在 AAAI 2025 发表的论文第 3 页 Figure 1。网页保留了完整图例，点击图片可查看细节。[AAAI 正式论文，第 3 页](https://ojs.aaai.org/index.php/AAAI/article/download/35459/37614#page=3)

SPM 架构图取自 Wu、Chai 等人在 ICCV 2025 发表的论文第 3 页 Figure 2。[ICCV 正式论文，第 3 页](https://openaccess.thecvf.com/content/ICCV2025/papers/Wu_Efficient_Spiking_Point_Mamba_for_Point_Cloud_Analysis_ICCV_2025_paper.pdf#page=3)

航空发动机论文使用 Elsevier 提供的 Figure 1，SAR 论文使用 IEEE 在该文首页刊出的图形摘要。两张图均保存了出版方的原始 JPEG 文件。[Elsevier Figure 1](https://ars.els-cdn.com/content/image/1-s2.0-S1474034626005471-gr1_lrg.jpg) · [IEEE 图形摘要](https://ieeexplore.ieee.org/ielx7/7361/10558706/10517355/graphical_abstract/jsen-gagraphic-3393750.jpg)

其余框架图的原文链接和图号保存在每篇论文的 `image_source` 与 `image_caption` 中。Zhou、Chai 等人的机械故障诊断论文使用出版社 PDF 内的原始 Figure 12，作者以 CC BY 4.0 授权发表。[Springer 原图](https://link.springer.com/article/10.1007/s40747-025-02061-x/figures/12) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

IJPRAI 遥感实例分割论文使用用户提供 PDF 第 7 页（印刷页 2254020-7）的 Fig. 2「Structure of BFP–BAM」。`assets/img/publications/ijprai-2023-framework.jpeg` 为从 PDF 直接提取的 2835 × 871 原始嵌入图片，完整保留图中模块与文字；页面不显示图注，点击缩略图可查看原图。原 PDF 留在本地，不随网站发布。[论文 DOI](https://doi.org/10.1142/S0218001422540209)

《基于双向特征金字塔的数据融合目标检测网络》使用用户提供的论文 PDF 第 6 页（期刊第 97 页）图 7「整体网络结构及处理示意图」。`assets/img/publications/xupt-framework.jpeg` 是从 PDF 直接提取的 1273 × 661 原始嵌入图片，未重绘；网页不显示图注。[论文 DOI](https://doi.org/10.13682/j.issn.2095-6533.2023.01.011)

新增磨损诊断论文使用原文 Fig. 13，润滑油消耗预测论文使用 Fig. 9，PDDS 使用 Fig. 10 检测网络架构；均保存出版社提供的原始图片。细粒度图像分类论文使用原文 Fig. 1（F-Net 总体框架），从作者机构库 PDF 直接提取，原文以 CC BY 4.0 发表。各图来源、尺寸和图号已记录在 `_data/publications.yml` 中。

教育经历中的标志保存在 `assets/img/institutions/`。三所学校的校标图来自学术机构标志资料页，A*STAR 图形来自机构官网。[浙江大学校标](https://www.urongda.com/logos/4133010335) · [西北工业大学校标](https://www.urongda.com/logos/4161010699) · [兰州大学校标](https://www.urongda.com/logos/4162010730) · [A*STAR 机构标志](https://www.a-star.edu.sg/about)

浙大博士条目中的 `laboratory` 保存博士阶段所属实验室信息，并显示在同一条教育经历内。脑机智能全国重点实验室 logo 使用其[官方微信公众号文章](https://mp.weixin.qq.com/s/-pjCWR3Wt9EQZstEzkSHPw)中的账号头像原图，保存为 `assets/img/institutions/brain-machine-intelligence.jpg`，未裁剪或重绘；原图地址记录在 `logo_source` 字段。
