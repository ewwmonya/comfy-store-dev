const About = () => {
	return (
		<>
			<div className='flex flex-wrap sm:gap-x-6 gap-2 items-center justify-center'>
				<h1 className='text-4xl font-bold leading-none tracking-tight'>
					<div className='flex flex-wrap gap-x-8'>
						<div className=''>Love</div>
						<div className=''>Brethe</div>
						<div className=''>Live</div>
					</div>
				</h1>
				<div className='stats'>
					<div className='bg-primary shadow'>
						<div className='stat'>
							<div className='state-title text-primary-content text-4xl font-bold tracking-widest'>
								Comfy
							</div>
						</div>
					</div>
				</div>
			</div>
			<p className='mt-6 text-lg leading-8 max-w-2xl mx-auto'>
				Discover the perfect blend of style and comfort at Comfy Store, where we
				offer a diverse collection of high-quality furniture at affordable
				prices. From cozy sofas and elegant dining sets to chic bedroom pieces
				and functional home office solutions, our carefully curated selection
				caters to every taste and need. Enjoy a hassle-free shopping experience
				with easy navigation and exceptional customer service, ensuring you find
				exactly what you’re looking for to transform your living space into a
				true reflection of your personality. Shop with us today and elevate your
				home!
			</p>
		</>
	);
};
export default About;
