import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import HomePage from './HomePage';

describe('HomePage', () => {
  it('shows the product hub and filters product cards by category', async () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Vernal Works' })).toBeInTheDocument();
    expect(screen.getByText('Ava 的个人站')).toBeInTheDocument();
    expect(
      screen.getByText('Ava 的个人产品索引。记录小工具、插件、应用和一些正在生长的实验。')
    ).toBeInTheDocument();
    expect(screen.getByText('github：')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Avachen024' })).toHaveAttribute('href', 'https://github.com/Avachen024');
    expect(screen.queryByText('记录我做过、正在做、以及值得继续打磨的小产品。')).not.toBeInTheDocument();
    expect(screen.queryByText('PRODUCTS · TOOLS · EXPERIMENTS')).not.toBeInTheDocument();
    expect(screen.getByRole('link', { name: /PageNest/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Period Ledger/i })).not.toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Vernal Works/i })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole('button', { name: /Plugins 1/i }));

    expect(screen.getByRole('link', { name: /PageNest/i })).toBeInTheDocument();
    expect(screen.queryByRole('link', { name: /Period Ledger/i })).not.toBeInTheDocument();
  });

  it('keeps product status and arrow in a stable top-right action group', () => {
    const { container } = render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    );

    const pageNestCard = container.querySelector<HTMLAnchorElement>('a[href="/products/pagenest"]');
    expect(pageNestCard).toBeInTheDocument();
    if (!pageNestCard) {
      throw new Error('PageNest card should be rendered');
    }

    const actionGroup = pageNestCard.querySelector('.product-card-actions');

    expect(actionGroup).toBeInTheDocument();
    expect(actionGroup).toContainElement(pageNestCard.querySelector('.product-status'));
    expect(actionGroup).toContainElement(pageNestCard.querySelector('.product-arrow'));
    expect(container.querySelector('.product-status-text')).toHaveTextContent('Shipped / Building');
  });
});
