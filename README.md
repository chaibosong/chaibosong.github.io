# chaibs 的双语个人主页

主页采用 [Minimal Light](https://github.com/yaoyao-liu/minimal-light)，使用 Jekyll 生成。默认首页为简体中文，英文版可通过侧栏的 **English** 打开，也可以直接访问站点的 `/en.html`。两种语言都能独立打开和分享。

## 在桌面编辑

| 内容 | 文件 |
| --- | --- |
| 中文简介、动态和项目 | `_pages/about.md` |
| 对应的英文正文 | `_pages/en.md` |
| 中英文教育经历、研究助理经历、对应标志的路径 | `_data/education.yml` |
| 署名、单位、照片、邮箱、简历 | `_config.yml` |
| 两版共用的论文与链接 | `_data/publications.yml` |
| 论文按钮、无条目提示等界面译文 | `_data/ui.yml` |

个人简介分别写在两份 Markdown 中。更新教育经历时，在 `_data/education.yml` 找到对应单位，一起修改 `zh-CN` 和 `en` 下的文字即可。两种语言共用该条目的标志。署名、照片、邮箱只需填一次。照片使用相对于仓库顶层的路径，例如 `assets/img/portrait.jpg`。

## 添加一篇论文

打开 `_data/publications.yml`，在现有论文下方另起一个 `- title:` 条目，缩进与现有条目对齐。`title` 填正式发表的题目，`url` 填出版方的论文页面。需要翻译时，填写 `title_zh` 或 `title_en`，页面会同时显示译名和原题。期刊和备注也支持 `conference_zh` / `conference_en`、`notes_zh` / `notes_en`。两页使用相同的作者、配图和链接。

```yaml
main:
  - title: "Original paper title"
    title_zh: "论文中文题目"
    authors: "作者列表"
    conference: "期刊或会议名称，年份"
    image: "assets/img/paper.jpg"
    pdf: "assets/files/paper.pdf"
    code: "https://github.com/OWNER/REPOSITORY"
```

将示例替换为实际资料。没有配图或链接时可以省略相应字段。

## 本地预览和发布

双击 `_site/index.html` 或 `_site/en.html` 可以查看已经生成的两版页面。要在修改源码时同步预览，在装有 Ruby 和 Bundler 的电脑上，从本文件夹运行 `bundle install`，再运行 `bundle exec jekyll serve`，打开终端显示的本地网址。

使用自己的 GitHub 账号新建名为 `登录名.github.io` 的公开仓库，登录名使用小写。把本文件夹里的源码提交到 `main`，在仓库的 **Settings → Pages** 选择 **Deploy from a branch → main → /(root)**。以后将更改推送到这个分支，GitHub Pages 会重建中英文页面。发布完成后，**Visit site** 会给出公开网址。[GitHub Pages 发布说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 主题来源

本项目沿用了 Minimal Light 的双栏布局、论文样式和默认头像，并将界面本地化。主题资源来自[上游版本 3786d5d](https://github.com/yaoyao-liu/minimal-light/tree/3786d5d480d2cfb1e384ae83bf43752998d78f80)。模板和字体各自的许可随源文件保留在 `assets/licenses/` 与 `assets/fonts/`。

教育经历中的标志保存在 `assets/img/institutions/`。三所学校的校标图来自学术机构标志资料页，A*STAR 图形来自机构官网。[浙江大学校标](https://www.urongda.com/logos/4133010335) · [西北工业大学校标](https://www.urongda.com/logos/4161010699) · [兰州大学校标](https://www.urongda.com/logos/4162010730) · [A*STAR 机构标志](https://www.a-star.edu.sg/about)
