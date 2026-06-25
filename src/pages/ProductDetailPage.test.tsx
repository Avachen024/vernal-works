import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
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
});
