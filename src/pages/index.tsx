import Head from 'next/head';
import Header from '../components/Header';
import OriginalHero from '../components/OriginalHero';
import BentoGallery from '../components/BentoGallery';
import EditorialSection from '../components/EditorialSection';
import DiscoveryChips from '../components/DiscoveryChips';
import AboutSection from '../components/AboutSection';
import Footer from '../components/Footer';
import { styled } from '../../stitches.config';
import { motion, AnimatePresence } from 'framer-motion';

const ContentWrapper = styled('main', {
  backgroundColor: '$background',
  paddingTop: '4rem', // height of fixed header
});

export default function Home() {
  return (
    <>
      <Head>
        <title>Sedef Anatolia | The Nocturnal Alchemist</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="description" content="Discover the alchemy of scent. Captured midnight in every bottle." />
      </Head>
      
      <Header />
      
      <ContentWrapper>
        <OriginalHero />
        
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <BentoGallery />
        </motion.div>

        <AboutSection />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <EditorialSection />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <DiscoveryChips />
        </motion.div>
      </ContentWrapper>
      
      <Footer />
    </>
  );
}

