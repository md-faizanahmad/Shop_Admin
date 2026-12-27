// src/components/layout/Sidebar.tsx
import { Link, useLocation } from "react-router-dom";
import {
  Home,
  IndianRupee,
  Image,
  Folder,
  PackagePlus,
  Package,
  ShoppingBag,
  UsersRound,
  Sparkles,
  User,
  X,
  ChevronRight,
  Bell,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
  onClose: () => void;
}

type NavItem = {
  name: string;
  icon: React.ElementType;
  path: string;
};

type NavDivider = {
  divider: string;
};

const navItems: (NavItem | NavDivider)[] = [
  { name: "Dashboard", icon: Home, path: "/dashboard" },

  { divider: "SALES & ORDERS" },
  {
    name: "Sales Analytics",
    icon: IndianRupee,
    path: "/dashboard/shop-analytics",
  },
  { name: "Orders", icon: ShoppingBag, path: "/dashboard/orders" },

  { divider: "PRODUCTS & INVENTORY" },
  { name: "Products", icon: Package, path: "/dashboard/products" },
  { name: "Add Product", icon: PackagePlus, path: "/dashboard/products/add" },
  { name: "Categories", icon: Folder, path: "/dashboard/manage-category" },

  { divider: "CUSTOMERS" },
  {
    name: "Customer Insight",
    icon: UsersRound,
    path: "/dashboard/customers-insight",
  },
  {
    name: "Notification History",
    icon: Bell,
    path: "/dashboard/notification-history",
  },

  { divider: "MARKETING" },
  { name: "Hero Banner", icon: Image, path: "/dashboard/setupHero" },

  { divider: "AI TOOLS" },
  { name: "AI Tools", icon: Sparkles, path: "/dashboard/ai-tools" },

  { divider: "ACCOUNT" },
  { name: "Profile", icon: User, path: "/dashboard/profile" },
];

export default function Sidebar({ isOpen, onToggle, onClose }: SidebarProps) {
  const location = useLocation();
  const activePath = location.pathname;

  const handleLinkClick = () => {
    if (window.innerWidth < 1024) {
      onToggle(); // Close sidebar on mobile/tablet when any link is clicked
      onClose();
    }
  };

  // return (
  //   <>
  //     {/* Overlay - Click outside to close */}
  //     <div
  //       className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-40 transition-opacity duration-300 lg:hidden ${
  //         isOpen ? "opacity-100 visible" : "opacity-0 invisible"
  //       }`}
  //       onClick={onToggle}
  //     />

  //     {/* Sidebar */}
  //     <aside
  //       className={`
  //         fixed inset-y-0 left-0 z-50 w-60 bg-white border-r border-gray-100 shadow-2xl
  //         flex flex-col
  //         transition-transform duration-400 ease-out
  //         lg:translate-x-0 lg:static lg:shadow-xl
  //         ${isOpen ? "translate-x-0" : "-translate-x-full"}
  //       `}
  //     >
  //       {/* Header - Sticky */}
  //       <div className="sticky top-0 z-20 bg-white border-b border-gray-100">
  //         <div className="flex items-center justify-between p-5">
  //           <Link to="/dashboard" className="flex items-center gap-3">
  //             <img
  //               src="https://res.cloudinary.com/daqb5wglu/image/upload/v1794228392/brand_jurqsj.png"
  //               alt="brand-img"
  //               className="w-10 h-10 object-contain"
  //             />
  //             <div>
  //               <h2 className="text-xl font-bold bg-linear-to-r from-red-600 to-sky-600 bg-clip-text text-transparent">
  //                 AZ Shop
  //               </h2>
  //               <p className="text-xs text-gray-500">Admin Panel</p>
  //             </div>
  //           </Link>

  //           {/* X Close Button - Works perfectly now */}
  //           <button
  //             onClick={onToggle}
  //             className="p-3  transition-colors lg:hidden"
  //             aria-label="Close sidebar"
  //           >
  //             <X className="w-6 h-6 text-gray-600" />
  //           </button>
  //         </div>
  //       </div>

  //       {/* Scrollable Navigation */}
  //       <nav className="flex-1 overflow-y-auto px-3 py-4 scrollbar-thin scrollbar-thumb-gray-300">
  //         <div className="space-y-1">
  //           {navItems.map((item, index) => {
  //             if ("divider" in item) {
  //               return (
  //                 <div key={index} className="px-4 py-3">
  //                   <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
  //                     {item.divider}
  //                   </span>
  //                 </div>
  //               );
  //             }

  //             const Icon = item.icon;
  //             const isActive = activePath === item.path;

  //             return (
  //               <Link
  //                 key={item.name}
  //                 to={item.path}
  //                 onClick={handleLinkClick}
  //                 className={`
  //                   group relative flex items-center gap-4 px-3 py-3 rounded-2xl transition-all duration-300
  //                   ${
  //                     isActive
  //                       ? "bg-sky-700 text-white shadow-lg"
  //                       : "text-gray-700 hover:bg-gray-50 hover:shadow-sm"
  //                   }
  //                 `}
  //               >
  //                 {isActive && (
  //                   <div className="absolute -left-3 w-1 h-10 bg-white rounded-r-full" />
  //                 )}

  //                 <div
  //                   className={`
  //                     p-2.5 rounded-xl transition-all
  //                     ${
  //                       isActive
  //                         ? "bg-white/20"
  //                         : "bg-gray-100 group-hover:bg-sky-100 group-hover:text-sky-600"
  //                     }
  //                   `}
  //                 >
  //                   <Icon className="w-5 h-5" />
  //                 </div>

  //                 <span
  //                   className={`font-medium text-sm ${
  //                     isActive ? "text-white" : "text-gray-800"
  //                   }`}
  //                 >
  //                   {item.name}
  //                 </span>

  //                 {!isActive && (
  //                   <ChevronRight className="ml-auto w-4 h-4 text-gray-400 opacity-0 group-hover:opacity-100 transition" />
  //                 )}
  //               </Link>
  //             );
  //           })}
  //         </div>
  //       </nav>

  //       {/* Footer - Always visible */}
  //       <div className="sticky bottom-0 bg-white border-t border-gray-100 p-5 text-center ">
  //         <p className="text-xs text-gray-400">© 2025 AZ Shop</p>
  //       </div>
  //     </aside>
  //   </>
  // );

  return (
    <>
      {/* Mobile Overlay */}
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-200 lg:hidden ${
          isOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
        onClick={onToggle}
      />

      {/* Sidebar */}
      <aside
        className={`
        fixed inset-y-0 left-0 z-50 flex w-60 flex-col
        border-r border-gray-200 bg-white
        transition-transform duration-300 ease-in-out
        lg:static lg:translate-x-0
        ${isOpen ? "translate-x-0" : "-translate-x-full"}
      `}
      >
        {/* Header */}
        <div className="shrink-0 border-b border-gray-100 px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/dashboard" className="flex min-w-0 items-center gap-3">
              <img
                src="https://res.cloudinary.com/daqb5wglu/image/upload/v1794228392/brand_jurqsj.png"
                alt="AZ Shop"
                className="h-9 w-9 shrink-0 object-contain"
              />

              <div className="min-w-0">
                <h2 className="text-base font-bold tracking-tight text-gray-900">
                  AZ Shop
                </h2>
                <p className="text-[11px] text-gray-500">Admin Panel</p>
              </div>
            </Link>

            {/* Mobile Close */}
            <button
              onClick={onToggle}
              className="p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 lg:hidden"
              aria-label="Close sidebar"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Navigation */}
        <nav className="scrollbar-thin scrollbar-thumb-gray-300 flex-1 overflow-y-auto px-3 py-4">
          <div className="space-y-1">
            {navItems.map((item, index) => {
              if ("divider" in item) {
                return (
                  <div key={index} className="px-3 pb-2 pt-5 first:pt-2">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-gray-400">
                      {item.divider}
                    </span>
                  </div>
                );
              }

              const Icon = item.icon;
              const isActive = activePath === item.path;

              return (
                <Link
                  key={item.name}
                  to={item.path}
                  onClick={handleLinkClick}
                  aria-current={isActive ? "page" : undefined}
                  className={`
                  group relative flex items-center gap-3 px-3 py-2.5
                  text-sm font-medium transition-colors duration-150
                  ${
                    isActive
                      ? "bg-gray-900 text-white"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }
                `}
                >
                  <Icon
                    className={`h-[18px] w-[18px] shrink-0 ${
                      isActive
                        ? "text-emerald-400"
                        : "text-gray-400 group-hover:text-gray-700"
                    }`}
                  />

                  <span className="min-w-0 flex-1 truncate">{item.name}</span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" />
                  )}

                  {!isActive && (
                    <ChevronRight className="h-3.5 w-3.5 shrink-0 text-gray-400 opacity-0 transition-opacity group-hover:opacity-100" />
                  )}
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Footer */}
        <div className="shrink-0 border-t border-gray-100 px-4 py-4">
          <p className="text-center text-[11px] text-gray-400">
            © 2026 AZ Shop. All rights reserved.
          </p>
        </div>
      </aside>
    </>
  );
}
