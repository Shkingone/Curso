import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";

import AddProduct from "./AddProduct";
import Mercado from "./Merrcado";

export default function Padre() {

    const [productos, setProductos] = useState([]);

    useEffect(() => {

        const q = query(
            collection(db, "itens"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const data = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            setProductos(data);
        });

        return () => unsubscribe();

    }, []);

    return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column" }}>

        <h1 style={{ textAlign: "center" }}>
            Mi Tienda 🔥
        </h1>

        <AddProduct />

       <div style={{
            flex: 1,
            overflowY: "auto", // 👈 scroll SOLO productos
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center",
            padding: "20px"
        }}>
            {productos.map(prod => (
                <Mercado key={prod.id} info={prod} />
            ))}
        </div>

    </div>
);
}