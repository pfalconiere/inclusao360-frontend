import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  Avatar,
  Fade,
  IconButton,
  Grid,
  Card,
  CardContent,
  CardActionArea,
} from '@mui/material';
import {
  Person,
  CalendarMonth,
  Notifications,
  Settings,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const MainContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `linear-gradient(180deg, ${theme.palette.primary.light} 0%, #ffffff 40%)`,
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  background: 'transparent',
}));

const ContentBox = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(8),
}));

const WelcomePaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(3),
  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
  marginBottom: theme.spacing(3),
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1.5),
    background: '#ffffff',
  },
}));

const StyledButton = styled(Button)(({ theme }) => ({
  borderRadius: theme.spacing(1.5),
  padding: theme.spacing(1.5),
  fontSize: '1rem',
  fontWeight: 600,
  textTransform: 'none',
  boxShadow: '0 4px 12px rgba(123, 31, 162, 0.3)',
  '&:hover': {
    boxShadow: '0 6px 16px rgba(123, 31, 162, 0.4)',
  },
}));

const QuickAccessCard = styled(Card)(({ theme }) => ({
  borderRadius: theme.spacing(2),
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  height: '100%',
  transition: 'transform 0.2s, box-shadow 0.2s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
  },
}));

const MainPage = () => {
  const [neurodivergentId, setNeurodivergentId] = useState('');
  const [show, setShow] = useState(false);
  const navigate = useNavigate();

  React.useEffect(() => {
    setShow(true);
  }, []);

  const handleEnter = () => {
    if (neurodivergentId.trim()) {
      localStorage.setItem('neurodivergentId', neurodivergentId);
      navigate('/modules');
    }
  };

  const quickActions = [
    {
      icon: <CalendarMonth sx={{ fontSize: 40 }} />,
      title: 'Calendário',
      subtitle: 'Ver agenda',
      color: '#7B1FA2',
      onClick: () => console.log('Calendário'),
    },
    {
      icon: <Person sx={{ fontSize: 40 }} />,
      title: 'Perfil',
      subtitle: 'Meus dados',
      color: '#1976D2',
      onClick: () => console.log('Perfil'),
    },
  ];

  return (
    <MainContainer data-testid="main-page">
      {/* Header */}
      <HeaderBox>
        <IconButton
          sx={{
            color: 'white',
            '&:focus-visible': {
              outline: '3px solid #ffffff',
              outlineOffset: 2,
            },
          }}
          aria-label="Notificações"
        >
          <Notifications />
        </IconButton>
        <Typography
          variant="h6"
          sx={{
            color: 'white',
            fontWeight: 700,
            letterSpacing: '0.05em',
          }}
        >
          INCLUSÃO 360
        </Typography>
        <IconButton
          sx={{
            color: 'white',
            '&:focus-visible': {
              outline: '3px solid #ffffff',
              outlineOffset: 2,
            },
          }}
          aria-label="Configurações"
        >
          <Settings />
        </IconButton>
      </HeaderBox>

      {/* Content */}
      <ContentBox maxWidth="sm">
        <Fade in={show} timeout={600}>
          <Box>
            {/* Welcome Section */}
            <WelcomePaper elevation={0}>
              <Box sx={{ textAlign: 'center', mb: 3 }}>
                <Avatar
                  sx={{
                    width: 80,
                    height: 80,
                    margin: '0 auto',
                    mb: 2,
                    background: (theme) =>
                      `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
                  }}
                >
                  <Person sx={{ fontSize: 48 }} />
                </Avatar>
                <Typography
                  variant="h5"
                  component="h1"
                  gutterBottom
                  sx={{ fontWeight: 700, color: 'text.primary' }}
                >
                  Bem-vindo!
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Digite seu ID para acessar o sistema
                </Typography>
              </Box>

              {/* ID Input */}
              <Box data-testid="main-page-form">
                <StyledTextField
                  fullWidth
                  label="ID Neurodivergente"
                  value={neurodivergentId}
                  onChange={(e) => setNeurodivergentId(e.target.value)}
                  placeholder="Digite o ID"
                  variant="outlined"
                  margin="normal"
                  autoFocus
                  inputProps={{
                    'aria-label': 'ID Neurodivergente',
                    'data-testid': 'main-page-id-input',
                  }}
                />

                <StyledButton
                  fullWidth
                  variant="contained"
                  color="primary"
                  size="large"
                  onClick={handleEnter}
                  disabled={!neurodivergentId.trim()}
                  sx={{ mt: 2 }}
                  data-testid="main-page-enter-button"
                >
                  Entrar
                </StyledButton>
              </Box>
            </WelcomePaper>

            {/* Quick Access */}
            <Typography
              variant="h6"
              sx={{
                fontWeight: 600,
                mb: 2,
                color: 'text.primary',
              }}
            >
              Acesso Rápido
            </Typography>
            <Grid container spacing={2} data-testid="main-page-calendar-section">
              {quickActions.map((action, index) => (
                <Grid item xs={6} key={index}>
                  <QuickAccessCard>
                    <CardActionArea
                      onClick={action.onClick}
                      sx={{ p: 2, height: '100%' }}
                    >
                      <CardContent
                        sx={{
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          textAlign: 'center',
                          p: 0,
                          '&:last-child': { pb: 0 },
                        }}
                      >
                        <Box
                          sx={{
                            color: action.color,
                            mb: 1,
                          }}
                          data-testid="main-page-calendar-icon"
                        >
                          {action.icon}
                        </Box>
                        <Typography
                          variant="subtitle2"
                          sx={{ fontWeight: 600, mb: 0.5 }}
                          data-testid="main-page-calendar-label"
                        >
                          {action.title}
                        </Typography>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                        >
                          {action.subtitle}
                        </Typography>
                      </CardContent>
                    </CardActionArea>
                  </QuickAccessCard>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Fade>
      </ContentBox>
    </MainContainer>
  );
};

export default MainPage;