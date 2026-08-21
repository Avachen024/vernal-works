# JTBD 用户洞察 Prompt 卡片 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 在个人网站中新增一个可一键复制到 ChatGPT 的 JTBD 用户洞察 Prompt 项目。

**Architecture:** 在 `Product` 数据模型中新增可选 `prompt` 字段，并新增一条 `Labs` 项目数据。详情页只在该字段存在时渲染 `PromptCopyCard`，因此不会影响其他项目。

**Tech Stack:** React 19、TypeScript、Vitest、Testing Library、CSS。

---

### Task 1: 新增 Prompt 项目数据

**Files:**
- Modify: `src/types/product.ts`
- Modify: `src/data/products.ts`
- Modify: `src/pages/HomePage.test.tsx`

- [ ] **Step 1: 写失败测试**

在首页测试中断言并点击新的分类：

```tsx
expect(screen.getByRole('button', { name: 'Prompt 1' })).toBeInTheDocument();
expect(screen.getByRole('link', { name: /JTBD 用户洞察 Prompt/i })).toBeInTheDocument();
await userEvent.click(screen.getByRole('button', { name: /Prompt 1/i }));
expect(screen.getByRole('link', { name: /JTBD 用户洞察 Prompt/i })).toBeInTheDocument();
expect(screen.queryByRole('link', { name: /PageNest/i })).not.toBeInTheDocument();
```

- [ ] **Step 2: 确认失败**

Run: `npm test -- src/pages/HomePage.test.tsx`

Expected: FAIL；页面尚无 Prompt 数据。

- [ ] **Step 3: 添加最小数据模型与项目**

在 `Product` 类型中新增：

```ts
prompt?: string;
```

在 `products` 中新增 `jtbd-user-insight-prompt`：分类为 `Labs`，标题为 `JTBD 用户洞察 Prompt`，页面文案包含来源、适用场景、问题、流程和输出内容。完整 `prompt` 必须包括以下固定区块：

```text
角色：资深用户研究员与情境派 JTBD 顾问
使用原则：证据优先；标记研究事实、合理推断、待验证假设；不编造数据或评分
我的输入：研究对象、用户情境与替代方案、研究材料
任务：整理证据与缺口；定义核心 Job 与情境；拆解功能/情感/社会任务；识别期望结果与机会点；提出产品、沟通与研究建议
输出：执行摘要、证据与缺口、核心 Job、任务、机会点、行动建议、待验证假设
```

提示词中必须明示：没有研究材料时只提出待验证假设；仅在证据充足或用户明确要求假设推演时输出重要性与满足度评分。

- [ ] **Step 4: 确认通过**

Run: `npm test -- src/pages/HomePage.test.tsx`

Expected: PASS；Prompt 数量为 1，筛选仅显示 JTBD 卡片。

- [ ] **Step 5: 提交**

```bash
git add src/types/product.ts src/data/products.ts src/pages/HomePage.test.tsx
git commit -m "feat: add JTBD insight prompt project"
```

### Task 2: 实现复制区

**Files:**
- Create: `src/components/products/PromptCopyCard.tsx`
- Modify: `src/pages/ProductDetailPage.tsx`
- Modify: `src/pages/ProductDetailPage.test.tsx`

- [ ] **Step 1: 写失败测试**

```tsx
const user = userEvent.setup();
const writeText = vi.fn().mockResolvedValue(undefined);
Object.assign(navigator, { clipboard: { writeText } });
render(
  <MemoryRouter initialEntries={['/products/jtbd-user-insight-prompt']}>
    <Routes><Route path="/products/:slug" element={<ProductDetailPage />} /></Routes>
  </MemoryRouter>
);
expect(screen.getByRole('heading', { name: '完整提示词' })).toBeInTheDocument();
await user.click(screen.getByRole('button', { name: '复制提示词' }));
expect(writeText).toHaveBeenCalledTimes(1);
expect(writeText.mock.calls[0][0]).toContain('## 我的输入');
expect(screen.getByText('已复制，可粘贴到 ChatGPT 使用。')).toBeInTheDocument();
```

新增 `userEvent` 与 `vi` 导入。

- [ ] **Step 2: 确认失败**

Run: `npm test -- src/pages/ProductDetailPage.test.tsx`

Expected: FAIL；找不到复制区。

- [ ] **Step 3: 新建组件**

```tsx
import { useState } from 'react';

export default function PromptCopyCard({ prompt }: { prompt: string }) {
  const [message, setMessage] = useState('');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setMessage('已复制，可粘贴到 ChatGPT 使用。');
    } catch {
      setMessage('复制失败，请手动复制下方提示词。');
    }
  };

  return (
    <section className="prompt-copy-card" aria-labelledby="prompt-copy-heading">
      <div className="prompt-copy-header">
        <div><p>CHATGPT TEMPLATE</p><h2 id="prompt-copy-heading">完整提示词</h2></div>
        <button type="button" onClick={handleCopy}>复制提示词</button>
      </div>
      <p className="prompt-copy-intro">复制后粘贴到 ChatGPT，按“我的输入”补充产品与研究材料。</p>
      <pre className="prompt-copy-content"><code>{prompt}</code></pre>
      {message ? <p className="prompt-copy-message" role="status">{message}</p> : null}
    </section>
  );
}
```

- [ ] **Step 4: 接入详情页**

在 `ProductDetailPage.tsx` 导入组件，并在文章内容末尾加入：

```tsx
{product.prompt ? <PromptCopyCard prompt={product.prompt} /> : null}
```

- [ ] **Step 5: 确认通过并提交**

Run: `npm test -- src/pages/ProductDetailPage.test.tsx`

Expected: PASS；Prompt 可复制，其他详情页断言仍通过。

```bash
git add src/components/products/PromptCopyCard.tsx src/pages/ProductDetailPage.tsx src/pages/ProductDetailPage.test.tsx
git commit -m "feat: add copyable prompt detail card"
```

### Task 3: 样式、验证与记录

**Files:**
- Modify: `src/styles/globals.css`
- Modify: `CONTEXT.md`
- Modify: `TIMELINE.md`

- [ ] **Step 1: 添加复制区样式**

新增 `.prompt-copy-card`、`.prompt-copy-header`、`.prompt-copy-content` 和 `.prompt-copy-message` 样式。卡片使用现有玻璃背景、边框、阴影与间距变量；提示词区域使用深色等宽字体、保留换行、最大高度 620px 并允许滚动；窄屏下标题区纵向排列且按钮占满宽度。

- [ ] **Step 2: 完整验证**

Run: `npm test && npm run build`

Expected: 所有测试 PASS；TypeScript 编译与 Vite 构建成功。

- [ ] **Step 3: 更新记录**

将 `CONTEXT.md` 覆盖为当前目标、完成状态、部署为下一步、证据优先为注意事项，更新时间为 2026-08-21。向 `TIMELINE.md` 追加：

```text
2026-08-21：新增可复制的 JTBD 用户洞察 Prompt 项目。
```

- [ ] **Step 4: 提交**

```bash
git add src/styles/globals.css CONTEXT.md TIMELINE.md
git commit -m "style: polish JTBD prompt card"
```
