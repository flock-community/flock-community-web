import { encodePath, srcset } from '../lib/images';

type Props = {
  src?: string;
  alt?: string;
  className?: string;
  /** `sizes` attribute; when set, a srcset is built from the Webflow image variants */
  sizes?: string;
  loading?: 'lazy' | 'eager';
};

/** Image with Webflow's responsive variants (see src/lib/images.ts) */
export default function Img({ src, alt = '', className, sizes, loading = 'lazy' }: Props) {
  if (!src) return null;
  const set = sizes ? srcset(src) : '';
  return (
    <img
      src={encodePath(src)}
      loading={loading}
      alt={alt}
      sizes={set ? sizes : undefined}
      srcSet={set || undefined}
      className={className || undefined}
    />
  );
}
