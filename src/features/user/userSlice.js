import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const slowRefresh = () => {
	setTimeout(() => {
		window.location.reload();
	}, 3000);
};

const themes = {
	wireframe: 'wireframe',
	night: 'night',
};

const getThemeFromLocalStr = () => {
	const theme = localStorage.getItem('theme') || themes.wireframe;
	document.documentElement.setAttribute('data-theme', theme);
	return theme;
};
const getUserFromLocalStorage = () => {
	return JSON.parse(localStorage.getItem('user')) || null;
};

const initialUserState = {
	user: getUserFromLocalStorage(),
	theme: getThemeFromLocalStr(),
};

const userSlice = createSlice({
	name: 'user',
	initialState: initialUserState,
	reducers: {
		loginUser: (state, action) => {
			const user = { ...action?.payload?.user, token: action.payload.jwt };
			state.user = user;
			localStorage.setItem('user', JSON.stringify(user));
			slowRefresh();
		},
		logoutUser: (state) => {
			toast.success('Logged out successfully');
			console.log(state);
			localStorage.removeItem('user');
			slowRefresh();
		},
		toggleTheme: (state) => {
			const { night, wireframe } = themes;
			state.theme = state.theme === wireframe ? night : wireframe;
			document.documentElement.setAttribute('data-theme', state.theme);
			localStorage.setItem('theme', state.theme);
		},
	},
});
export const { loginUser, logoutUser, toggleTheme } = userSlice.actions;
export default userSlice.reducer;
