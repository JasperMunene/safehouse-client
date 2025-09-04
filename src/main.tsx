import { createRoot } from "react-dom/client";
import App from './App.tsx'
import './index.css'

const container = document.createElement("div");
container.id = "chat-widget-container";
document.body.appendChild(container);

const root = createRoot(container);
root.render(<App />);
