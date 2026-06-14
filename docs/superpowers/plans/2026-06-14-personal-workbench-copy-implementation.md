# Personal Workbench Copy Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convert the current personal site into a quiet personal workbench with minimal navigation, relaxed collection copy, and a clean folder state.

**Architecture:** Keep the static HTML/CSS/JS structure. Use `index.html` for the quiet homepage, `work.html` as the collection page shown as 收纳, and `resume.html` as the light About page shown as 关于. Remove the standalone contact page from the current site surface and clean data/JS wording so old portfolio and construction-note language does not remain.

**Tech Stack:** Static HTML, CSS, vanilla JavaScript, PowerShell verification, Git.

---

### Task 1: Initialize Git Tracking

**Files:**
- Create: `.git/`
- Modify: none

- [ ] **Step 1: Initialize the repository**

Run:

```powershell
git init
```

Expected: Git creates a repository in `D:\A_My_web\.git`.

- [ ] **Step 2: Confirm repository state**

Run:

```powershell
git status --short
```

Expected: project files appear as untracked before the first commit.

### Task 2: Rewrite Static Page Copy And Navigation

**Files:**
- Modify: `index.html`
- Modify: `work.html`
- Modify: `resume.html`

- [ ] **Step 1: Update main navigation**

Use this shared navigation on the current pages:

```html
<nav class="site-nav" aria-label="主导航">
  <a href="index.html">首页</a>
  <a href="work.html">收纳</a>
  <a href="resume.html">关于</a>
</nav>
```

- [ ] **Step 2: Rewrite `index.html`**

Set homepage title, description, hero, and supporting sections to a quiet personal-workbench tone:

```html
<title>余俊溢 | 个人工作台</title>
<meta name="description" content="余俊溢的个人工作台，收着项目记录、文章、工作流和文档。">
<h1>我把做过的事、写过的东西和反复用到的方法，收在这里。</h1>
```

Remove phrases that explain the site is unfinished.

- [ ] **Step 3: Rewrite `work.html` as 收纳**

Set the page concept to 收纳 and divide content by:

```text
项目
文章
工作流
文档
```

Use relaxed copy:

```html
<h1>一些项目、文章、工作流和文档。</h1>
<p class="lead">这里按类型收着一些已经成形或还在整理的内容。</p>
```

- [ ] **Step 4: Rewrite `resume.html` as 关于**

Keep it short and non-resume-like:

```html
<h1>关于这个小地方，也关于我。</h1>
<p class="lead">我关注 AI、内容、数据和工作流，也会把阶段性的记录和方法慢慢收在这里。</p>
```

Do not include ByteDance-related experience.

### Task 3: Rewrite Data And Rendering Language

**Files:**
- Modify: `data/site-data.js`
- Modify: `js/main.js`

- [ ] **Step 1: Update site data**

Adjust `window.SITE` so:

```js
person.role = "AI、内容、数据与工作流";
homeNotes = [
  { title: "项目", summary: "做过的事和其中留下来的结构、判断与结果。" },
  { title: "文章", summary: "一些阶段性的观察、整理和想法。" },
  { title: "方法", summary: "反复用到的流程、提示词、规则和工作方式。" }
];
```

Remove the `bytedance` project object completely.

- [ ] **Step 2: Reclassify collection entries**

Keep collection categories as:

```js
[
  { id: "all", label: "全部" },
  { id: "project", label: "项目" },
  { id: "article", label: "文章" },
  { id: "workflow", label: "工作流" },
  { id: "document", label: "文档" }
]
```

Map rule and process items into `document`.

- [ ] **Step 3: Replace pending-link wording**

In `js/main.js`, replace public-facing missing-link labels with:

```js
"暂存"
"整理中"
```

Use the lighter label on cards that have no URL.

### Task 4: Clean Old Residual Files

**Files:**
- Delete: `contact.html`
- Review: `website-framework.md`

- [ ] **Step 1: Remove `contact.html`**

Delete the standalone contact page because the latest site keeps contact information on 关于 only.

- [ ] **Step 2: Decide documentation cleanup**

Keep only current planning docs and implementation docs. Remove old framework documentation if it still describes the discarded portfolio/navigation structure.

### Task 5: Verify Clean State

**Files:**
- Check: `index.html`
- Check: `work.html`
- Check: `resume.html`
- Check: `data/site-data.js`
- Check: `js/main.js`

- [ ] **Step 1: Search for removed language**

Run:

```powershell
Select-String -Path index.html,work.html,resume.html,data\site-data.js,js\main.js -Encoding UTF8 -Pattern '待补充|链接待补充|稍后|先搭|项目成果|联系我|字节|ByteDance|bytedance'
```

Expected: no matches, except intentional documentation outside live site files.

- [ ] **Step 2: Confirm live file set**

Run:

```powershell
Get-ChildItem -File
```

Expected: no `contact.html`; live pages are `index.html`, `work.html`, and `resume.html`.

- [ ] **Step 3: Commit latest site**

Run:

```powershell
git add .
git commit -m "feat: reshape site as personal workbench"
```

Expected: the latest clean site is saved in Git.
