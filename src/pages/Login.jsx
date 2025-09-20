import { FormInput, SubmitBtn } from '../components';
import { Form, Link, redirect, useNavigate } from 'react-router-dom';
import { customFetch } from '../utils';
import { toast } from 'react-toastify';
import { loginUser } from '../features/user/userSlice';
import { useDispatch } from 'react-redux';

export const action =
	(store) =>
	async ({ request }) => {
		const formData = await request.formData();
		const data = Object.fromEntries(formData);
		try {
			const resp = await customFetch.post('/auth/local', data);
			store.dispatch(loginUser(resp.data));
			toast.success('You are Now Logged In!');
			return redirect('/');
		} catch (error) {
			const errorMessage =
				error?.response?.data?.error?.message ||
				'please choose a new user name';
			toast.error(errorMessage);
			return null;
		}
	};

const Login = () => {
	const dispatch = useDispatch();
	const navigate = useNavigate();

	const loginAsGuestUser = async () => {
		try {
			const resp = await customFetch.post('/auth/local', {
				identifier: 'foofoo@foofoo.com',
				password: 'foofoofoo',
			});
			dispatch(loginUser(resp.data));
			toast.success('login as guest successful');
			navigate('/');
		} catch (error) {
			console.log(error);
			toast.error('Login Error Please Try Again');
		}
	};

	return (
		<section className='h-screen grid place-items-center'>
			<Form
				method='post'
				className='card w-96 p-8 bg-base-300 shadow-lg flex flex-col gap-y-4'
			>
				<h4 className='text-center text-3xl font-bold'>Login</h4>
				<FormInput
					type='email'
					label='email'
					name='identifier'
					defaultValue='foofoo@foofoo.com'
				/>
				<FormInput
					type='password'
					label='password'
					name='password'
					defaultValue='foofoofoo'
				/>
				<div className='mt-4 w-full mx-auto'>
					<SubmitBtn text='login' btnType='btn-primary' />
				</div>
				<button
					onClick={loginAsGuestUser}
					type='button'
					className=' btn btn-outline btn-block'
				>
					Login as Guest
				</button>
				<p className='text-center'>
					Not a member yet?
					<Link
						to='/register'
						className='ml-2 link-hover link-primary capitalize'
					>
						register
					</Link>
				</p>
			</Form>
		</section>
	);
};
export default Login;
