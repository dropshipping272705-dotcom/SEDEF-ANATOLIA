import React from 'react';
import { styled } from '../../stitches.config';
import { motion } from 'framer-motion';

const Section = styled('section', {
  padding: '8rem 1.5rem',
  backgroundColor: '$surfaceLowest',
  display: 'flex',
  flexDirection: 'column',
  gap: '4rem',
  '@md': {
    flexDirection: 'row',
    alignItems: 'center',
    padding: '10rem 4rem',
  },
});

const ImageSide = styled('div', {
  flex: 1,
  position: 'relative',
});

const ImageFrame = styled('div', {
  position: 'relative',
  aspectRatio: '1 / 1.2',
  overflow: 'hidden',
  borderRadius: '0.25rem',
  boxShadow: '0 50px 100px -20px rgba(0,0,0,0.5)',
});

const Image = styled('img', {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  filter: 'sepia(0.3) brightness(0.8)',
});

const TextSide = styled('div', {
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  gap: '2rem',
});

const Subtitle = styled('span', {
  color: '$primary',
  fontFamily: '$body',
  fontSize: '0.75rem',
  textTransform: 'uppercase',
  letterSpacing: '0.3em',
});

const Title = styled('h2', {
  fontSize: '2.5rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  color: '$onSurface',
  lineHeight: 1.1,
  '@md': {
    fontSize: '4rem',
  },
});

const Paragraph = styled('p', {
  color: '$onSurfaceVariant',
  fontSize: '1.125rem',
  lineHeight: 1.8,
  fontWeight: 300,
  fontFamily: '$body',
});

export default function AboutSection() {
  return (
    <Section>
      <ImageSide>
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <ImageFrame>
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuB-wWJF4dRlZ7PVVW4aE7ffslZ0fs2KB5kmx4O4T8O5zF2n8m9q1SKqYFmPqrXdPiL_0PlT2N7yX7tCWKPYx2oZFlykS-1MAKSCXblLxGtjdQy1S8a-PMrJlBiisF2kkCG5PJbIsa4q3CNzM4RegtE3FvmDhJKIVi_70kZ8RYNIf-wqxPkXQJ4-bGkHwoYyYSViWv5fm_P4PgtwVVTEjk_u4pq-SO1nSD_-DeOqM4rp3JHIzvtTjbUuXQxneGGpG7pJUEPd-7Fbhg" 
              alt="Alchemical Process" 
            />
          </ImageFrame>
        </motion.div>
      </ImageSide>

      <TextSide>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <Subtitle>The Heritage</Subtitle>
          <Title>Masters of the <br />Unseen Atmosphere</Title>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <Paragraph>
            Sedef Anatolia was born from a desire to capture the ephemeral. Our perfumes are not merely scents, but narratives distilled into glass. We work with rare resins, midnight-blooming jasmine, and ancient oils to create an olfactory experience that resonates with the nocturnal soul.
          </Paragraph>
        </motion.div>
      </TextSide>
    </Section>
  );
}
