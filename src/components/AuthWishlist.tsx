import React, { useState } from 'react';
import { styled } from '../../stitches.config';
import { Heart, User } from 'lucide-react';

const Container = styled('div', {
  display: 'flex',
  alignItems: 'center',
  gap: '$4',
  position: 'fixed',
  top: '$4',
  right: '$6',
  zIndex: 100,
});

const IconButton = styled('button', {
  color: '$textCream',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  padding: '$2',
  transition: 'color 0.2s ease, transform 0.2s ease',
  '&:hover': {
    color: '$goldAccent',
    transform: 'scale(1.1)',
  },
  svg: {
    width: 24,
    height: 24,
  },
  variants: {
    active: {
      true: {
        color: '$goldAccent',
        svg: {
          fill: '$goldAccent',
        }
      }
    }
  }
});

const AuthModal = styled('div', {
  position: 'fixed',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  backgroundColor: '$maroon800',
  padding: '$6',
  borderRadius: '$2',
  border: '1px solid $goldAccent',
  boxShadow: '0 10px 30px rgba(0,0,0,0.8)',
  zIndex: 200,
  minWidth: '300px',
  display: 'flex',
  flexDirection: 'column',
  gap: '$4',
});

const Input = styled('input', {
  width: '100%',
  padding: '$3',
  backgroundColor: 'transparent',
  border: '1px solid $goldAccent',
  color: '$textCream',
  fontFamily: '$body',
  borderRadius: '$1',
  outline: 'none',
  '&::placeholder': {
    color: '$textMuted',
  },
  '&:focus': {
    borderColor: '$goldLight',
  }
});

const ModalButton = styled('button', {
  padding: '$3',
  backgroundColor: '$goldAccent',
  color: '$maroon900',
  fontWeight: 'bold',
  borderRadius: '$1',
  textTransform: 'uppercase',
  '&:hover': {
    backgroundColor: '$goldLight',
  }
});

const CloseButton = styled('button', {
  position: 'absolute',
  top: '$2',
  right: '$2',
  color: '$textMuted',
  padding: '$1',
  '&:hover': {
    color: '$textCream',
  }
});

export default function AuthWishlist() {
  const [inWishlist, setInWishlist] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [email, setEmail] = useState('');

  const toggleWishlist = () => {
    // Supabase wishlist logic will go here
    setInWishlist(!inWishlist);
  };

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    // Supabase auth logic placeholder
    alert(`Magic link would be sent to: ${email}`);
    setShowModal(false);
  };

  return (
    <>
      <Container>
        <IconButton active={inWishlist} onClick={toggleWishlist} aria-label="Toggle Wishlist">
          <Heart />
        </IconButton>
        <IconButton onClick={() => setShowModal(true)} aria-label="Login">
          <User />
        </IconButton>
      </Container>

      {showModal && (
        <AuthModal>
          <CloseButton onClick={() => setShowModal(false)}>✕</CloseButton>
          <h2 style={{ fontFamily: 'var(--font-serif)', color: 'var(--colors-goldAccent)', marginBottom: '8px' }}>
            Enter the Atelier
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--colors-textMuted)' }}>
            Sign in to access your curated Sedef Anatolia collection.
          </p>
          <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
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
      )}
    </>
  );
}
