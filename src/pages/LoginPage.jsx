import React, { useState } from 'react';
import {
  Container,
  TextField,
  Button,
  Box,
  Typography,
  Card,
  CardContent,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../redux/slices/authSlice';

const LoginPage = () => {
  const [credentials, setCredentials] = useState({
    email: 'aratrika@example.com',
    password: 'password',
    role: 'team-lead',
  });
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogin = () => {
    if (credentials.email && credentials.password) {
      const user = {
        id: '1',
        name: 'Aratrika',
        email: credentials.email,
        role: credentials.role,
        avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=aratrika',
      };
      dispatch(loginSuccess(user));
      navigate('/');
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundColor: '#f3f4f6',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
      }}
    >
      <Container maxWidth="sm">
        <Card
          sx={{
            borderRadius: '8px',
            boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
          }}
        >
          <Box
            sx={{
              backgroundColor: '#3b82f6',
              padding: '30px 20px',
              color: 'white',
              textAlign: 'center',
            }}
          >
            <Typography variant="h5" sx={{ fontWeight: 'bold', mb: 1 }}>
              TeamDash
            </Typography>
            <Typography variant="body2" sx={{ opacity: 0.9 }}>
              Team Management
            </Typography>
          </Box>

          <CardContent sx={{ p: 3 }}>
            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={credentials.email}
                onChange={(e) =>
                  setCredentials({ ...credentials, email: e.target.value })
                }
                variant="outlined"
                size="small"
                placeholder="aratrika@example.com"
              />
            </Box>

            <Box sx={{ mb: 2 }}>
              <TextField
                fullWidth
                label="Password"
                type="password"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                variant="outlined"
                margin="normal"
                placeholder="password"
              />
            </Box>

            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                select
                label="Login As"
                value={credentials.role}
                onChange={(e) =>
                  setCredentials({ ...credentials, role: e.target.value })
                }
                variant="outlined"
                size="small"
                SelectProps={{
                  native: true,
                }}
              >
                <option value="team-lead">Team Lead</option>
                <option value="team-member">Team Member</option>
              </TextField>
            </Box>

            <Button
              fullWidth
              variant="contained"
              size="medium"
              onClick={handleLogin}
              sx={{
                backgroundColor: '#3b82f6',
                borderRadius: '6px',
                py: 1,
                fontSize: '14px',
                '&:hover': {
                  backgroundColor: '#2563eb',
                },
              }}
            >
              Login
            </Button>

            <Box sx={{ mt: 2, p: 2, background: '#f3f4f6', borderRadius: '6px' }}>
              <Typography variant="caption" sx={{ color: '#4b5563' }}>
                <strong>Demo:</strong>
                <br />
                Email: aratrika@example.com
                <br />
                Password: password
              </Typography>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
};

export default LoginPage;
