import Footer from "@/components/layout/Footer";
import Navbar from "@/components/layout/Navbar";

export default function EmptyPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main className="min-h-[62vh]" />
      <Footer />
    </div>
  );
}
