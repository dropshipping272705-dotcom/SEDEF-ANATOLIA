import React, { useEffect, useRef, useState } from 'react';
import { styled } from '../../stitches.config';

const Wrapper = styled('section', {
  height: '300vh',
  position: 'relative',
  backgroundColor: '$maroon900',
});

const StickyContainer = styled('div', {
  position: 'sticky',
  top: 0,
  height: '100vh',
  width: '100vw',
  overflow: 'hidden',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: '$maroon900',
});

const StyledCanvas = styled('canvas', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  objectPosition: 'center',
});

const Overlay = styled('div', {
  position: 'absolute',
  inset: 0,
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  pointerEvents: 'none',
  padding: '$4',
});

const Title = styled('h1', {
  fontSize: '$7',
  '@md': {
    fontSize: '$9',
  },
  textAlign: 'center',
  color: '$goldAccent',
  marginBottom: '$4',
  textShadow: '0 4px 12px rgba(0,0,0,0.5)',
  opacity: 0,
  transition: 'opacity 0.5s ease',
  variants: {
    visible: {
      true: { opacity: 1 },
      false: { opacity: 0 },
    },
  },
});

const Subtitle = styled('p', {
  fontSize: '$4',
  '@md': {
    fontSize: '$5',
  },
  color: '$textCream',
  textAlign: 'center',
  marginBottom: '$6',
  opacity: 0,
  transition: 'opacity 0.5s ease, transform 0.5s ease',
  transform: 'translateY(20px)',
  variants: {
    visible: {
      true: { opacity: 1, transform: 'translateY(0)' },
      false: { opacity: 0, transform: 'translateY(20px)' },
    },
  },
});

const CtaButton = styled('button', {
  pointerEvents: 'auto',
  backgroundColor: '$goldAccent',
  color: '$maroon900',
  fontSize: '$3',
  fontWeight: 'bold',
  padding: '$3 $6',
  borderRadius: '$round',
  textTransform: 'uppercase',
  letterSpacing: '1px',
  transition: 'all 0.3s ease',
  opacity: 0,
  transform: 'translateY(20px)',
  '&:hover': {
    backgroundColor: '$goldLight',
    transform: 'translateY(-2px) scale(1.05)',
    boxShadow: '0 8px 24px rgba(212, 175, 55, 0.4)',
  },
  variants: {
    visible: {
      true: { opacity: 1, transform: 'translateY(0)' },
      false: { opacity: 0, transform: 'translateY(20px)', pointerEvents: 'none' },
    },
  },
});

const FRAME_COUNT = 240;

export default function HeroScrollSequence() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Preload images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= FRAME_COUNT; i++) {
      const img = new Image();
      // ezgif-frame-001.png
      const indexStr = i.toString().padStart(3, '0');
      img.src = `/images/ezgif-frame-${indexStr}.png`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === FRAME_COUNT) {
          // All images loaded
          setImages(loadedImages);
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // Handle scroll and drawing
  useEffect(() => {
    if (images.length < FRAME_COUNT || !canvasRef.current || !wrapperRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const wrapper = wrapperRef.current;

    const renderFrame = (index: number) => {
      if (!ctx || !images[index]) return;
      const img = images[index];

      // Calculate object-fit: cover properties
      const canvasRatio = canvas.width / canvas.height;
      const imgRatio = img.width / img.height;
      
      let drawWidth = canvas.width;
      let drawHeight = canvas.height;
      let offsetX = 0;
      let offsetY = 0;

      if (canvasRatio > imgRatio) {
        drawHeight = canvas.width / imgRatio;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        offsetX = (canvas.width - drawWidth) / 2;
      }

      // Clear and draw
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Set canvas resolution strictly
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      renderFrame(Math.floor(scrollProgress * (FRAME_COUNT - 1)));
    };
    
    window.addEventListener('resize', updateCanvasSize);
    updateCanvasSize(); // Initial sizing

    const onScroll = () => {
      const rect = wrapper.getBoundingClientRect();
      // rect.top is 0 when wrapper hits top of viewport
      // rect.bottom is window.innerHeight when wrapper's bottom hits bottom of viewport
      const scrollTop = -rect.top;
      const maxScroll = rect.height - window.innerHeight;

      // Clamp progress between 0 and 1
      const progress = Math.max(0, Math.min(1, scrollTop / maxScroll));
      setScrollProgress(progress);

      const frameIndex = Math.floor(progress * (FRAME_COUNT - 1));
      requestAnimationFrame(() => renderFrame(frameIndex));
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    // Initial render
    onScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', updateCanvasSize);
    };
  }, [images, scrollProgress]);

  // UI state derived from scroll progress
  // Show intro text early (0 - 0.2)
  const showIntro = scrollProgress < 0.25;
  
  // Show middle notes text (0.4 - 0.6)
  const showMiddle = scrollProgress > 0.35 && scrollProgress < 0.65;
  
  // Show CTA at the end (> 0.8)
  const showEnd = scrollProgress > 0.75;

  return (
    <Wrapper ref={wrapperRef}>
      <StickyContainer>
        <StyledCanvas ref={canvasRef} />
        
        <Overlay>
          <Title visible={showIntro}>The Extract</Title>
          <Subtitle visible={showIntro}>Discover the essence of Sedef Anatolia.</Subtitle>

          <Title visible={showMiddle}>Top Notes</Title>
          <Subtitle visible={showMiddle}>Bergamot, Rose, and rare Oud.</Subtitle>

          <Title visible={showEnd}>A Symphony of Senses</Title>
          <Subtitle visible={showEnd}>Experience the ultimate luxury.</Subtitle>
          <CtaButton visible={showEnd}>Explore Fragrances</CtaButton>
        </Overlay>
      </StickyContainer>
    </Wrapper>
  );
}
