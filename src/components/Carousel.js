'use client';

import { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import styles from './Carousel.module.css';

export default function Carousel({ items, label, eyebrow }) {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [transitionEnabled, setTransitionEnabled] = useState(true);
  const [isAnimating, setIsAnimating] = useState(false);

  const slides = useMemo(
    () => [items[items.length - 1], ...items, items[0]],
    [items]
  );

  const realIndex =
    currentIndex === 0
      ? items.length - 1
      : currentIndex === items.length + 1
      ? 0
      : currentIndex - 1;

  const goTo = (target) => {
    if (isAnimating || target === currentIndex) return;
    setIsAnimating(true);
    setTransitionEnabled(true);
    setCurrentIndex(target);
  };

  const goToNext = () => goTo(currentIndex + 1);
  const goToPrev = () => goTo(currentIndex - 1);

  const handleTransitionEnd = (event) => {
    if (event.target !== event.currentTarget || event.propertyName !== 'transform') return;
    if (currentIndex === slides.length - 1) {
      setTransitionEnabled(false);
      setCurrentIndex(1);
    } else if (currentIndex === 0) {
      setTransitionEnabled(false);
      setCurrentIndex(items.length);
    }
    setIsAnimating(false);
  };

  useEffect(() => {
    if (!transitionEnabled) {
      let innerRaf;
      const raf = requestAnimationFrame(() => {
        innerRaf = requestAnimationFrame(() => setTransitionEnabled(true));
      });
      return () => {
        cancelAnimationFrame(raf);
        if (innerRaf !== undefined) cancelAnimationFrame(innerRaf);
      };
    }
  }, [transitionEnabled]);

  return (
    <div className={styles.carouselBlock} role="region" aria-label={label} aria-roledescription="carosello">
      <div className={styles.carouselTop}>
        <div>
          <span className={styles.carouselEyebrow}>{eyebrow}</span>
          <h2 className={styles.carouselTitle}>{label}</h2>
        </div>
        <div className={styles.controls}>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={goToPrev}
            disabled={isAnimating}
            aria-label="Precedente"
          >
            ←
          </button>
          <button
            type="button"
            className={styles.controlBtn}
            onClick={goToNext}
            disabled={isAnimating}
            aria-label="Successivo"
          >
            →
          </button>
        </div>
      </div>

      <div className={styles.carouselViewport}>
        <div
          className={`${styles.carouselTrack} ${
            transitionEnabled ? styles.trackAnimated : styles.trackStatic
          }`}
          style={{ transform: `translateX(-${currentIndex * 100}%)` }}
          onTransitionEnd={handleTransitionEnd}
        >
          {slides.map((item, index) => (
            <article
              key={`${item.img}-${index}`}
              className={styles.slide}
              role="group"
              aria-hidden={index !== currentIndex}
              inert={index !== currentIndex}
              aria-label={`Slide ${realIndex + 1} di ${items.length}`}
            >
              <Image
                src={item.img}
                alt={item.titolo}
                width={1080}
                height={1440}
                sizes="(max-width: 768px) 100vw, 600px"
                priority={index <= 1}
                className={styles.slideImage}
              />

              <div className={styles.slideOverlay} />

              <div className={styles.slideContent}>
                <span className={styles.slideCounter}>
                  {String(realIndex + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
                <h3 className={styles.slideTitle}>{item.titolo}</h3>
                <p className={styles.slideDesc}>{item.descrizione}</p>
              </div>

              <div className={styles.slideControls}>
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={goToPrev}
                  disabled={isAnimating}
                  aria-label="Precedente"
                >
                  ←
                </button>
                <button
                  type="button"
                  className={styles.controlBtn}
                  onClick={goToNext}
                  disabled={isAnimating}
                  aria-label="Successivo"
                >
                  →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className={styles.dots} aria-label="Indicatori slide">
        {items.map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => goTo(index + 1)}
            disabled={isAnimating}
            className={`${styles.dot} ${
              realIndex === index ? styles.dotActive : ''
            }`}
            aria-label={`Vai alla slide ${index + 1}`}
            aria-current={realIndex === index ? 'true' : undefined}
          />
        ))}
      </div>
    </div>
  );
}

