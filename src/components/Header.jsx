import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { logoutUser } from '../features/user/userSlice';
import { clearCart } from '../features/cart/cartSlice';

const Header = () => {
	const navigate = useNavigate();

	const userState = useSelector((state) => {
		const { user } = state.userState;
		return user;
	});
	console.log(userState.username);
	const dispatch = useDispatch();
	const handleLogOut = () => {
		dispatch(clearCart());
		dispatch(logoutUser());
		setTimeout(() => {
			navigate('/');
		}, 2000);
	};

	return (
		<header className='bg-neutral py-2 text-neutral-content'>
			<div className='align-element flex justify-center sm:justify-end'>
				{/* USER */}
				{/* LINKS */}

				<div className=''>
					{userState ? (
						<div className='flex gap-x-6 justify-center items-center'>
							<p className='capitalize'>hello, {userState.username}</p>
							<button
								onClick={handleLogOut}
								className='link link-hover text-xs sm:text-sm'
							>
								Logout
							</button>
						</div>
					) : (
						<div className='flex gap-x-6 justify-center items-center'>
							<Link to='/login' className='link link-hover text-xs sm:text-sm'>
								Login/Guest
							</Link>
							<Link
								to='/register'
								className='link link-hover text-xs sm:text-sm'
							>
								Create an Account
							</Link>
						</div>
					)}
				</div>
			</div>
		</header>
	);
};
export default Header;
