import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import StatusBadge from '../components/products/StatusBadge';
import TechTags from '../components/products/TechTags';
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

function ProjectLinks({ product }: { product: Product }) {
  if (!product.liveUrl && !product.githubUrl) {
    return null;
  }

  return (
    <section className="case-links" aria-labelledby="project-links-heading">
      <h2 id="project-links-heading">Project Links</h2>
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

  return (
    <PageShell>
      <main className="product-detail case-study">
        <Link className="case-back-link" to="/">
          ← Back to Projects
        </Link>

        <header className="case-hero">
          <div className="case-meta-line">
            <span>{product.category}</span>
            <StatusBadge status={product.status} />
            <span>{product.date}</span>
          </div>
          <h1 className="case-title">{product.title}</h1>
          <p className="case-summary">{product.summary ?? product.description}</p>
        </header>

        <ProjectPreview product={product} />

        <div className="case-layout">
          <ProjectLinks product={product} />

          <article className="case-narrative">
            <NarrativeSection title="Overview" body={product.overview ?? product.detail} />
            <NarrativeSection title="What I Built" items={built} />
            <NarrativeSection title="The Problem" body={product.problem} />
            <NarrativeSection title="Learnings / Next" body={product.learnings} />
          </article>

          <aside className="case-sidebar" aria-label="Project information">
            <section className="case-sidebar-section">
              <h2>Status</h2>
              <StatusBadge status={product.status} />
            </section>

            {roles.length > 0 ? (
              <section className="case-sidebar-section">
                <h2>My Role</h2>
                <div className="case-role-list">
                  {roles.map((role) => (
                    <span key={role}>{role}</span>
                  ))}
                </div>
              </section>
            ) : null}

            {stack.length > 0 ? (
              <section className="case-sidebar-section">
                <h2>Stack</h2>
                <TechTags tags={stack} />
              </section>
            ) : null}

            {changelog.length > 0 ? (
              <section className="case-sidebar-section">
                <h2>Timeline & Log</h2>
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
        </div>
      </main>
    </PageShell>
  );
}
