import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAuth } from "@/context/AuthContext";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar";

type ProfileUser = {
  email?: string;
  avatar?: string;
};

const UserProfile = ({ user }: { user: ProfileUser | null }) => {
  const [open, setOpen] = useState(false);
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    logout();
    toast.success("Logged out successfully");
    navigate("/");
  };

  // Helper: get initials if no avatar image
  const getInitials = (email?: string) => {
    if (!email) return "U";
    return email[0].toUpperCase();
  };

  return (
    <div className="text-foreground z-50 relative">
      <button
        type="button"
        className="flex items-center gap-2 cursor-pointer border border-border bg-card px-2 py-1.5 rounded-full hover:bg-secondary transition"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Account menu"
      >
        <Avatar className="h-8 w-8 border border-border">
          <AvatarImage
            src={user?.avatar}
            alt={user?.email || "User avatar"}
          />
          <AvatarFallback>{getInitials(user?.email)}</AvatarFallback>
        </Avatar>

        <span className="hidden sm:block pr-2 text-sm">{user?.email}</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.18 }}
            className="absolute right-0 mt-2 w-44 bg-popover text-popover-foreground rounded-md shadow-md overflow-hidden border border-border"
            role="menu"
          >
            <button
              type="button"
              role="menuitem"
              className="w-full px-4 py-2 text-left text-sm hover:bg-muted transition"
              onClick={handleLogout}
            >
              Log out
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default UserProfile;
