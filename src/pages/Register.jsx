import { Form, Link, redirect } from 'react-router-dom';
import { FormInput, SubmitBtn } from '../components';
import { customFetch } from '../utils';
import { toast } from 'react-toastify';

// eslint-disable-next-line react-refresh/only-export-components
export const action = async ({ request }) => {
	const formData = await request.formData();
	const data = Object.fromEntries(formData);
	console.log(data);
	try {
		await customFetch.post('/auth/local/register', data);

		toast.success('Account Created');
		return redirect('/login');
	} catch (error) {
		const errorMessage =
			error?.response?.data?.error?.message || 'please choose a new user name';
		toast.error(errorMessage);
		return null;
	}
};

const Register = () => {
	return (
		<section className='h-screen grid place-items-center'>
			<Form
				method='post'
				className='card w-96 p-8 bg-base-300 shadow-lg flex flex-col gap-y-4'
			>
				<h4 className='text-center text-3xl font-bold'>Register</h4>
				<FormInput type='text' label='username' name='username' />
				<FormInput type='email' label='email' name='email' />
				<FormInput type='password' label='password' name='password' />
				<div className='mt-4 w-full mx-auto'>
					<SubmitBtn
						text='Register'
						btnType='btn-outline'
						className='hover:bg-accent'
					/>
				</div>
				<button type='button' className=' btn btn-primary btn-block'>
					Login as Guest
				</button>
				<p className='text-center'>
					Have an account?
					<Link to='/login' className='ml-2 link-hover link-primary capitalize'>
						login
					</Link>
				</p>
			</Form>
		</section>
	);
};
export default Register;
