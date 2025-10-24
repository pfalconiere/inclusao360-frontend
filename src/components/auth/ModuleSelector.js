import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Container,
  Typography,
  Card,
  CardActionArea,
  CardContent,
  IconButton,
  Fade,
  Grid,
  Avatar,
} from '@mui/material';
import { ArrowBack, FamilyRestroom, School, MedicalServices } from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const ModuleContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  background: `linear-gradient(180deg, ${theme.palette.primary.light} 0%, #ffffff 40%)`,
}));

const HeaderBox = styled(Box)(({ theme }) => ({
  padding: theme.spacing(2),
  display: 'flex',
  alignItems: 'center',
  gap: theme.spacing(2),
}));

const ContentBox = styled(Container)(({ theme }) => ({
  paddingTop: theme.spacing(4),
  paddingBottom: theme.spacing(8),
}));

const ModuleCard = styled(Card)(({ theme, modulecolor }) => ({
  borderRadius: theme.spacing(3),
  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  height: '100%',
  transition: 'all 0.3s ease',
  border: `2px solid transparent`,
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 32px rgba(0,0,0,0.15)',
    borderColor: modulecolor,
  },
}));

const ModuleAvatar = styled(Avatar)(({ modulecolor }) => ({
  width: 80,
  height: 80,
  margin: '0 auto',
  marginBottom: 16,
  background: `linear-gradient(135deg, ${modulecolor}, ${modulecolor}dd)`,
  fontSize: '2.5rem',
}));

const ModuleSelector = () => {
  const navigate = useNavigate();
  const [show, setShow] = React.useState(false);

  React.useEffect(() => {
    setShow(true);
  }, []);

  const modules = [
    {
      id: 'family',
      name: 'Família',
      icon: <FamilyRestroom sx={{ fontSize: 48 }} />,
      emoji: '👨‍👩‍👧‍👦',
      description: 'Área destinada aos familiares',
      path: '/family/login',
      color: '#E91E63',
    },
    {
      id: 'education',
      name: 'Educação',
      icon: <School sx={{ fontSize: 48 }} />,
      emoji: '📚',
      description: 'Área de educadores e instituições',
      path: '/education/login',
      color: '#4CAF50',
    },
    {
      id: 'professional',
      name: 'Profissionais',
      icon: <MedicalServices sx={{ fontSize: 48 }} />,
      emoji: '🩺',
      description: 'Área de profissionais de saúde',
      path: '/professional/login',
      color: '#2196F3',
    },
  ];

  return (
    <ModuleContainer>
      {/* Header */}
      <HeaderBox>
        <IconButton
          onClick={() => navigate('/main')}
          sx={{
            color: 'white',
            '&:focus-visible': {
              outline: '3px solid #ffffff',
              outlineOffset: 2,
            },
          }}
          aria-label="Voltar"
        >
          <ArrowBack />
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
      </HeaderBox>

      {/* Content */}
      <ContentBox maxWidth="md">
        <Fade in={show} timeout={600}>
          <Box>
            {/* Title */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Typography
                variant="h4"
                component="h1"
                gutterBottom
                sx={{
                  fontWeight: 700,
                  color: 'text.primary',
                }}
              >
                Escolha um Módulo
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Selecione o módulo que deseja acessar
              </Typography>
            </Box>

            {/* Module Cards */}
            <Grid container spacing={3}>
              {modules.map((module, index) => (
                <Grid item xs={12} sm={6} md={4} key={module.id}>
                  <Fade in={show} timeout={600} style={{ transitionDelay: `${index * 100}ms` }}>
                    <ModuleCard modulecolor={module.color}>
                      <CardActionArea
                        onClick={() => navigate(module.path)}
                        sx={{
                          p: 3,
                          height: '100%',
                          minHeight: 240,
                          display: 'flex',
                          alignItems: 'center',
                        }}
                      >
                        <CardContent
                          sx={{
                            width: '100%',
                            textAlign: 'center',
                            p: 0,
                            '&:last-child': { pb: 0 },
                          }}
                        >
                          <ModuleAvatar modulecolor={module.color}>
                            {module.icon}
                          </ModuleAvatar>
                          <Typography
                            variant="h5"
                            component="h2"
                            gutterBottom
                            sx={{
                              fontWeight: 600,
                              color: 'text.primary',
                              mb: 1,
                            }}
                          >
                            {module.name}
                          </Typography>
                          <Typography
                            variant="body2"
                            color="text.secondary"
                            sx={{ mb: 2 }}
                          >
                            {module.description}
                          </Typography>
                          <Typography
                            variant="h3"
                            sx={{ fontSize: '2rem' }}
                          >
                            {module.emoji}
                          </Typography>
                        </CardContent>
                      </CardActionArea>
                    </ModuleCard>
                  </Fade>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Fade>
      </ContentBox>
    </ModuleContainer>
  );
};

export default ModuleSelector;