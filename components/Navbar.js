// components/Navbar.js
import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  IconButton,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
  useTheme,
  Box,
  Divider,
  Chip,
  Fade,
  Menu,
  MenuItem,
} from '@mui/material';
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Home as HomeIcon,
  CloudUpload as UploadIcon,
  Dashboard as DashboardIcon,
  Analytics as FactorsIcon,
  AccountCircle as AccountIcon,
  PersonAdd as RegisterIcon,
  LockOpen as LoginIcon,
  Spa as SpaIcon,
} from '@mui/icons-material';

const Navbar = (props) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [anchorEl, setAnchorEl] = useState(null);
  const theme = useTheme();
  const router = useRouter();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  const isMenuOpen = Boolean(anchorEl);

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen);
  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleMenuClose = () => setAnchorEl(null);

  // All paths lowercase!
  const menuItems = [
    { text: 'Home', path: '/', icon: <HomeIcon /> },
    { text: 'Upload', path: '/upload', icon: <UploadIcon /> },
    { text: 'Dashboard', path: '/dashboard', icon: <DashboardIcon /> },
    { text: 'Factors', path: '/factors', icon: <FactorsIcon /> },
  ];

  const userMenuItems = [
    { text: 'Login', path: '/login', icon: <LoginIcon /> },
    { text: 'Register', path: '/register', icon: <RegisterIcon /> },
  ];

  const drawer = (
    <Box
      sx={{
        width: 280,
        height: '100%',
        background: 'linear-gradient(180deg, #1B5E20 0%, #2E7D32 100%)',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
      }}
      role="presentation"
    >
      <Box sx={{ p: 2, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <SpaIcon sx={{ mr: 1, fontSize: 28 }} />
          <Typography variant="h6" component="div">
            Carbon Frontend
          </Typography>
        </Box>
        <IconButton onClick={handleDrawerToggle} sx={{ color: 'white' }}>
          <CloseIcon />
        </IconButton>
      </Box>
      <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)' }} />
      <List sx={{ flexGrow: 1, p: 2 }}>
        {menuItems.map((item) => (
          <Link href={item.path} key={item.text} style={{ textDecoration: 'none' }}>
            <ListItem
              button
              selected={router.pathname === item.path}
              onClick={handleDrawerToggle}
              sx={{
                borderRadius: 2,
                mb: 1,
                transition: 'all 0.3s ease',
                '&.Mui-selected': {
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                  transform: 'translateX(5px)',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  },
                },
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  transform: 'translateX(5px)',
                },
              }}
            >
              <ListItemIcon sx={{ color: 'inherit', minWidth: 45 }}>{item.icon}</ListItemIcon>
              <ListItemText
                primary={item.text}
                primaryTypographyProps={{
                  fontWeight: router.pathname === item.path ? 600 : 400,
                }}
              />
              {router.pathname === item.path && (
                <Chip
                  label="Active"
                  size="small"
                  sx={{
                    height: 20,
                    fontSize: '0.7rem',
                    backgroundColor: 'rgba(255, 255, 255, 0.3)',
                    color: 'white',
                  }}
                />
              )}
            </ListItem>
          </Link>
        ))}
      </List>
      <Box sx={{ p: 2 }}>
        <Divider sx={{ borderColor: 'rgba(255,255,255,0.2)', mb: 2 }} />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Link href="/login" style={{ textDecoration: 'none' }}>
            <Button
              variant="outlined"
              fullWidth
              startIcon={<LoginIcon />}
              sx={{
                borderRadius: 2,
                color: 'white',
                borderColor: 'rgba(255, 255, 255, 0.3)',
                '&:hover': {
                  borderColor: 'white',
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                },
              }}
            >
              Login
            </Button>
          </Link>
          <Link href="/register" style={{ textDecoration: 'none' }}>
            <Button
              variant="contained"
              fullWidth
              startIcon={<RegisterIcon />}
              sx={{
                borderRadius: 2,
                backgroundColor: '#4CAF50',
                '&:hover': {
                  backgroundColor: '#43A047',
                },
              }}
            >
              Register
            </Button>
          </Link>
        </Box>
      </Box>
    </Box>
  );

  const renderMenu = (
    <Menu
      anchorEl={anchorEl}
      anchorOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      keepMounted
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      open={isMenuOpen}
      onClose={handleMenuClose}
      PaperProps={{
        sx: {
          mt: 4.5,
          background: 'linear-gradient(135deg, #2E7D32 0%, #1B5E20 100%)',
          color: 'white',
          borderRadius: 2,
          overflow: 'hidden',
        },
      }}
    >
      <Link href="/login" style={{ textDecoration: 'none', color: 'inherit' }}>
        <MenuItem
          onClick={handleMenuClose}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <ListItemIcon sx={{ color: 'inherit' }}>
            <LoginIcon />
          </ListItemIcon>
          <ListItemText>Login</ListItemText>
        </MenuItem>
      </Link>
      <Link href="/register" style={{ textDecoration: 'none', color: 'inherit' }}>
        <MenuItem
          onClick={handleMenuClose}
          sx={{
            '&:hover': {
              backgroundColor: 'rgba(255, 255, 255, 0.1)',
            },
          }}
        >
          <ListItemIcon sx={{ color: 'inherit' }}>
            <RegisterIcon />
          </ListItemIcon>
          <ListItemText>Register</ListItemText>
        </MenuItem>
      </Link>
    </Menu>
  );

  return (
    <>
      <AppBar
        position="sticky"
        sx={{
          background: 'linear-gradient(90deg, #1B5E20 0%, #2E7D32 100%)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          backdropFilter: 'blur(10px)',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
        }}
      >
        <Toolbar sx={{ justifyContent: 'space-between', px: { xs: 2, sm: 3, md: 4 } }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SpaIcon sx={{ mr: 1, fontSize: 28, display: { xs: 'none', sm: 'block' } }} />
            <Link href="/" style={{ textDecoration: 'none' }}>
              <Typography
                variant="h6"
                sx={{
                  fontWeight: 700,
                  textDecoration: 'none',
                  color: 'inherit',
                  background: 'linear-gradient(45deg, #fff 30%, #E8F5E9 90%)',
                  backgroundClip: 'text',
                  textFillColor: 'transparent',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                Carbon Frontend
              </Typography>
            </Link>
          </Box>

          {!isMobile ? (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              {menuItems.map((item) => (
                <Fade in key={item.text}>
                  <Link href={item.path} style={{ textDecoration: 'none' }}>
                    <Button
                      color="inherit"
                      startIcon={item.icon}
                      variant={router.pathname === item.path ? 'outlined' : 'text'}
                      sx={{
                        borderRadius: 2,
                        px: 2,
                        fontWeight: router.pathname === item.path ? 600 : 400,
                        borderColor: 'rgba(255, 255, 255, 0.3)',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                          borderColor: 'rgba(255, 255, 255, 0.5)',
                          backgroundColor: 'rgba(255, 255, 255, 0.05)',
                          transform: 'translateY(-2px)',
                        },
                      }}
                    >
                      {item.text}
                    </Button>
                  </Link>
                </Fade>
              ))}
              <Box sx={{ ml: 2, display: 'flex', gap: 1 }}>
                <Link href="/login" style={{ textDecoration: 'none' }}>
                  <Button
                    color="inherit"
                    variant="outlined"
                    startIcon={<LoginIcon />}
                    sx={{
                      borderRadius: 2,
                      borderColor: 'rgba(255, 255, 255, 0.3)',
                      '&:hover': {
                        borderColor: 'white',
                        backgroundColor: 'rgba(255, 255, 255, 0.1)',
                      },
                    }}
                  >
                    Login
                  </Button>
                </Link>
                <Link href="/register" style={{ textDecoration: 'none' }}>
                  <Button
                    variant="contained"
                    startIcon={<RegisterIcon />}
                    sx={{
                      borderRadius: 2,
                      backgroundColor: '#4CAF50',
                      '&:hover': {
                        backgroundColor: '#43A047',
                        boxShadow: '0 6px 16px rgba(76, 175, 80, 0.4)',
                        transform: 'translateY(-2px)',
                      },
                      boxShadow: '0 4px 12px rgba(76, 175, 80, 0.3)',
                      transition: 'all 0.3s ease',
                    }}
                  >
                    Register
                  </Button>
                </Link>
              </Box>
            </Box>
          ) : (
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <IconButton
                color="inherit"
                aria-label="open user menu"
                onClick={handleProfileMenuOpen}
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  },
                }}
              >
                <AccountIcon />
              </IconButton>
              <IconButton
                color="inherit"
                aria-label="open drawer"
                edge="end"
                onClick={handleDrawerToggle}
                sx={{
                  backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  '&:hover': {
                    backgroundColor: 'rgba(255, 255, 255, 0.2)',
                  },
                }}
              >
                <MenuIcon />
              </IconButton>
            </Box>
          )}
        </Toolbar>
      </AppBar>

      {renderMenu}

      <Drawer
        variant="temporary"
        anchor="right"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{
          keepMounted: true,
        }}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            boxSizing: 'border-box',
            width: 280,
            border: 'none',
            boxShadow: '-5px 0 25px rgba(0, 0, 0, 0.15)',
          },
        }}
      >
        {drawer}
      </Drawer>
    </>
  );
};

export default Navbar;