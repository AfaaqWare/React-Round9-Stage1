import Navbar from "../Organisms/Navbar";
import Footer from "../Organisms/Footer";

interface Layout {
  children: React.ReactNode;
}
export default function PublicLayout({ children }: Layout) {
  return (
    <div>
      <Navbar />
      {children}
      <Footer />
    </div>
  );
}
