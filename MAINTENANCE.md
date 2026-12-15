# 个人网站维护说明

网站由三部分组成：

| 文件 | 作用 | 需要常改吗 |
| --- | --- | --- |
| `content.js` | 所有文字内容：项目、经历、论文、奖项、学历、技能 | 是，平时只改这个 |
| `img/` | 项目截图 | 加新项目时放图 |
| `index.html` | 页面样式、花园插画、动画 | 一般不用动 |

## 加一个新项目

1. 打开 `content.js`，找到 `window.PROJECTS = [`。
2. 复制任意一个项目，从 `{id:` 到对应的 `},`，粘贴在列表里（放在最前面就会排第一）。
3. 修改各项：
   - `id`：英文短名，不要空格，比如 `"my-new-app"`
   - `dish`：甜点名字，比如 `"Honey lemon cake"`
   - `art`：用哪张甜点插画，可选 `tart` `roll` `mousse` `cheesecake` `puff` `parfait` `muffin`
   - `ing`：两到三种食材：`psych` 心理学、`stats` 统计学、`econ` 经济学、`ls` 学习科学、`cs` 计算机
   - `t` 项目名，`tag` 一行小标签，`p` 简介，`s` 技术栈
   - `img`：可选，截图放进 `img/` 文件夹后写 `"img/文件名.jpg"`
   - `links`：链接列表，比如 `[["Code", "https://github.com/..."], ["Demo", "https://..."]]`，没有就写 `[]`
4. 注意每一项后面的逗号，文字里的撇号用 ’ 。

## 加论文、经历、奖项

- 论文加 DOI 链接：写成 `{t: "引用文字", doi: "10.xxxx/xxxx"}`，其他链接用 `url: "https://..."`。

- 论文：在 `window.PUBS` 里加一行带引号的文字，记得结尾逗号。
- 经历：在 `window.RESEARCH` 或 `window.INDUSTRY` 里复制一段 `{h:..., r:..., b:[...]}` 来改。
- 奖项：在 `window.HONORS` 里加一行。

## 怎么更新到线上（GitHub Pages）

最简单的方法，不用装任何东西：

1. 打开 github.com/mengqian-wu/mengqian-wu.github.io
2. 点开 `content.js`，点右上角铅笔图标编辑，改完点 **Commit changes**。
3. 加截图：进入 `img` 文件夹，点 **Add file → Upload files**。
4. 等一两分钟，刷新 mengqian-wu.github.io 就能看到。

如果改完页面空白，多半是少了逗号或引号。到 GitHub 的历史记录里可以随时恢复上一版。

## 留言表单

1. 在 formspree.io 用邮箱注册一个免费账号，新建一个 form。
2. 把它给的网址（像 `https://formspree.io/f/abcdwxyz`）填进 `content.js` 第一行的 `window.NOTE_ENDPOINT = "";` 引号里。
3. 之后访客的留言会直接发到你的邮箱。没填的时候，表单只会显示预览提示，不会发送。
