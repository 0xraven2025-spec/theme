import type { ReactNode } from 'react';
import { Link } from '@salla.sa/twilight-theme-engine/common';
import { useTheme } from '@salla.sa/twilight-theme-engine/hooks/useTheme';

const benefits = [
  { id: 'energy', ar: 'الطاقة', en: 'Energy' },
  { id: 'sleep', ar: 'النوم', en: 'Sleep' },
  { id: 'focus', ar: 'التركيز', en: 'Focus' },
  { id: 'recovery', ar: 'الاستشفاء', en: 'Recovery' },
];

function StoreLink({ to, className, children }: { to: string; className: string; children: ReactNode }) {
  return to.startsWith('#')
    ? <a href={to} className={className}>{children}</a>
    : <Link to={to} className={className}>{children}</Link>;
}

export function StickHome({ children }: { children: ReactNode }) {
  const { settings, isRTL } = useTheme();
  const text = (id: string, fallback = '') => {
    const value = settings?.[`stick_${id}`];
    return typeof value === 'string' && value.trim() ? value : fallback;
  };

  const desktop = text('hero_image');
  const mobile = text('hero_mobile');
  const editorial = text('story_image');
  const shopLabel = text('shop_label', isRTL ? 'تسوّق اللاصقات' : 'Shop patches');

  return (
    <div className="stick-home">
      <section className="stick-hero" aria-labelledby="stick-title">
        {(desktop || mobile) && (
          <picture className="stick-hero__media">
            {mobile && <source media="(max-width: 640px)" srcSet={mobile} />}
            <img src={desktop || mobile} alt="" fetchPriority="high" />
          </picture>
        )}
        <div className="stick-wrap stick-hero__inner">
          <div className="stick-hero__copy">
            <h1 id="stick-title">{text('hero_title', isRTL ? 'لاصقات تناسب يومك' : 'Patches for your day')}</h1>
            <p>{text('hero_text', isRTL ? 'تسوّق لاصقات ستيك للنوم والطاقة والتركيز والاستشفاء.' : 'Explore Stick patches for sleep, energy, focus and recovery.')}</p>
            <div className="stick-actions">
              <StoreLink className="stick-button" to={text('shop_url', '#stick-products')}>{shopLabel}</StoreLink>
              <StoreLink className="stick-button stick-button--white" to={text('about_url', '#stick-story')}>
                {text('about_label', isRTL ? 'تعرّف على ستيك' : 'About Stick')}
              </StoreLink>
            </div>
          </div>
        </div>
      </section>
      <div className="stick-product-blocks" id="stick-products">{children}</div>
      <section className="stick-section stick-benefits" aria-labelledby="stick-benefits-title">
        <div className="stick-wrap">
          <h2 id="stick-benefits-title">{text('benefits_title', isRTL ? 'تسوّق حسب احتياجك' : 'Shop by benefit')}</h2>
          <div className="stick-benefits__grid">
            {benefits.map(({ id, ar, en }) => (
              <StoreLink key={id} className={`stick-benefit stick-benefit--${id}`} to={text(`${id}_url`, '#stick-products')}>
                {text(`${id}_label`, isRTL ? ar : en)}
                <span aria-hidden="true">{isRTL ? '↖' : '↗'}</span>
              </StoreLink>
            ))}
          </div>
        </div>
      </section>
      <section className="stick-section stick-wrap" id="stick-story" aria-labelledby="stick-story-title">
        <div className={`stick-story${editorial ? ' stick-story--split' : ''}`}>
          {editorial && <img src={editorial} alt="" loading="lazy" />}
          <div>
            <h2 id="stick-story-title">{text('story_title', isRTL ? 'تعرّف على لاصقات ستيك' : 'Get to know Stick patches')}</h2>
            <p>{text('story_text', isRTL ? 'شوف مكونات كل لاصقة وطريقة استخدامها في صفحة المنتج.' : 'See each product page for ingredients and directions.')}</p>
            <StoreLink className="stick-button stick-button--white" to={text('shop_url', '#stick-products')}>{shopLabel}</StoreLink>
          </div>
        </div>
      </section>
    </div>
  );
}
