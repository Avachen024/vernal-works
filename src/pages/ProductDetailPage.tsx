import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import StatusBadge from '../components/products/StatusBadge';
import TechTags from '../components/products/TechTags';
import PromptCopyCard from '../components/products/PromptCopyCard';
import { products } from '../data/products';
import type { Product } from '../types/product';
import { getProductBySlug } from '../utils/productStats';

function asArray(value?: string | string[]) {
  if (!value) {
    return [];
  }

  return Array.isArray(value) ? value : [value];
}

function getRoles(product: Product) {
  if (Array.isArray(product.role)) {
    return product.role;
  }

  return product.role
    .split(/[、,]/)
    .map((role) => role.trim())
    .filter(Boolean);
}

function ProjectPreview({ product }: { product: Product }) {
  const previewImage = product.coverImage ?? product.previewImage ?? product.screenshot;

  if (previewImage) {
    return (
      <figure className="case-preview" aria-label={`Project preview for ${product.title}`}>
        <div className="preview-window preview-window-real">
          <div className="preview-window-top">
            <span />
            <span />
            <span />
          </div>
          <img src={previewImage} alt={`${product.title} preview`} />
        </div>
      </figure>
    );
  }

  if (product.category === 'Skills') {
    const workflowItems = product.built ?? product.highlights;
    const visibleItems = workflowItems.slice(0, 4);

    return (
      <div className="case-preview skill-preview" aria-label={`Skill preview for ${product.title}`}>
        <div className="skill-preview-panel">
          <div className="skill-preview-kicker">{product.slug === 'voc-tag-reference-skill' ? '可复用 Skill' : 'Reusable Skill'}</div>
          <div className="skill-preview-main">
            <div>
              <p>{product.description}</p>
            </div>
          </div>
          {visibleItems.length > 0 ? (
            <ol className="skill-preview-flow">
              {visibleItems.map((item, index) => (
                <li key={item}>
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <p>{item}</p>
                </li>
              ))}
            </ol>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div className="case-preview case-preview-placeholder" aria-label={`Project preview for ${product.title}`}>
      <div className="preview-window preview-product-ui">
        <div className="preview-window-top">
          <span />
          <span />
          <span />
        </div>
        <div className="preview-app-shell">
          <header className="preview-app-header">
            <div>
              <strong>Workspace</strong>
              <p>12 tabs organized across 4 sites</p>
            </div>
            <time>Thu 25</time>
          </header>

          <section className="preview-pinned">
            <div className="preview-section-title">Pinned</div>
            <div className="preview-pinned-row">
              <span>Docs</span>
              <span>Calendar</span>
              <span>Notes</span>
              <span>+</span>
            </div>
          </section>

          <div className="preview-grid">
            <section className="preview-open-tabs">
              <div className="preview-section-title">Open Tabs</div>
              <div className="preview-domain-card">
                <div>
                  <strong>notes.example</strong>
                  <span>4 tabs</span>
                </div>
                <p>Project plan</p>
                <p>Writing outline</p>
                <p>Research notes</p>
              </div>
              <div className="preview-domain-card">
                <div>
                  <strong>docs.example</strong>
                  <span>3 tabs</span>
                </div>
                <p>Chrome Extension API</p>
                <p>Manifest V3 guide</p>
              </div>
            </section>

            <aside className="preview-review">
              <div className="preview-section-title">Review</div>
              <div className="preview-review-item">
                <strong>Product reference</strong>
                <span>18 min</span>
              </div>
              <div className="preview-review-item">
                <strong>UX notes</strong>
                <span>9 min</span>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}

function ProjectLinks({ product, title = 'Project Links' }: { product: Product; title?: string }) {
  const productLinks = product.links ?? [];

  if (!product.liveUrl && !product.githubUrl && productLinks.length === 0) {
    return null;
  }

  return (
    <section className="case-links" aria-labelledby="project-links-heading">
      <h2 id="project-links-heading">{title}</h2>
      <div className="case-link-actions">
        {product.liveUrl ? (
          <a className="case-primary-link" href={product.liveUrl} target="_blank" rel="noreferrer">
            Visit Project ↗
          </a>
        ) : null}
        {product.githubUrl ? (
          <a className="case-secondary-link" href={product.githubUrl} target="_blank" rel="noreferrer">
            View on GitHub
          </a>
        ) : null}
        {productLinks.map((link, index) => (
          <a
            className={!product.liveUrl && index === 0 ? 'case-primary-link' : 'case-secondary-link'}
            href={link.href}
            key={`${link.label}-${link.href}`}
            target="_blank"
            rel="noreferrer"
          >
            {link.label}
          </a>
        ))}
      </div>
    </section>
  );
}

function NarrativeSection({
  title,
  body,
  items
}: {
  title: string;
  body?: string | string[];
  items?: string[];
}) {
  const paragraphs = asArray(body);

  if (paragraphs.length === 0 && (!items || items.length === 0)) {
    return null;
  }

  return (
    <section className="case-section">
      <h2>{title}</h2>
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
      {items && items.length > 0 ? (
        <ul className="case-list">
          {items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

function MethodologyNote({ product }: { product: Product }) {
  const sections = product.methodology ?? [];

  if (sections.length === 0) {
    return null;
  }

  return (
    <details className="case-methodology">
      <summary>方法论说明</summary>
      <div className="case-methodology-content">
        {sections.map((section) => (
          <section key={section.number}>
            <span>{section.number}</span>
            <div>
              <h3>{section.title}</h3>
              <p>{section.description}</p>
            </div>
          </section>
        ))}
      </div>
    </details>
  );
}

export default function ProductDetailPage() {
  const { slug } = useParams();
  const product = getProductBySlug(products, slug);

  if (!product) {
    return (
      <PageShell>
        <main className="product-detail product-section">
          <Link className="text-link" to="/">
            返回首页
          </Link>
          <h1 className="detail-title">没有找到这个产品</h1>
          <p className="detail-copy">这个链接暂时没有对应的本地数据。</p>
        </main>
      </PageShell>
    );
  }

  const roles = getRoles(product);
  const stack = product.stack ?? product.techTags;
  const changelog = product.changelog ?? product.updates ?? [];
  const built = product.built ?? product.highlights;
  const isSkill = product.category === 'Skills';
  const isVocTagReference = product.slug === 'voc-tag-reference-skill';
  const isPrompt = Boolean(product.prompt);
  const hideStatusAndRole = ['customer-voice-analyzer', 'dimensioned-tag-clustering-analysis'].includes(product.slug);

  return (
    <PageShell>
      <main className={`product-detail case-study${isPrompt ? ' case-study--prompt' : ''}`}>
        <Link className="case-back-link" to="/">
          ← Back to Projects
        </Link>

        <header className="case-hero">
          <div className="case-meta-line">
            <span>{product.category === 'Labs' ? 'Prompt' : product.category}</span>
            <StatusBadge status={product.status} label={isVocTagReference ? '已交付' : undefined} />
            <span>{product.date}</span>
          </div>
          <h1 className="case-title">{product.title}</h1>
          <p className="case-summary">{product.summary ?? product.description}</p>
        </header>

        {!isPrompt ? <ProjectPreview product={product} /> : null}

        <div className={`case-layout${isPrompt ? ' case-layout--prompt' : ''}`}>
          <article className={`case-narrative${isPrompt ? ' case-narrative--prompt' : ''}`}>
            {isPrompt && product.prompt ? <PromptCopyCard prompt={product.prompt} /> : null}
            <NarrativeSection title={isVocTagReference || isPrompt ? '项目概述' : 'Overview'} body={product.overview ?? product.detail} />
            <NarrativeSection title="适用场景" items={isVocTagReference || isPrompt ? product.useCases : undefined} />
            {!isVocTagReference && isSkill ? <MethodologyNote product={product} /> : null}
            <NarrativeSection
              title={isVocTagReference || isPrompt ? '解决的问题' : isSkill ? 'Best For' : 'The Problem'}
              body={product.problem}
            />
            <NarrativeSection
              title={isPrompt ? '使用步骤' : isVocTagReference ? '分析流程' : isSkill ? 'How It Works' : 'What I Built'}
              items={built}
            />
            <NarrativeSection title="输出内容" items={isVocTagReference || isPrompt ? product.highlights : undefined} />
            <NarrativeSection title="Learnings / Next" body={isVocTagReference || isPrompt ? undefined : product.learnings} />
            {!isPrompt && product.prompt ? <PromptCopyCard prompt={product.prompt} /> : null}
          </article>

          {!isPrompt ? <div className="case-side-column">
            <ProjectLinks product={product} title={isVocTagReference ? '项目资源' : undefined} />
            <aside className="case-sidebar" aria-label="Project information">
              {!hideStatusAndRole ? (
                <section className="case-sidebar-section">
                  <h2>{isVocTagReference ? '状态' : 'Status'}</h2>
                  <StatusBadge status={product.status} label={isVocTagReference ? '已交付' : undefined} />
                </section>
              ) : null}

              {!isVocTagReference && !hideStatusAndRole && roles.length > 0 ? (
                <section className="case-sidebar-section">
                  <h2>{isVocTagReference ? '我的职责' : 'My Role'}</h2>
                  <div className="case-role-list">
                    {roles.map((role) => (
                      <span key={role}>{role}</span>
                    ))}
                  </div>
                </section>
              ) : null}

              {stack.length > 0 ? (
                <section className="case-sidebar-section">
                  <h2>{isVocTagReference ? '技术栈' : 'Stack'}</h2>
                  <TechTags tags={stack} />
                </section>
              ) : null}

              {changelog.length > 0 ? (
                <section className="case-sidebar-section">
                  <h2>{isVocTagReference ? '时间线' : 'Timeline & Log'}</h2>
                  <div className="case-log">
                    {changelog.slice(0, 3).map((update) => (
                      <div className="case-log-item" key={`${update.date}-${update.text}`}>
                        <time>{update.date}</time>
                        <p>{update.text}</p>
                      </div>
                    ))}
                  </div>
                </section>
              ) : null}
            </aside>
          </div> : null}
        </div>
      </main>
    </PageShell>
  );
}
