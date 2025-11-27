import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Avatar,
  Menu,
  MenuItem,
  Box,
  Chip,
} from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { logout, switchRole } from '../redux/slices/authSlice';
import { useNavigate } from 'react-router-dom';
import LogoutIcon from '@mui/icons-material/Logout';
import SwitchAccountIcon from '@mui/icons-material/SwitchAccount';

const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { user } = useSelector((state) => state.auth);
  const [anchorEl, setAnchorEl] = React.useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
    handleMenuClose();
  };

  const handleSwitchRole = () => {
    const newRole = user.role === 'team-lead' ? 'team-member' : 'team-lead';
    dispatch(switchRole(newRole));
    handleMenuClose();
  };

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: '#ffffff',
        color: '#000',
        boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
      }}
    >
      <Toolbar>
        <Typography
          variant="h6"
          component="div"
          sx={{
            flexGrow: 1,
            fontWeight: 'bold',
            color: '#3b82f6',
          }}
          onClick={() => navigate('/')}
        >
          TeamDash
        </Typography>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Chip
            label={user.role === 'team-lead' ? 'Lead' : 'Member'}
            size="small"
            sx={{ backgroundColor: '#e5e7eb', color: '#000' }}
          />
          <Avatar
            alt={user.name}
            src={user.avatar}
            onClick={handleMenuOpen}
            sx={{
              cursor: 'pointer',
              width: 36,
              height: 36,
            }}
          />
        </Box>

        <Menu
          anchorEl={anchorEl}
          open={Boolean(anchorEl)}
          onClose={handleMenuClose}
          PaperProps={{
            sx: {
              mt: 1,
              boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
            },
          }}
        >
          <MenuItem disabled>
            <Typography variant="body2" sx={{ fontWeight: 'bold' }}>
              {user.name}
            </Typography>
          </MenuItem>
          <MenuItem disabled>
            <Typography variant="caption">{user.email}</Typography>
          </MenuItem>
          <MenuItem onClick={handleSwitchRole}>
            <SwitchAccountIcon sx={{ mr: 1 }} />
            Switch Role
          </MenuItem>
          <MenuItem onClick={handleLogout}>
            <LogoutIcon sx={{ mr: 1 }} />
            Logout
          </MenuItem>
        </Menu>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
