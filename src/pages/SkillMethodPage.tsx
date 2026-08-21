import { Link, useParams } from 'react-router-dom';
import PageShell from '../components/layout/PageShell';
import { products } from '../data/products';
import { getProductBySlug } from '../utils/productStats';

export default function SkillMethodPage() {
  const { slug } = useParams();
  const product = getProductBySlug(products, slug);
  const sections = product?.methodology ?? [];

  if (!product || sections.length === 0) {
    return (
      <PageShell>
        <main className="skill-method-page">
          <Link className="case-back-link" to={product ? `/products/${product.slug}` : '/'}>
            ← 返回项目
          </Link>
          <h1 className="detail-title">暂未提供方法论内容</h1>
        </main>
      </PageShell>
    );
  }

  return (
    <PageShell>
      <main className="skill-method-page">
        <Link className="case-back-link" to={`/products/${product.slug}`}>
          ← 返回项目
        </Link>
        <header className="skill-method-hero">
          <p>METHOD NOTE · VOC TAG REFERENCE</p>
          <h1>VOC Tag Reference</h1>
          <span>从原始用户反馈到可执行标签体系的方法框架</span>
        </header>

        <div className="skill-method-sections">
          {sections.map((section) => (
            <section className="skill-method-section" key={section.number}>
              <span>{section.number}</span>
              <div>
                <h2>{section.title}</h2>
                <p>{section.description}</p>
                <ul>
                  {section.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </section>
          ))}
        </div>

        <p className="skill-method-note">本页展示方法框架，不展示脚本、配置或完整交付内容。</p>
      </main>
    </PageShell>
  );
}
