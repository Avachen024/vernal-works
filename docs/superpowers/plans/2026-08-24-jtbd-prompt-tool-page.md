# JTBD Prompt 工具页 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 将 JTBD 用户洞察 Prompt 详情页改为无预览、无项目资料干扰的单列复制工具页。

**Architecture:** 通过现有的 `product.prompt` 字段识别工具页，仅在该页面隐藏预览与右侧栏，并用专用 CSS 将正文与提示词区域置于单列主轴。其他项目继续复用原详情页。

**Tech Stack:** React 19、TypeScript、Vitest、Testing Library、CSS。

---

### Task 1: 增加工具页布局覆盖测试

**Files:**
- Modify: `src/pages/ProductDetailPage.test.tsx`

- [ ] **Step 1: 写入 JTBD 工具页断言**

在 `shows and copies the JTBD prompt` 测试中加入：

```tsx
expect(screen.queryByLabelText('Project preview for JTBD 用户洞察 Prompt')).not.toBeInTheDocument();
expect(screen.queryByRole('heading', { name: 'Status' })).not.toBeInTheDocument();
expect(screen.queryByRole('heading', { name: 'My Role' })).not.toBeInTheDocument();
expect(screen.queryByText('用户研究复盘')).not.toBeInTheDocument();
```

- [ ] **Step 2: 运行测试并确认失败**

Run: `npm test -- src/pages/ProductDetailPage.test.tsx`

Expected: FAIL；当前页面仍渲染预览或项目资料。

### Task 2: 实现单列工具页

**Files:**
- Modify: `src/pages/ProductDetailPage.tsx`
- Modify: `src/styles/globals.css`

- [ ] **Step 1: 隔离 Prompt 页面内容**

在 `ProductDetailPage` 中，以已存在的 `isPrompt` 条件渲染：

```tsx
{!isPrompt ? <ProjectPreview product={product} /> : null}
{isPrompt ? (
  <article className="case-narrative case-narrative--prompt">…正文与 PromptCopyCard…</article>
) : (
  <div className="case-layout">…原有正文与右侧栏…</div>
)}
```

Prompt 分支只保留概述、适用场景、问题、使用步骤、输出内容和 `PromptCopyCard`；不渲染 `ProjectLinks`、`case-sidebar`、状态、职责、技术栈或时间线。

- [ ] **Step 2: 添加工具页样式**

在 `src/styles/globals.css` 增加：

```css
.case-study--prompt { gap: clamp(18px, 3vw, 34px); }
.case-study--prompt .case-hero { max-width: 760px; padding-bottom: clamp(8px, 1.5vw, 18px); }
.case-narrative--prompt { max-width: 760px; gap: clamp(32px, 4vw, 48px); }
.case-narrative--prompt .prompt-copy-card { order: -1; }
```

保持移动端单列，复制区继续使用已有深色工作区和全宽按钮样式。

- [ ] **Step 3: 运行详情页测试并确认通过**

Run: `npm test -- src/pages/ProductDetailPage.test.tsx`

Expected: PASS；JTBD 页面无预览和项目资料，其他详情页断言仍通过。

### Task 3: 全量验证与记录

**Files:**
- Modify: `CONTEXT.md`
- Modify: `TIMELINE.md`

- [ ] **Step 1: 更新记录**

将 `CONTEXT.md` 当前进度更新为“JTBD 页面已改为无预览、无项目资料的单列复制工具页”。向 `TIMELINE.md` 追加：

```text
2026-08-24：将 JTBD Prompt 页面调整为聚焦复制使用的工具页。
```

- [ ] **Step 2: 运行完整验证**

Run: `npm test && npm run build`

Expected: 所有测试 PASS；TypeScript 编译与 Vite 构建成功。

- [ ] **Step 3: 提交**

```bash
git add CONTEXT.md TIMELINE.md src/pages/ProductDetailPage.test.tsx src/pages/ProductDetailPage.tsx src/styles/globals.css
git commit -m "style: turn JTBD detail into tool page"
```
