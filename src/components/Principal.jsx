import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "../firebase";
import ProductCard from "./ProductCard";

export default function Principal() {

    const [productos, setProductos] = useState([]);

    useEffect(() => {
        const q = query(
            collection(db, "itens"),
            orderBy("createdAt", "desc")
        );

        const unsubscribe = onSnapshot(q, (snapshot) => {
            const lista = snapshot.docs.map(doc => ({
                id: doc.id,
                ...doc.data()
            }));

            setProductos(lista);
        });

        return () => unsubscribe();
    }, []);

    return (
        <div style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "20px",
            justifyContent: "center"
        }}>
            {productos.map(prod => (
                <ProductCard key={prod.id} producto={prod} />
            ))}
        </div>
    );
}