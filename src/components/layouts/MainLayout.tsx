import { Outlet } from "react-router-dom";
import Footer from "../navigation/Footer";
import Navbar from "../navigation/Navbar";

const MainLayout = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

export default MainLayout;
