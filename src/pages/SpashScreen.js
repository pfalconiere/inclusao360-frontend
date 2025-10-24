import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Box, Typography, Fade } from '@mui/material';
import { styled } from '@mui/material/styles';

const SplashContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  background: `linear-gradient(135deg, ${theme.palette.primary.dark} 0%, ${theme.palette.primary.main} 50%, ${theme.palette.primary.light} 100%)`,
  position: 'relative',
  overflow: 'hidden',
}));

const LogoText = styled(Typography)(({ theme }) => ({
  fontSize: '3rem',
  fontWeight: 700,
  color: '#ffffff',
  textAlign: 'center',
  letterSpacing: '0.05em',
  textShadow: '0 4px 12px rgba(0,0,0,0.2)',
  [theme.breakpoints.up('md')]: {
    fontSize: '4rem',
  },
}));

const SubText = styled(Typography)(({ theme }) => ({
  fontSize: '1.125rem',
  fontWeight: 400,
  color: 'rgba(255,255,255,0.9)',
  textAlign: 'center',
  marginTop: theme.spacing(2),
  letterSpacing: '0.1em',
}));

const AnimatedCircle = styled(Box)(({ delay }) => ({
  position: 'absolute',
  borderRadius: '50%',
  background: 'rgba(255,255,255,0.1)',
  animation: `pulse 3s ease-in-out ${delay}s infinite`,
  '@keyframes pulse': {
    '0%, 100%': {
      transform: 'scale(1)',
      opacity: 0.3,
    },
    '50%': {
      transform: 'scale(1.1)',
      opacity: 0.1,
    },
  },
}));

const SplashScreen = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(false);

  useEffect(() => {
    setShow(true);
    const timer = setTimeout(() => {
      navigate('/main');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <SplashContainer data-testid="splash-screen">
      {/* Background animated circles */}
      <AnimatedCircle
        delay={0}
        sx={{
          width: 200,
          height: 200,
          top: '10%',
          left: '10%',
        }}
      />
      <AnimatedCircle
        delay={1}
        sx={{
          width: 300,
          height: 300,
          bottom: '15%',
          right: '15%',
        }}
      />
      <AnimatedCircle
        delay={0.5}
        sx={{
          width: 150,
          height: 150,
          top: '60%',
          left: '70%',
        }}
      />

      {/* Logo content */}
      <Fade in={show} timeout={1000}>
        <Box sx={{ position: 'relative', zIndex: 1, px: 3 }}>
          <LogoText
            variant="h1"
            component="h1"
            data-testid="splash-title"
            aria-label="Inclusão 360"
          >
            INCLUSÃO 360
          </LogoText>
          <SubText variant="subtitle1">
            Conectando Vidas
          </SubText>
        </Box>
      </Fade>
    </SplashContainer>
  );
};

export default SplashScreen;