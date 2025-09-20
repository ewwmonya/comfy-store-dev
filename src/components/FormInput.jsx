const FormInput = ({ label, name, type, defaultValue, size }) => {
	return (
		<fieldset className='fieldset form-control'>
			<legend className='fieldset-legend capitalize'>{label}</legend>
			<input
				type={type}
				name={name}
				defaultValue={defaultValue}
				className={`input ${size ? size : ''}`}
			/>
		</fieldset>
	);
};
export default FormInput;
