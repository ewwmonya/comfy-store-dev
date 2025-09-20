const CheckoutForm = () => {
	return (
		<div className=''>
			<div className='card bg-base-200 card-xl rounded-3xl'>
				<form method='post' onSubmit={() => {}} className='card-body'>
					<label htmlFor='name' className='fieldset-legend'>
						Name
					</label>
					<input type='text' name='name' className='input w-full' />
					<label htmlFor='address' className='fieldset-legend'>
						Address
					</label>
					<input type='text' name='address' className='input w-full' />
					<input
						type='submit'
						name='submit'
						className='btn btn-primary my-4 w-full'
					/>
				</form>
			</div>
		</div>
	);
};
export default CheckoutForm;
