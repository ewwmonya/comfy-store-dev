import { Link } from 'react-router-dom';
import hero1 from '../assets/hero1.webp';
import hero2 from '../assets/hero2.webp';
import hero3 from '../assets/hero3.webp';
import hero4 from '../assets/hero4.webp';
const carouselImages = [hero1, hero2, hero3, hero4];

const Hero = () => {
	return (
		<div className='grid grid-cols-1 lg:grid-cols-2 gap-24 items-center'>
			<div className=''>
				<h1 className='max-w-2xl text-4xl font-bold tracking-tight sm:text-6xl'>
					Transform Your Space, Elevate Your Style – Comfy Awaits!
				</h1>
				<p className='mt-8 max-w-xl text-lg leading-8'>
					From cozy sofas and chic dining sets to stylish bedroom furniture and
					home office solutions, our selection caters to all tastes and needs.
				</p>
				<div className='mt-10'>
					<Link className='btn btn-outline text-lg' to='/products'>
						Get Comfy
					</Link>
				</div>
			</div>
			{/* carousel */}
			<div className='hidden h-[28rem] lg:carousel carousel-center p-4 space-x-4 bg-neutral rounded-box'>
				{carouselImages.map((image) => {
					return (
						<div key={image} className='carousel-item'>
							<img
								src={image}
								alt={image}
								className='rounded-box h-full w-80 object-cover'
							/>
						</div>
					);
				})}
			</div>
		</div>
	);
};
export default Hero;
