import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Box,
  Container,
  TextField,
  Button,
  Typography,
  Paper,
  IconButton,
  InputAdornment,
  Link,
  Avatar,
  Fade,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  ArrowBack,
  AccountCircle,
} from '@mui/icons-material';
import { styled } from '@mui/material/styles';

const LoginContainer = styled(Box)(({ theme }) => ({
  minHeight: '100vh',
  display: 'flex',
  flexDirection: 'column',
  background: `linear-gradient(135deg, ${theme.palette.primary.light} 0%, ${theme.palette.primary.main} 100%)`,
}));

const ContentBox = styled(Container)(({ theme }) => ({
  flex: 1,
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'center',
  padding: theme.spacing(3),
  paddingTop: theme.spacing(8),
  paddingBottom: theme.spacing(8),
}));

const LoginPaper = styled(Paper)(({ theme }) => ({
  padding: theme.spacing(4),
  borderRadius: theme.spacing(3),
  boxShadow: '0 8px 32px rgba(0,0,0,0.12)',
  background: '#ffffff',
}));

const LogoAvatar = styled(Avatar)(({ theme }) => ({
  width: 80,
  height: 80,
  margin: '0 auto',
  marginBottom: theme.spacing(2),
  background: `linear-gradient(135deg, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
  fontSize: '2rem',
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    borderRadius: theme.spacing(1.5),
    '&:hover fieldset': {
      borderColor: theme.palette.primary.main,
    },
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

const Login = () => {
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [show, setShow] = useState(false);
  const navigate = useNavigate();
  const { module } = useParams();

  React.useEffect(() => {
    setShow(true);
  }, []);

  const moduleConfig = {
    family: {
      name: 'Família',
      icon: '👨‍👩‍👧‍👦',
    },
    education: {
      name: 'Educação',
      icon: '📚',
    },
    professional: {
      name: 'Profissionais',
      icon: '🩺',
    },
  };

  const currentModule = moduleConfig[module] || moduleConfig.family;

  const handleLogin = (e) => {
    e.preventDefault();
    if (credentials.email && credentials.password) {
      localStorage.setItem('userModule', module);
      localStorage.setItem('isAuthenticated', 'true');
      navigate(`/${module}/dashboard`);
    }
  };

  const handleInputChange = (field, value) => {
    setCredentials((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <LoginContainer>
      {/* Header */}
      <Box
        sx={{
          p: 2,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
        }}
      >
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
        <Box sx={{ width: 40 }} />
      </Box>

      {/* Content */}
      <ContentBox maxWidth="sm">
        <Fade in={show} timeout={600}>
          <LoginPaper elevation={0}>
            {/* Logo/Icon */}
            <LogoAvatar>
              <AccountCircle sx={{ fontSize: '3rem' }} />
            </LogoAvatar>

            {/* Title */}
            <Typography
              variant="h5"
              component="h1"
              align="center"
              gutterBottom
              sx={{
                fontWeight: 700,
                color: 'text.primary',
                mb: 1,
              }}
            >
              Bem-vindo
            </Typography>
            <Typography
              variant="body2"
              align="center"
              color="text.secondary"
              sx={{ mb: 4 }}
            >
              {currentModule.icon} {currentModule.name}
            </Typography>

            {/* Form */}
            <Box component="form" onSubmit={handleLogin}>
              <StyledTextField
                fullWidth
                label="Email ou Login"
                type="text"
                value={credentials.email}
                onChange={(e) => handleInputChange('email', e.target.value)}
                margin="normal"
                variant="outlined"
                autoComplete="email"
                autoFocus
                required
                inputProps={{
                  'aria-label': 'Email ou Login',
                }}
              />

              <StyledTextField
                fullWidth
                label="Senha"
                type={showPassword ? 'text' : 'password'}
                value={credentials.password}
                onChange={(e) => handleInputChange('password', e.target.value)}
                margin="normal"
                variant="outlined"
                autoComplete="current-password"
                required
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        aria-label={
                          showPassword ? 'Ocultar senha' : 'Mostrar senha'
                        }
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                inputProps={{
                  'aria-label': 'Senha',
                }}
              />

              <Box sx={{ textAlign: 'right', mt: 1, mb: 3 }}>
                <Link
                  href="#"
                  variant="body2"
                  sx={{
                    color: 'primary.main',
                    textDecoration: 'none',
                    fontWeight: 500,
                    '&:hover': {
                      textDecoration: 'underline',
                    },
                  }}
                  onClick={(e) => e.preventDefault()}
                >
                  Esqueci minha senha
                </Link>
              </Box>

              <StyledButton
                fullWidth
                type="submit"
                variant="contained"
                color="primary"
                size="large"
                disabled={!credentials.email || !credentials.password}
              >
                Entrar
              </StyledButton>

              <Box sx={{ textAlign: 'center', mt: 3 }}>
                <Typography variant="body2" color="text.secondary">
                  Não tem uma conta?{' '}
                  <Link
                    href="#"
                    sx={{
                      color: 'primary.main',
                      textDecoration: 'none',
                      fontWeight: 600,
                      '&:hover': {
                        textDecoration: 'underline',
                      },
                    }}
                    onClick={(e) => e.preventDefault()}
                  >
                    Cadastre-se
                  </Link>
                </Typography>
              </Box>
            </Box>
          </LoginPaper>
        </Fade>
      </ContentBox>
    </LoginContainer>
  );
};

export default Login;