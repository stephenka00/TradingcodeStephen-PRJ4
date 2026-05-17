import {
  DashboardIcon,
  ExitIcon,
  HomeIcon,
  PersonIcon,
} from "@radix-ui/react-icons";
import React from "react";
import { Button } from "@/components/ui/button";
import { SheetClose } from "@/components/ui/sheet";
import {
  ActivityIcon,
  BookmarkIcon,
  CreditCardIcon,
  LandmarkIcon,
  WalletIcon,
} from "lucide-react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDispatch } from "react-redux";
import { logout } from "@/Auth/Action"; // ✅ thêm import

const menu = [
  { name: "Home", path: "/", icon: <HomeIcon /> },
  { name: "Portfolio", path: "/portfolio", icon: <DashboardIcon /> },
  { name: "Watchlist", path: "/watchlist", icon: <BookmarkIcon /> },
  { name: "Activity", path: "/activity", icon: <ActivityIcon /> },
  { name: "Wallet", path: "/wallet", icon: <WalletIcon /> },
  { name: "Payment Details", path: "/payment-details", icon: <LandmarkIcon /> },
  { name: "Withdrawal", path: "/withdrawal", icon: <CreditCardIcon /> },
  { name: "Profile", path: "/profile", icon: <PersonIcon /> },
  { name: "Logout", path: "/", icon: <ExitIcon />, isLogout: true }, // ✅ thêm flag
];

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();

  const handleLogout = () => {
    localStorage.removeItem("jwt"); // ✅ xoá token
    dispatch(logout());
    navigate("/"); // ✅ điều hướng sau logout
  };

  return (
    <div className="mt-6 space-y-2 px-2">
      {menu.map((item) => {
        const isActive = location.pathname === item.path;

        return (
          <SheetClose asChild key={item.name}>
            <Button
              onClick={() => {
                navigate(item.path)
                if (item.isLogout) {
                  handleLogout(); 
                } 
              }}
              className={`
                w-full flex items-center gap-3 px-4 py-3 rounded-xl
                transition-all duration-200 text-sm
                ${
                  isActive
                    ? "bg-orange-500/10 text-orange-500"
                    : "hover:bg-muted text-muted-foreground hover:text-white"
                }
              `}
            >
              <span className="w-5 h-5 flex items-center justify-center">
                {React.cloneElement(item.icon, { className: "h-5 w-5" })}
              </span>

              <span className="font-medium">{item.name}</span>
            </Button>
          </SheetClose>
        );
      })}
    </div>
  );
};

export default Sidebar;