import * as React from "react";
import { useState, useEffect, useRef } from "react";
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Avatar,
  Stack,
  Badge,
  Button,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Box,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ShoppingCartOutlinedIcon from "@mui/icons-material/ShoppingCartOutlined";
import TuneIcon from "@mui/icons-material/Tune";
import { Link, useNavigate } from "react-router-dom";
import { useTheme, useMediaQuery } from "@mui/material";
import { gsap } from "gsap";
import { useDispatch, useSelector } from "react-redux";
import { selectLoggedInUser } from "../../auth/AuthSlice";

export const Navbar = ({ isProductList = false }) => {
  const [openDrawer, setOpenDrawer] = useState(false);
  const drawerRef = useRef(null);
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const loggedInUser = useSelector(selectLoggedInUser);

  // GSAP Animation
  useEffect(() => {
    if (openDrawer) {
      gsap.fromTo(
        drawerRef.current,
        { x: -250, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    } else {
      gsap.to(drawerRef.current, {
        x: -250,
        opacity: 0,
        duration: 0.4,
        ease: "power3.in",
      });
    }
  }, [openDrawer]);

  const menuItems = [
    { name: "Home", to: "/" },
    { name: "About", to: "/about" },
    { name: "Profile", to: "/profile" },
    { name: "Orders", to: "/orders" },
    // --- ADMIN ITEMS ---
    ...(loggedInUser?.isAdmin
      ? [
          { name: "Add Product", to: "/admin/add-product" },
          { name: "Add Brand", to: "/brand" },
          { name: "Add Category", to: "/category" },
        ]
      : []),
    { name: "Logout", to: "/logout" },
  ];

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: "#fff",
        boxShadow: "0 0 20px rgba(0,0,0,0.08)",
        color: "black",
      }}
    >
      <Toolbar sx={{ height: "4rem", display: "flex", justifyContent: "space-between" }}>
        {/* LEFT — Logo + Menu Button */}
        <Stack direction="row" alignItems="center" spacing={1}>
          {isMobile && (
            <IconButton onClick={() => setOpenDrawer(true)}>
              <MenuIcon />
            </IconButton>
          )}

          <Typography
            variant="h6"
            component={Link}
            to="/"
            sx={{
              textDecoration: "none",
              color: "black",
              fontWeight: 700,
              letterSpacing: 2,
            }}
          >
            HANDORA
          </Typography>
        </Stack>

        {/* CENTER NAV — Only Desktop */}
        {!isMobile && (
          <Stack direction="row" spacing={3}>
            {menuItems
              .filter(item => item.name !== "Logout") // Do not show Logout in navbar center, same as previous .slice(0, -1)
              .map((item) => (
                <Button
                  key={item.name}
                  component={Link}
                  to={item.to}
                  sx={{
                    color: "black",
                    fontWeight: 500,
                    "&:hover": {
                      color: "#555",
                      transform: "translateY(-1px)",
                      transition: "0.2s",
                    },
                  }}
                >
                  {item.name}
                </Button>
              ))}
          </Stack>
        )}

        {/* RIGHT SIDE ICONS */}
        <Stack direction="row" spacing={2} alignItems="center">
          <Badge badgeContent={2} color="error">
            <IconButton onClick={() => navigate("/cart")}>
              <ShoppingCartOutlinedIcon />
            </IconButton>
          </Badge>

          <Badge badgeContent={3} color="error">
            <IconButton component={Link} to="/wishlist">
              <FavoriteBorderIcon />
            </IconButton>
          </Badge>

          {isProductList && (
            <IconButton>
              <TuneIcon />
            </IconButton>
          )}

          <IconButton onClick={() => setOpenDrawer(true)}>
            <Avatar />
          </IconButton>
        </Stack>
      </Toolbar>

      {/* DRAWER */}
      <Drawer anchor="left" open={openDrawer} onClose={() => setOpenDrawer(false)}>
        <Box
          ref={drawerRef}
          sx={{
            width: 250,
            height: "100%",
            backgroundColor: "white",
            p: 2,
            position: "relative",
          }}
        >
          <IconButton
            sx={{ position: "absolute", top: 10, right: 10 }}
            onClick={() => setOpenDrawer(false)}
          >
            <CloseIcon />
          </IconButton>

          <List sx={{ mt: 4 }}>
            {menuItems.map((item) => (
              <ListItemButton
                key={item.name}
                component={Link}
                to={item.to}
                onClick={() => setOpenDrawer(false)}
                sx={{
                  borderRadius: 2,
                  "&:hover": { background: "#f1f1f1" },
                }}
              >
                <ListItemText primary={item.name} />
              </ListItemButton>
            ))}
          </List>
        </Box>
      </Drawer>
    </AppBar>
  );
};
