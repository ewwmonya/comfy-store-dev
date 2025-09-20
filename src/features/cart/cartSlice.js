import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const defaultState = {
	cartItems: [],
	numItemsInCart: 0,
	cartTotal: 0,
	shipping: 500,
	tax: 0,
	orderTotal: 0,
};
const getCartFromLocalStorage = () => {
	return JSON.parse(localStorage.getItem('cart')) || defaultState;
};
const calTotalsFunc = (state) => {
	return cartSlice.caseReducers.calculateTotals(state);
};

const cartSlice = createSlice({
	name: 'cart',
	initialState: getCartFromLocalStorage(),
	reducers: {
		// ADD ITEM
		addItem: (state, action) => {
			const { product } = action.payload;
			console.log(action.payload);
			const item = state.cartItems.find((i) => i.cartID === product.cartID);
			if (item > 0) {
				item.amount += product.amount;
			} else {
				state.cartItems.push(product);
			}
			state.numItemsInCart += product.amount;
			state.cartTotal += product.price * product.amount;

			calTotalsFunc(state);

			toast.success('Item added to Cart');
		},
		// CLEAR CART
		clearCart: () => {
			localStorage.setItem('cart', JSON.stringify(defaultState));
			toast.error('Cart has been cleared');
			return defaultState;
		},
		// REMOVE ITEM
		removeItem: (state, action) => {
			const { cartID } = action.payload;
			const product = state.cartItems.find((item) => item.cartID === cartID);
			state.cartItems = state.cartItems.filter(
				(item) => item.cartID !== cartID
			);

			state.numItemsInCart -= product.amount;
			state.cartTotal -= product.price * product.amount;
			calTotalsFunc(state);
			toast.error('Item removed from Cart');
		},
		// EDIT ITEM
		editItem: (state, action) => {
			const { cartID, amount } = action.payload;
			const product = state.cartItems.find((item) => item.cartID === cartID);

			state.numItemsInCart += amount - product.amount;
			state.cartTotal += product.price * (amount - product.amount);
			product.amount = amount;
			calTotalsFunc(state);
			toast.info('Cart Updated');

			console.log();
		},

		calculateTotals: (state) => {
			if (state.cartItems.length < 1) {
				localStorage.setItem('cart', JSON.stringify(defaultState));
				toast.info('Cart is now cleared');
				return defaultState;
			}
			state.tax = 0.07 * state.cartTotal;
			state.orderTotal = state.cartTotal + state.shipping + state.tax;
			localStorage.setItem('cart', JSON.stringify(state));
		},
	},
});

export const { addItem, clearCart, removeItem, editItem } = cartSlice.actions;

export default cartSlice.reducer;
