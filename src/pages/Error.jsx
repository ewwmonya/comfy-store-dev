import { Link, useRouteError } from 'react-router-dom';

const Error = () => {
	const error = useRouteError();
	console.log(error);
	if (error.status === 404)
		return (
			<main className='grid min-h-screen place-items-center px-8'>
				<div className='text-center'>
					<p className='text-9xl text-primary'>404</p>
					<h1 className='mt-4 text-3xl font-bold tracking-tight sm:text-5xl'>
						Page not found
					</h1>
					<p className='mt-6 text-lg leading-7 '>
						Sorry, we couldn’t find the page you’re looking for.
					</p>
					<div className='mt-4'>
						<Link to='/' className='btn btn-primary '>
							Back Home
						</Link>
					</div>
				</div>
			</main>
		);
	return (
		<main className='grid min-h-screen place-items-center px-8'>
			<div className='text-center'>
				<p className='text-9xl text-primary'>Uh Oh</p>
				<h1 className='mt-4 text-3xl font-bold tracking-tight sm:text-5xl'>
					There Was An Error
				</h1>
				<p className='mt-6 text-lg leading-7 '>
					Sorry, we couldn’t find the page you’re looking for.
				</p>
				<div className='mt-4'>
					<Link to='/' className='btn btn-primary '>
						Back Home
					</Link>
				</div>
			</div>
		</main>
	);
};
export default Error;
