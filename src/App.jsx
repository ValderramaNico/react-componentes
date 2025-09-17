import "./App.css";
import CardMain from "./components/CardMain";
import CardPost from "./components/CardPost";
import Header from "./components/Header";
import HeaderTitle from "./components/HeaderTitle";
import Footer from "./components/Footer";
import AsideBar from "./components/AsideBar";

function App() {
  return (
    <>
      <Header />
      <div className="container">
        <HeaderTitle />
        <CardMain />
        <AsideBar />
        <CardPost />
        <Footer />
      </div>
    </>
  );
}

export default App;
