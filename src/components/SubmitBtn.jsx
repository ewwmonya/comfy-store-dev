import { useNavigation } from 'react-router-dom';

const SubmitBtn = ({ text, btnType }) => {
	const navigation = useNavigation();
	const isSumbmitting = navigation.state === 'submitting';
	return (
		<button
			className={`btn ${btnType} btn-block`}
			type='submit'
			disabled={isSumbmitting}
		>
			{isSumbmitting ? (
				<>
					<p>Please Wait</p>
					<span className='loading loading-dots loading-sm text-accent'></span>
				</>
			) : (
				text || 'sumbit'
			)}
		</button>
	);
};
export default SubmitBtn;
