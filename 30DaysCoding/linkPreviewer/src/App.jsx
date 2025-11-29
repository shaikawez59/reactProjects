import "./App.css";
import LinkPreview from "./components/LinkPreview";

function App() {
  return (
    <>
      <div>
        Checkout my
        <LinkPreview url="https://www.instagram.com/">
          <span className="link">Instagram</span>
        </LinkPreview>
        Profile
      </div>
      <div>
        And my
        <LinkPreview url="#">
          <span className="link">Github</span>
        </LinkPreview>
        Profile
      </div>
      <div>
        And my
        <LinkPreview url="#">
          <span className="link">Portfolio</span>
        </LinkPreview>
        Website
      </div>
    </>
  );
}

export default App;
