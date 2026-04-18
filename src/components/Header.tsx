import React, { useState } from 'react';
import { styled } from '../../stitches.config';
import { Menu, ShoppingBag, Heart, User, X } from 'lucide-react';
import Link from 'next/link';

const HeaderWrapper = styled('header', {
  position: 'fixed',
  top: 0,
  left: 0,
  width: '100vw',
  zIndex: 100,
  backgroundColor: 'rgba(36, 12, 16, 0.8)',
  backdropFilter: 'blur(24px)',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '0 1.5rem',
  height: '4rem',
  transition: 'all 0.3s',
});

const HeaderLeft = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '1rem',
});

const HeaderRight = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '0.5rem',
  '@md': {
    gap: '1.5rem',
  }
});

const IconButton = styled('button', {
  color: '$primary',
  background: 'none',
  border: 'none',
  cursor: 'pointer',
  transition: 'all 0.3s',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '0.5rem',
  '&:hover': {
    color: 'white',
    transform: 'scale(1.1)',
  },
  variants: {
    active: {
      true: {
        color: '$primary',
        '& svg': {
          fill: '$primary',
        }
      }
    }
  }
});

const LogoText = styled('div', {
  fontSize: '1rem',
  fontFamily: '$heading',
  fontStyle: 'italic',
  letterSpacing: '0.2em',
  color: '$primary',
  textAlign: 'center',
  cursor: 'pointer',
  '@md': {
    fontSize: '1.125rem',
  }
});

const DesktopNav = styled('nav', {
  display: 'none',
  gap: '2rem',
  fontSize: '0.625rem',
  textTransform: 'uppercase',
  letterSpacing: '0.2em',
  fontFamily: '$body',
  '@md': {
    display: 'flex',
  }
});

const NavLink = styled('span', {
  color: '$primary',
  textDecoration: 'none',
  transition: 'color 0.3s',
  cursor: 'pointer',
  '&:hover': {
    color: 'white',
  },
  variants: {
    muted: {
      true: {
        color: 'rgba(233, 195, 73, 0.7)',
      }
    }
  }
});

const AuthModal = styled('div', {
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: '$surface',
  padding: '2.5rem',
  borderRadius: '0.5rem',
  border: '1px solid $primary',
  boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)',
  zIndex: 1000,
  width: '90%',
  maxWidth: '400px',
  display: 'flex',
  flexDirection: 'column',
  gap: '1.5rem',
});

const ModalClose = styled('button', {
  position: 'absolute',
  top: '1rem',
  right: '1rem',
  color: '$onSurfaceVariant',
  cursor: 'pointer',
  '&:hover': {
    color: '$primary',
  }
});

const Input = styled('input', {
  width: '100%',
  padding: '1rem',
  backgroundColor: 'transparent',
  border: '1px solid $outlineVariant',
  color: '$onSurface',
  fontFamily: '$body',
  borderRadius: '0.25rem',
  outline: 'none',
  '&:focus': {
    borderColor: '$primary',
  }
});

const ModalButton = styled('button', {
  padding: '1rem',
  backgroundColor: '$primary',
  color: '#3c2f00',
  fontWeight: 'bold',
  borderRadius: '0.25rem',
  textTransform: 'uppercase',
  letterSpacing: '0.1em',
  cursor: 'pointer',
  '&:hover': {
    filter: 'brightness(1.1)',
  }
});

const Overlay = styled('div', {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.7)',
  backdropFilter: 'blur(4px)',
  zIndex: 999,
});

export default function Header() {
  const [inWishlist, setInWishlist] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    alert(`Magic link sent to: ${email}`);
    setShowModal(false);
  };

  return (
    <>
      <HeaderWrapper>
        <HeaderLeft>
          <IconButton>
            <Menu size={24} />
          </IconButton>
        </HeaderLeft>

        <Link href="/" passHref>
          <LogoText>SEDEF ANATOLIA</LogoText>
        </Link>

        <HeaderRight>
          <DesktopNav>
            <Link href="/collection" passHref>
              <NavLink>Collections</NavLink>
            </Link>
            <Link href="/journal" passHref>
              <NavLink>Journal</NavLink>
            </Link>
            <Link href="/bespoke" passHref>
              <NavLink>The Atelier</NavLink>
            </Link>
          </DesktopNav>
          
          <IconButton active={inWishlist} onClick={() => setInWishlist(!inWishlist)}>
            <Heart size={20} />
          </IconButton>
          
          <IconButton onClick={() => setShowModal(true)}>
            <User size={20} />
          </IconButton>

          <IconButton>
            <ShoppingBag size={20} />
          </IconButton>
        </HeaderRight>
      </HeaderWrapper>

      {showModal && (
        <>
          <Overlay onClick={() => setShowModal(false)} />
          <AuthModal>
            <ModalClose onClick={() => setShowModal(false)}>
              <X size={20} />
            </ModalClose>
            <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--colors-primary)', fontStyle: 'italic', margin: 0 }}>
              Enter the Atelier
            </h2>
            <p style={{ fontSize: '14px', color: 'var(--colors-onSurfaceVariant)', fontWeight: 300, margin: 0 }}>
              Sign in to access your curated Sedef Anatolia collection.
            </p>
            <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
              <Input 
                type="email" 
                placeholder="Email address" 
                required 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <ModalButton type="submit">Send Magic Link</ModalButton>
            </form>
          </AuthModal>
        </>
      )}
    </>
  );
}
