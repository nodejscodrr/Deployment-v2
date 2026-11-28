import { useEffect } from "react";
import { useState } from "react";

export default function App() {
	const [items, setItems] = useState(null);
	const baseURL = "https://deployment-v2-f93l.onrender.com/";

	useEffect(() => {
		try {
			(async () => {
				console.log("Fetching data...");
				const res = await fetch(`${baseURL}/`);
				const data = await res.json();
				console.log(data);
				setItems(data);
			})();
		} catch (err) {
			console.log(err);
		}
	}, []);
	return (
		<ul>
			<h1>Hello world</h1>
			{items &&
				items.map((e) => (
					<li key={e._id}>
						<span>Name: {e.name}</span>
					</li>
				))}
		</ul>
	);
}
