import { createRoot } from 'react-dom/client';
import { store } from './store.js';
import { Provider } from 'react-redux';
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer } from 'react-toastify';
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
	<>
		<Provider store={store}>
			<App />
			<ToastContainer position='top-left' />
		</Provider>
	</>
);
