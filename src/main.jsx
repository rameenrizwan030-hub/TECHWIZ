import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import * as bootstrap from 'bootstrap';
window.bootstrap = bootstrap;
import { createRoot } from 'react-dom/client';
import App from './App';
import '../public/css/style.css';
import './responsive.css';

createRoot(document.getElementById('root')).render(<App />);
