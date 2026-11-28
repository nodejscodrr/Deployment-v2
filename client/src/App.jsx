import { useEffect } from "react";
import { useState } from "react";

export default function App() {
	const [items, setItems] = useState(null);
	const baseURL = "http://localhost:7911";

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
	return <ul>{items && items.map((e) => <li key={e._id}>
    <span>Name: {e.name}</span>
  </li>)}</ul>;
}


let a = {
    "_id": "5a9427648b0beebeb69579e7",
    "name": "Mercedes Tyler",
    "email": "mercedes_tyler@fakegmail.com",
    "movie_id": "573a1390f29313caabcd4323",
    "text": "Eius veritatis vero facilis quaerat fuga temporibus. Praesentium expedita sequi repellat id. Corporis minima enim ex. Provident fugit nisi dignissimos nulla nam ipsum aliquam.",
    "date": "2002-08-18T04:56:07.000Z"
}