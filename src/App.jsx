import React, { useState } from 'react';

const ComponentSelector = ({ name, icon, options, selectedOption, onSelect }) => {
	return (
		<div>
			<h3 style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
				{icon && <i className={`bi ${icon}`} aria-hidden="true"></i>}
				<span>{name}</span>
			</h3>
			
			{options.map((option, index) => (
			<button
				key={index}
				onClick={() => onSelect(option)}
				style={{ 
				backgroundColor: selectedOption?.name === option.name ? 'lightgreen' : 'lightgrey',
				margin: '5px',
				padding: '10px',
				border: 'none',
				borderRadius: '5px',
				}}
			>
				{option.name} - {option.price} HUF
			</button>
			))}
		</div>
		);
	};

	export const App = () => {
		const [processor, setProcessor] = useState(null);
		const [memory, setMemory] = useState(null);
    	const [psu, setpsu] = useState(null);
		const [ssd, setssd] = useState(null);
		const [gpu, setgpu] = useState(null);
		const [motherboard, setMotherboard] = useState(null);

		const processors = [
			{ name: 'Intel i5', price: 50000 },
			{ name: 'Intel i7', price: 75000 },
			{ name: 'Intel i3', price: 75000 },
	];

	const memories = [
		{ name: '8GB RAM', price: 12000 },
		{ name: '16GB RAM', price: 25000 },
		{ name: '32GB RAM', price: 45000 },
	];
	const motherboards = [
		{name:"rog", price: 5000},
		{name:"ATX", price:213100},
		{name:"hgfh", price:25400},

	]
	const psus =[
		{name: 'Bequiet 800W',price: 21111},
		{name: 'cooler master 1000w',price: 74576456},
		{name: 'cooler master 700w',price: 453456467},
	];
	const ssds =[
		{name:'samsung evo980 512GB',price: 765756},
		{name:'kingstone 512GB',price: 432432432},
		{name:'kingstone 256GB',price: 432565474},
	];
	const gpus = [
		{name: 'GTX 1660Ti 6Gb',price: 321432},
		{name:'RTX 5090 TI 12Gb',price: 4324324},
		{name:'RTX 4060 TI 12Gb',price: 3432434}
	]

	const totalPrice = (processor?.price || 0) + (memory?.price || 0) + (psu?.price ||0) + (ssd?.price ||0) + (gpu?.price ||0)+ (motherboard?.price ||0);

	return (
		<div>
			<h2>Számítógép összeszerelő app</h2>
			<ComponentSelector
			name="Processzor"
			icon ="bi-cpu"
			options={processors}
			selectedOption={processor}
			onSelect={setProcessor}
			
			/>
			<ComponentSelector
			name="Memória"
			icon ="bi-memory"
			options={memories}
			selectedOption={memory}
			onSelect={setMemory}
			/>
      		<ComponentSelector
			name="SSD"
			icon ="bi-hdd"
			options={ssds}
			selectedOption={ssd}
			onSelect={setssd}
			/>
      		<ComponentSelector
			name="GPU"
			options={gpus}
			selectedOption={gpu}
			icon={"i bi-gpu-card"}
			onSelect={setgpu}
			/> 

			<ComponentSelector
			name="PSU"
			icon ="bi-battery-charging"
			options={psus}
			selectedOption={psu}
			onSelect={setpsu}
			/>

			<ComponentSelector
			name="Alaplap"
			icon ="bi bi-motherboard"
			options={motherboards}
			selectedOption={motherboard}
			onSelect={setMotherboard}
			/>

			<h3>Teljes ár: {totalPrice} HUF</h3>
		</div>
	);
};

export default App;