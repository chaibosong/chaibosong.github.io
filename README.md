# Bosong Chai 的英文学术主页

英文主页采用 Minimal Light，由 Jekyll 生成。首页地址为 `/`。以前保存的 `/en.html` 链接也能打开这个首页。[Minimal Light](https://github.com/yaoyao-liu/minimal-light)

## 在桌面编辑

| 内容 | 文件 |
| --- | --- |
| 英文简介、章节顺序和项目 | `_pages/en.md` |
| 可滚动的 News 动态 | `_data/news.yml` |
| 教育经历、研究助理经历和单位标志 | `_data/education.yml` |
| 署名、单位、照片、邮箱、简历 | `_config.yml` |
| 论文、架构图、PDF 和代码链接 | `_data/publications.yml` |
| 按钮和界面文字 | `_data/ui.yml` |

添加动态时，在 `_data/news.yml` 顶部复制一个条目，填写日期、显示用日期和英文正文。正文支持 Markdown 链接。个人照片直接引用仓库顶层的 `20261120121755_85_441.jpg`，按原图比例完整显示。以后更换照片时，在 `_config.yml` 中修改图片路径和原始宽高。

## 添加一篇论文

打开 `_data/publications.yml`，在现有论文下方另起一个 `- title:` 条目，缩进与现有条目对齐。`title` 填正式发表的题目，`url` 填出版方的论文页面。可选的 `image`、`image_alt` 和 `image_caption` 分别填写配图路径、图片说明和图注。网页上可以点击配图打开原尺寸图片。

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

双击 `_site/index.html` 可以查看已经生成的主页。要在修改源码时同步预览，在装有 Ruby 和 Bundler 的电脑上，从本文件夹运行 `bundle install`，再运行 `bundle exec jekyll serve`，打开终端显示的本地网址。

使用自己的 GitHub 账号新建名为 `登录名.github.io` 的公开仓库，登录名使用小写。把本文件夹里的源码提交到 `main`，在仓库的 **Settings → Pages** 选择 **Deploy from a branch → main → /(root)**。以后将更改推送到这个分支，GitHub Pages 会重建主页。发布完成后，**Visit site** 会给出公开网址。[GitHub Pages 发布说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 主题来源

本项目沿用了 Minimal Light 的双栏布局和论文样式。模板和字体各自的许可随源文件保留在 `assets/licenses/` 与 `assets/fonts/`。[上游版本 3786d5d](https://github.com/yaoyao-liu/minimal-light/tree/3786d5d480d2cfb1e384ae83bf43752998d78f80)

SPT 架构图取自 Wu、Chai 等人在 AAAI 2025 发表的论文第 3 页 Figure 1。网页保留了完整图例，点击图片可查看细节。[AAAI 正式论文，第 3 页](https://ojs.aaai.org/index.php/AAAI/article/download/35459/37614#page=3)

SPM 架构图取自 Wu、Chai 等人在 ICCV 2025 发表的论文第 3 页 Figure 2。[ICCV 正式论文，第 3 页](https://openaccess.thecvf.com/content/ICCV2025/papers/Wu_Efficient_Spiking_Point_Mamba_for_Point_Cloud_Analysis_ICCV_2025_paper.pdf#page=3)

教育经历中的标志保存在 `assets/img/institutions/`。三所学校的校标图来自学术机构标志资料页，A*STAR 图形来自机构官网。[浙江大学校标](https://www.urongda.com/logos/4133010335) · [西北工业大学校标](https://www.urongda.com/logos/4161010699) · [兰州大学校标](https://www.urongda.com/logos/4162010730) · [A*STAR 机构标志](https://www.a-star.edu.sg/about)
