import { render, screen } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import SkillMethodPage from './SkillMethodPage';

describe('SkillMethodPage', () => {
  it('shows the selected VOC Tag Reference methodology without source files', () => {
    render(
      <MemoryRouter initialEntries={['/products/voc-tag-reference-skill/method']}>
        <Routes>
          <Route path="/products/:slug/method" element={<SkillMethodPage />} />
        </Routes>
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { name: 'VOC Tag Reference' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '从数据开始，而不是从标签开始' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '按业务问题分流' })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: '用质量检查形成闭环' })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /下载/i })).not.toBeInTheDocument();
    expect(screen.queryByText('data_analysis.py')).not.toBeInTheDocument();
  });
});
