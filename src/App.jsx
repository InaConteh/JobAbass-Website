
import Footer from "./components/Footer";
import Header from "./components/Header"
import Main from "./components/main"
import Summary from "./components/summary"


export default function App() {
  return (
    <div className="app-root">
      <div className="gradient-overlay"></div>
      <div className="floating-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
        <div className="shape shape-4"></div>
        <div className="shape shape-5"></div>
        <div className="shape shape-6"></div>
      </div>
      <div className="content-container">
        <Header />
        <Main />
        <Summary />
        <Footer />
      </div>
    </div>
  );
}
