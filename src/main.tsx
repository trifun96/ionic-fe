import { createRoot } from 'react-dom/client';
import App from './App';
import { CartProvider } from './context/CartContext';
import { OrdersProvider } from './context/OrderContext';

const container = document.getElementById('root');
const root = createRoot(container!);
root.render(
    <CartProvider>
    <OrdersProvider>
    <App />
    </OrdersProvider>
    </CartProvider>
);