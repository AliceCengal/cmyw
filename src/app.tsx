import "./app.css";

import { ControlBox } from "./components/control";
import { ColorGrid } from "./components/grid";
import { FocusInfoBox } from "./components/info";

export default function App() {
  return (
    <main className="main">
      <ColorGrid />
      <FocusInfoBox />
      <ControlBox />
      <div id="copyright">&copy; Athran Zuhail 2023 all rights reserved</div>
    </main>
  );
}
