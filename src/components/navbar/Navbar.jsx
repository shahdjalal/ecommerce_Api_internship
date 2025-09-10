
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import IconButton from "@mui/material/IconButton";
import Typography from "@mui/material/Typography";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import MenuIcon from "@mui/icons-material/Menu";
import { Link as RouterLink, NavLink } from "react-router-dom";
import style from "./Navbar.module.css";  
import React , {useState} from "react"

const pages = [
  { label: "Home", to: "/" },
  { label: "Categories", to: "/categories" },
  { label: "Products", to: "/products" },
  { label: "Create Product", to: "/product/create" },
  { label: "Create Category", to: "/category/create" },
];

export default function NavbarMUI() {
  const [anchorElNav, setAnchorElNav] = useState(null);

  const handleOpenNavMenu = (event) => setAnchorElNav(event.currentTarget);
  const handleCloseNavMenu = () => setAnchorElNav(null);

  return (
    <AppBar position="sticky" className={style.appbar}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          {/*  Desktop logo */}
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            className={style.logo}
            sx={{ mr: 2, display: { xs: "none", md: "flex" } }}
          >
            S&amp;shop
          </Typography>

          {/*  Mobile links*/}
          <Box sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}>
            <IconButton
              size="large"
              aria-label="open navigation"
              onClick={handleOpenNavMenu}
              sx={{ color: "white" }}
            >
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorElNav}
              open={Boolean(anchorElNav)}
              onClose={handleCloseNavMenu}
              sx={{ display: { xs: "block", md: "none" } }}
            >
              {pages.map((page) => (
                <MenuItem
                  key={page.to}
                  component={RouterLink}
                  to={page.to}
                  onClick={handleCloseNavMenu}
                >
                  <Typography textAlign="center">{page.label}</Typography>                     
                </MenuItem>
              ))}
            </Menu>
          </Box>

          {/* Mobile  logo*/}
          <Typography
            variant="h6"
            noWrap
            component={RouterLink}
            to="/"
            className={style.logo}
            sx={{ flexGrow: 1, display: { xs: "flex", md: "none" } }}
          >
            S&amp;shop
          </Typography>

          {/* Links  Desktop */}
          <Box
            sx={{
              flexGrow: 1,
              display: { xs: "none", md: "flex" },
              justifyContent: "flex-end",
              gap: 1,
            }}
          >
            {pages.map((page) => (
              <Button
                key={page.to}
                component={NavLink}
                to={page.to}
                onClick={handleCloseNavMenu}
                className={style.link}
              
                style={({ isActive }) =>
                  isActive ? { backgroundColor: "rgba(255,255,255,0.15)" } : {}
                }
              >
                {page.label}
              </Button>
            ))}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
