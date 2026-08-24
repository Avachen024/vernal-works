import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it, vi } from 'vitest';
import ProductDetailPage from './ProductDetailPage';

describe('ProductDetailPage', () => {
  it('shows product detail content as a case study page', () => {
    render(
      <MemoryRouter initialEntries={['/products/pagenest']}>
        <Routes>
          <Route path="/products/:slug" element={<ProductDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'PageNest' })).toBeInTheDocument();
    expect(screen.getByText(/把杂乱的浏览器标签页整理成一个更清爽的工作区/)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '← Back to Projects' })).toHaveAttribute('href', '/');
    expect(screen.getByLabelText('Project preview for PageNest')).toBeInTheDocument();
    expect(screen.getByText('Open Tabs')).toBeInTheDocument();
    expect(screen.getByText('Pinned')).toBeInTheDocument();
    expect(screen.getByText('notes.example')).toBeInTheDocument();
    expect(screen.getByText('docs.example')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Overview' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'What I Built' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'The Problem' })).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: '项目概览' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: '核心功能' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: '为什么做这个' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Design Decisions' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Project Links' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'View on GitHub' })).toHaveAttribute(
      'href',
      'https://github.com/Avachen024/pagenest-extension'
    );
    expect(screen.queryByRole('link', { name: 'Visit Project ↗' })).not.toBeInTheDocument();
    expect(screen.getByText('Product Design')).toBeInTheDocument();
    expect(screen.getByText('Chrome Extension')).toBeInTheDocument();
    expect(screen.getByText('显示当前共有多少个网站、多少个标签页')).toBeInTheDocument();
    expect(screen.getByText(/默认标签栏在高标签数量下会逐渐失去可读性/)).toBeInTheDocument();
    expect(screen.getByText(/PageNest 通过新标签页提供一个更清晰的浏览器工作空间/)).toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Learnings / Next' })).not.toBeInTheDocument();
    expect(screen.getAllByText('2026.06').length).toBeGreaterThan(0);
  });

  it('shows downloadable skill resources when a skill project has custom links', () => {
    cleanup();

    render(
      <MemoryRouter initialEntries={['/products/customer-voice-analyzer']}>
        <Routes>
          <Route path="/products/:slug" element={<ProductDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'Customer Voice Analyzer' })).toBeInTheDocument();
    expect(screen.getByLabelText('Skill preview for Customer Voice Analyzer')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'How It Works' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Best For' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Project Links' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute(
      'href',
      '/skills/customer-voice-analyzer/customer-voice-analyzer.zip'
    );
    expect(screen.queryByRole('link', { name: 'View Source' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Use Guide' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Status' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'My Role' })).not.toBeInTheDocument();
    expect(screen.queryByText('Skill Design')).not.toBeInTheDocument();
    expect(screen.queryByText('VOC Analysis')).not.toBeInTheDocument();
    expect(screen.queryByText('Product Strategy')).not.toBeInTheDocument();
    expect(screen.queryByText('Growth Research')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View on GitHub' })).not.toBeInTheDocument();
  });

  it('shows VOC Tag Reference Skill as six flat Chinese information sections for recruiters', () => {
    cleanup();

    render(
      <MemoryRouter initialEntries={['/products/voc-tag-reference-skill']}>
        <Routes>
          <Route path="/products/:slug" element={<ProductDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'VOC Tag Reference Skill' })).toBeInTheDocument();
    const preview = screen.getByLabelText('Skill preview for VOC Tag Reference Skill');
    expect(preview).toBeInTheDocument();
    expect(within(preview).queryByText('VOC Tag Reference Skill')).not.toBeInTheDocument();
    expect(within(preview).getByText('读取并检查反馈文本')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '项目概述' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '适用场景' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '解决的问题' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '分析流程' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '输出内容' })).toBeInTheDocument();
    expect(screen.queryByText('方法论说明')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: '查看方法论' })).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '项目资源' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: '下载 Skill' })).toHaveAttribute(
      'href',
      '/skills/voc-tag-reference-skill/voc-tag-reference-skill.zip'
    );
    expect(screen.getByRole('heading', { name: '状态' })).toBeInTheDocument();
    expect(screen.getAllByText('已交付').length).toBeGreaterThan(0);
    expect(screen.queryByRole('heading', { name: '我的职责' })).not.toBeInTheDocument();
    expect(screen.queryByText('流程设计')).not.toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '技术栈' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '时间线' })).toBeInTheDocument();
    expect(screen.queryByText('查看 Skill 说明')).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'View Source' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Use Guide' })).not.toBeInTheDocument();
  });

  it('keeps only the download resource for Dimensioned Tag Clustering Analysis', () => {
    cleanup();

    render(
      <MemoryRouter initialEntries={['/products/dimensioned-tag-clustering-analysis']}>
        <Routes>
          <Route path="/products/:slug" element={<ProductDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('link', { name: 'Download' })).toHaveAttribute(
      'href',
      '/skills/dimensioned-tag-clustering-analysis/dimensioned-tag-clustering-analysis.zip'
    );
    expect(screen.queryByRole('link', { name: 'View Source' })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: 'Use Guide' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Status' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'My Role' })).not.toBeInTheDocument();
    expect(screen.queryByText('Skill Design')).not.toBeInTheDocument();
    expect(screen.queryByText('VOC Taxonomy')).not.toBeInTheDocument();
    expect(screen.queryByText('Prompt Design')).not.toBeInTheDocument();
    expect(screen.queryByText('Research Synthesis')).not.toBeInTheDocument();
  });

  it('shows and copies the JTBD prompt', async () => {
    cleanup();
    const user = userEvent.setup();
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });

    render(
      <MemoryRouter initialEntries={['/products/jtbd-user-insight-prompt']}>
        <Routes>
          <Route path="/products/:slug" element={<ProductDetailPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'JTBD 用户洞察 Prompt' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '完整提示词' })).toBeInTheDocument();
    expect(screen.queryByLabelText('Project preview for JTBD 用户洞察 Prompt')).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'Status' })).not.toBeInTheDocument();
    expect(screen.queryByRole('heading', { name: 'My Role' })).not.toBeInTheDocument();
    expect(screen.queryByText('用户研究复盘')).not.toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: '复制提示词' }));

    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toContain('## 我的输入');
    expect(screen.getByText('已复制，可粘贴到 ChatGPT 使用。')).toBeInTheDocument();
  });
});
