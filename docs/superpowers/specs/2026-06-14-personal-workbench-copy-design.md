# Personal Workbench Copy Design

Date: 2026-06-14
Status: approved direction, pending page copy rewrite

## Goal

Revise the site copy from a portfolio-like or construction-note tone into a quiet personal workbench.

The site is mainly for storing the user's own things: projects, writing, workflows, and documents. It should not feel like a job-seeking portfolio, a marketing page, or an unfinished website.

## Positioning

The site is a quiet personal workbench. It collects things the user has done, written, reused, or wants to keep organized.

Primary sentence for the homepage:

> 我把做过的事、写过的东西和反复用到的方法，收在这里。

## Information Architecture

Use a minimal navigation:

- 首页
- 收纳
- 关于

Remove the current portfolio-oriented structure:

- Replace `项目成果` with `收纳`.
- Remove `联系我` from the main navigation.
- Keep contact information only as a light note on the About page or footer.
- Do not use `关于我` as a heavy resume page.

## Page Roles

### 首页

The homepage should be quiet and sparse. It should not explain that the site is unfinished.

Purpose:

- Establish the site's feeling in one sentence.
- Offer only a few simple paths forward.
- Avoid metrics, status notes, and development-facing language.

Homepage tone:

- Calm
- Personal
- Low-pressure
- Not promotional

### 收纳

The collection page is the main working page.

Use four clear sections:

- 项目
- 文章
- 工作流
- 文档

This page may include unfinished or partial items, but their status should be expressed lightly, such as:

- 整理中
- 草稿
- 暂存

Avoid labels such as:

- 待补充
- 链接待补充
- 稍后补齐
- 占位

The page should feel like a tidy directory, not a public performance of completeness.

### 关于

The About page should be intentionally light.

It may mention that the user currently pays attention to AI, content, data, and workflows. It should not become a full resume.

Do not include the ByteDance-related experience anywhere on the site.

Contact information can appear here in a minimal way, preferably as email-first contact rather than a strong call to action.

## Copy Principles

Use:

- Simple first-person language
- Clear nouns
- Stable category names
- Soft status words when needed
- Short paragraphs

Avoid:

- Construction notes
- Developer instructions
- Resume-like self-promotion
- Marketing claims
- Over-explaining the site structure
- Repeated apologies for missing links or unfinished content

## Specific Removals

Remove or rewrite language like:

- 先搭好框架
- 后面再一点点补内容
- 链接待补充
- 正式简历稍后补充
- 简历和作品链接先空着
- 后续你整理好链接后
- 项目成果页

Remove ByteDance-related items from:

- Project data
- Timeline rendering
- Collection entries
- About page copy

## Suggested Copy Direction

Homepage headline:

> 我把做过的事、写过的东西和反复用到的方法，收在这里。

Collection intro:

> 这里按类型收着一些项目记录、文章、工作流和文档。有些已经成形，有些还在整理。

About intro:

> 我关注 AI、内容、数据和工作流，也会把阶段性的记录和方法慢慢收在这里。

## Implementation Notes

The next implementation pass should update:

- `index.html`
- `work.html`, likely renamed or retitled conceptually as 收纳
- `resume.html`, retitled conceptually as 关于
- `contact.html`, likely removed from main navigation or kept only if the user wants a direct URL
- `data/site-data.js`
- `js/main.js` pending-link wording

No visual redesign is required for the first pass unless copy changes expose layout issues.

## Acceptance Criteria

- Main navigation reads as 首页 / 收纳 / 关于.
- Homepage does not mention unfinished links, future completion, or site construction.
- Collection page groups content as 项目 / 文章 / 工作流 / 文档.
- Incomplete items use light personal-workbench status language.
- About page stays short and does not include ByteDance-related experience.
- No page uses portfolio-heavy wording such as 项目成果 as the primary concept.
