import {
  Box,
  Button,
  IconButton,
  InputBase,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import React, { useState } from "react";
import { mainCategory } from "../../data/Category/mainCategory";
import CategorySheet from "./CategorySheet";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import AddShoppingCartIcon from "@mui/icons-material/AddShoppingCart";
import StorefrontIcon from "@mui/icons-material/Storefront";
import { Avatar } from "@mui/material";
import { useNavigate } from "react-router";
import { useAppSelector } from "../../Redux Toolkit/store";

const Navbar = () => {
  const { user } = useAppSelector((store) => store.user) ?? {};
  const theme = useTheme();
  const isLarge = useMediaQuery(theme.breakpoints.up("lg"));
  const [showSheet, setShowSheet] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("men");
  const [showSearch, setShowSearch] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

  const goToCart = () => navigate("/cart");

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery("");
      setShowSearch(false);
    }
  };

  const handleSearchKeyDown = (e) => {
    if (e.key === "Enter") handleSearch(e);
    if (e.key === "Escape") {
      setShowSearch(false);
      setSearchQuery("");
    }
  };

  return (
    <Box className="sticky top-0 left-0 right-0 bg-indigo-100 shadow-md z-50">
      <div className="flex items-center justify-between px-5 lg:px-20 h-[70px] border-b border-gray-200">
        <div className="flex items-center gap-9">
          <div className="flex items-center gap-2">
            {!isLarge && (
              <IconButton>
                <MenuIcon className="text-gray-700" sx={{ fontSize: 29 }} />
              </IconButton>
            )}
            <h1
              onClick={() => navigate("/")}
              className="logo text-2xl md:text-2xl cursor-pointer"
            >
              Crystal Thread
            </h1>
          </div>
          <ul className="flex items-center font-medium text-gray-800">
            {mainCategory.map((item) => (
              <li
                onMouseLeave={() => setShowSheet(false)}
                onMouseEnter={() => {
                  setShowSheet(true);
                  setSelectedCategory(item.categoryid);
                }}
                key={item.categoryid}
                className="mainCategory hover:text-[#00927c] cursor-pointer hover:border-b-2 h-[70px] px-4 border-[#00927c] flex items-center"
              >
                {item.name}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex items-center gap-5">
          {/* Search bar */}
          {showSearch ? (
            <div className="flex items-center bg-white rounded-full px-3 py-1 shadow-inner border border-gray-300">
              <InputBase
                autoFocus
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={handleSearchKeyDown}
                sx={{ width: 200, fontSize: 14 }}
              />
              <IconButton size="small" onClick={handleSearch}>
                <SearchIcon fontSize="small" />
              </IconButton>
              <IconButton
                size="small"
                onClick={() => {
                  setShowSearch(false);
                  setSearchQuery("");
                }}
              >
                <CloseIcon fontSize="small" />
              </IconButton>
            </div>
          ) : (
            <IconButton onClick={() => setShowSearch(true)}>
              <SearchIcon sx={{ fontSize: 29 }} />
            </IconButton>
          )}

          {user?.fullName ? (
            <Button
              onClick={() => navigate("/account")}
              className="flex items-center gap-2"
            >
              <Avatar
                src="https://falgowski.com/wp-content/uploads/2023/03/pixabay.jpg"
                sx={{ width: 29, height: 29 }}
              />
              <h1>{user?.fullName}</h1>
            </Button>
          ) : (
            <Button
              onClick={() => navigate("/login")}
              variant="contained"
              startIcon={<AccountCircleIcon />}
            >
              Login
            </Button>
          )}

          <IconButton >
            <FavoriteBorderIcon sx={{ fontSize: 29 }} />
          </IconButton>
          <IconButton onClick={goToCart}>
            <AddShoppingCartIcon sx={{ fontSize: 29 }} />
          </IconButton>
          <Button
            onClick={() => navigate("/become-seller")}
            startIcon={<StorefrontIcon />}
            variant="outlined"
          >
            Become Seller
          </Button>
        </div>
      </div>

      {showSheet && (
        <div
          onMouseLeave={() => setShowSheet(false)}
          onMouseEnter={() => setShowSheet(true)}
          className="categorySheet absolute top-[4.4rem] left-20 right-20"
        >
          <CategorySheet
            selectedCategory={selectedCategory}
            setShowSheet={setShowSheet}
          />
        </div>
      )}
    </Box>
  );
};

export default Navbar;
