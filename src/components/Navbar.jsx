import { BsCart3, BsMoonFill, BsSunFill } from 'react-icons/bs';
import { FaBarsStaggered } from 'react-icons/fa6';
import { NavLink } from 'react-router-dom';
import NavLinks from './NavLinks';
import { useSelector, useDispatch } from 'react-redux';
import { toggleTheme } from '../features/user/userSlice';

const Navbar = () => {
	const numItemsInCart = useSelector((state) => {
		return state.cartState.numItemsInCart;
	});
	const dispatch = useDispatch();
	const handleTheme = () => {
		dispatch(toggleTheme());
	};

	return (
		<nav className=' bg-base-200'>
			<div className='lg:px-8 navbar align-element'>
				<div className='navbar-start'>
					{/* TITLE */}
					<NavLink
						to='/'
						className='hidden lg:flex btn btn-primary btn-square text-3xl items-center'
					>
						C
					</NavLink>
					<div className='dropdown'>
						<label tabIndex={0} className='btn btn-ghost lg:hidden'>
							<FaBarsStaggered className='h-6 w-6' />
						</label>
						<ul
							tabIndex={0}
							className='menu menu-sm flex gap-y-4 dropdown-content mt-3 pt-4 z-[1] p-2 shadow bg-base-200 min-h-[80vh] w-[30vw]'
						>
							<NavLinks />
						</ul>
					</div>
				</div>

				<div className='navbar-center hidden lg:flex'>
					<ul className='menu menu-horizontal gap-10'>
						<NavLinks />
					</ul>
				</div>

				<div className='navbar-end pr-8 lg:pr-0 flex gap-4'>
					{/* THEME */}
					<label className='swap swap-rotate'>
						<input
							type='checkbox'
							className='theme-controller'
							onChange={handleTheme}
							value='wireframe'
						/>
						{/* moon Icon */}
						<BsMoonFill className='swap-off w-4 h-4' />
						{/* sun Icon */}
						<BsSunFill className='swap-on w-4 h-4' />
					</label>
					{/* CARTLINK */}
					<NavLink to='cart' className='btn btn-ghost btn-circle btn-sm '>
						<div className='indicator'>
							<BsCart3 className='w-6 h-6' />
							<span
								className={`badge badge-sm badge-primary indicator-item ${
									numItemsInCart === 0 ? 'hidden' : 'block'
								} `}
							>
								{numItemsInCart}
							</span>
						</div>
					</NavLink>
				</div>
			</div>
		</nav>
	);
};
export default Navbar;
