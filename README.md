# chaibs 的个人学术主页

这份中文单页采用左侧个人资料、右侧学术履历的布局，参考了 [AcadHomepage](https://github.com/RayeRen/acad-homepage.github.io)。GitHub Pages 负责把 Markdown 转换成网页并托管。页面上的署名由你填写，访问网址由你的 GitHub 登录名决定。

## 第一次发布

1. 登录自己的 GitHub 账号，打开[新建仓库](https://github.com/new)。在 **Owner** 选择自己的个人账号。把登录名转成小写，再加上 `.github.io` 作为仓库名。例如，登录名若为 `Lin-Example`，仓库名就是 `lin-example.github.io`。如果账号里已有这个名字的仓库，先查看里面的文件和 Pages 设置。
2. 对于新仓库，选择 **Public**，打开 **Add README**，点击 **Create repository**。GitHub Free 支持用公开仓库托管主页。[GitHub Pages 快速入门](https://docs.github.com/zh/pages/quickstart)
3. 解压交付的源码包。在仓库的 **Code → Add file → Upload files** 页面，把解压后里面的文件和子文件夹一起拖进去，点击 **Commit changes**。回到仓库首页，应当能直接看到 `_config.yml`、`_pages`、`_layouts`、`_data` 和 `assets`。
4. 在 **Settings → Pages → Build and deployment** 下选择 **Deploy from a branch**，分支选刚才提交的默认分支（通常是 `main`），文件夹选 **/(root)**，点击 **Save**。[GitHub 发布源设置](https://docs.github.com/zh/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)
5. 等 **Settings → Pages** 显示 **Visit site** 后，点开并复制网址给别人，例如 `https://lin-example.github.io/`。使用默认网址即可，**Custom domain** 可以留空。第一次发布或后续更新可能需要几分钟。[GitHub 发布说明](https://docs.github.com/zh/pages/getting-started-with-github-pages/creating-a-github-pages-site)

## 修改内容

在 GitHub 仓库的 **Code** 页打开对应文件，点右上角的铅笔。编辑后点 **Commit changes**，提交到发布分支，Pages 会自动生成新版。[GitHub 网页编辑说明](https://docs.github.com/zh/repositories/working-with-files/managing-files/editing-files)

| 想改什么 | 打开哪个文件 | 如何填写 |
| --- | --- | --- |
| 个人简介、教育经历、论文、项目、动态 | `_pages/about.md` | 直接改段落或列表，保留文件顶部的配置和标题下方的栏目锚点。里面有仅编辑时可见的填写示例。 |
| 署名、单位、邮箱及学术链接 | `_config.yml` | 在 `author` 下改相应的值。可选项留空会自动隐藏。 |
| 照片或简历 PDF | `_config.yml` 和对应文件 | 把自己的 `portrait.jpg` 或 `cv.pdf` 上传到仓库第一层，再填入 `avatar` 或 `cv`。 |
| 顶部导航名称和顺序 | `_data/navigation.yml` | 修改 `title` 或调整项目顺序。`url` 的井号后文字对应正文里的栏目锚点。 |

例如，要新增一篇论文，可以把下面两行放到 `_pages/about.md` 的「论文与项目」标题下，替换为自己的信息。

```markdown
### [论文题目](https://doi.org/你的DOI)
作者列表 · 期刊或会议 · 发表年份
```

如果网址暂时显示 404，到 **Actions** 查看 **pages build and deployment** 的状态。首次发布时给它几分钟，同时核对仓库名是否与登录名匹配、发布源是否指向放置 `_config.yml` 的分支和根目录。
