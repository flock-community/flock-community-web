import Icon from './Icon';

/** Previous / next arrows of a carousel (see src/scripts/modules/carousel.js) */
export default function CarouselControls({ className }: { className?: string }) {
  return (
    <div className={className ? `prev_next ${className}` : 'prev_next'}>
      <div className="slider-prev">
        <div className="arrow-icon_wrapper">
          <Icon name="arrow" className="arrow-icon reversed" />
        </div>
      </div>
      <div className="slider-next">
        <div className="arrow-icon_wrapper">
          <Icon name="arrow" className="arrow-icon" />
        </div>
      </div>
    </div>
  );
}
