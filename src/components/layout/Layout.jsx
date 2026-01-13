import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import BottomNav from "./BottomNav";
import Footer from "./Footer";

const Layout = ({ children, currentPage, onNavigate }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const isActiveWorkout = currentPage === "active-workout";

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      
      <Header
        onMenuClick={() => setSidebarOpen(true)}
        currentPage={currentPage}
      />

      <div className="flex-1 flex overflow-hidden">
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          currentPage={currentPage}
          onNavigate={onNavigate}
        />

        <main className="flex-1 overflow-y-auto">
          <div className="p-4 md:p-6 lg:p-8 pb-20 lg:pb-8">
            {children}
          </div>
        </main>
      </div>

      <BottomNav currentPage={currentPage} onNavigate={onNavigate} />

      {/* Footer */}
      <Footer isActiveWorkout={isActiveWorkout} />
    </div>
  );
};

export default Layout;