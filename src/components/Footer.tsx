import React from 'react';
import { styled } from '../../stitches.config';
import { Globe, Camera, Mail } from 'lucide-react';

const FooterWrapper = styled('footer', {
  backgroundColor: '$surfaceLowest',
  padding: '5rem 1.5rem',
  borderTop: '1px solid rgba(88, 65, 65, 0.1)',
  '@md': {
    padding: '5rem 4rem',
  },
});

const Grid = styled('div', {
  display: 'grid',
  gridTemplateColumns: '1fr',
  gap: '3rem',
  '@md': {
    gridTemplateColumns: 'repeat(4, 1fr)',
  },
});

const BrandColumn = styled('div', {
  '@md': {
    gridColumn: 'span 2',
  },
});

const BrandName = styled('div', {
  fontSize: '1.5rem',
  fontFamily: '$serif',
  fontStyle: 'italic',
  letterSpacing: '0.2em',
  color: '$primary',
  marginBottom: '2rem',
});

const SubscribeBox = styled('div', {
  maxWidth: '20rem',
});

const SubscribeLabel = styled('p', {
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: '$onSurfaceVariant',
  marginBottom: '1rem',
});

const InputWrapper = styled('div', {
  position: 'relative',
});

const Input = styled('input', {
  width: '100%',
  backgroundColor: 'transparent',
  border: 'none',
  borderBottom: '1px solid rgba(88, 65, 65, 0.3)',
  padding: '0.75rem 0',
  color: '$onSurface',
  fontSize: '0.875rem',
  fontWeight: 300,
  '&:focus': {
    outline: 'none',
    borderColor: '$primary',
  },
  '&::placeholder': {
    color: '$onSurfaceVariant',
    opacity: 0.5,
  }
});

const SubscribeBtn = styled('button', {
  position: 'absolute',
  right: 0,
  top: '50%',
  transform: 'translateY(-50%)',
  color: '$primary',
  fontFamily: '$sans',
  fontSize: '0.625rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
});

const LinkColumn = styled('div', {
});

const ColumnTitle = styled('h5', {
  fontSize: '0.75rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  color: '$onSurface',
  marginBottom: '1.5rem',
});

const LinkList = styled('ul', {
  listStyle: 'none',
  padding: 0,
  margin: 0,
  display: 'flex',
  flexDirection: 'column',
  gap: '1rem',
});

const FooterLink = styled('a', {
  fontSize: '0.875rem',
  color: '$onSurfaceVariant',
  fontWeight: 300,
  textDecoration: 'none',
  transition: 'color 0.3s',
  '&:hover': {
    color: '$primary',
  }
});

const BottomRow = styled('div', {
  marginTop: '5rem',
  paddingTop: '2rem',
  borderTop: '1px solid rgba(88, 65, 65, 0.1)',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  gap: '1.5rem',
  '@md': {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});

const Copyright = styled('p', {
  fontSize: '0.625rem',
  fontFamily: '$sans',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  color: 'rgba(224, 191, 191, 0.5)', // on-surface-variant 50%
});

const Socials = styled('div', {
  display: 'flex',
  gap: '2rem',
});

const SocialIcon = styled('a', {
  color: 'rgba(224, 191, 191, 0.5)',
  transition: 'color 0.3s',
  '&:hover': {
    color: '$primary',
  }
});

export default function Footer() {
  return (
    <FooterWrapper>
      <Grid>
        <BrandColumn>
          <BrandName>SEDEF ANATOLIA</BrandName>
          <SubscribeBox>
            <SubscribeLabel>Join the inner circle</SubscribeLabel>
            <InputWrapper>
              <Input type="email" placeholder="Email Address" />
              <SubscribeBtn>Subscribe</SubscribeBtn>
            </InputWrapper>
          </SubscribeBox>
        </BrandColumn>

        <LinkColumn>
          <ColumnTitle>Concierge</ColumnTitle>
          <LinkList>
            <li><FooterLink href="#">Shipping &amp; Returns</FooterLink></li>
            <li><FooterLink href="#">Fragrance Finder</FooterLink></li>
            <li><FooterLink href="#">Bespoke Services</FooterLink></li>
            <li><FooterLink href="#">Stockists</FooterLink></li>
          </LinkList>
        </LinkColumn>

        <LinkColumn>
          <ColumnTitle>Legal</ColumnTitle>
          <LinkList>
            <li><FooterLink href="#">Privacy Policy</FooterLink></li>
            <li><FooterLink href="#">Terms of Service</FooterLink></li>
            <li><FooterLink href="#">Accessibility</FooterLink></li>
            <li><FooterLink href="#">Cookies</FooterLink></li>
          </LinkList>
        </LinkColumn>
      </Grid>

      <BottomRow>
        <Copyright>© 2024 Sedef Anatolia. All rights reserved.</Copyright>
        <Socials>
          <SocialIcon href="#"><Globe size={18} /></SocialIcon>
          <SocialIcon href="#"><Camera size={18} /></SocialIcon>
          <SocialIcon href="#"><Mail size={18} /></SocialIcon>
        </Socials>
      </BottomRow>
    </FooterWrapper>
  );
}
