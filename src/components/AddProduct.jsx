import { useState, useRef } from "react";
import { collection, addDoc, deleteDoc} from "firebase/firestore";
import { db } from "../firebase";

export default function AddProduct() {

    const [form, setForm] = useState({
        nombre: "",
        descripcion: "",
        precio: "",
        precioOriginal: ""
    });

    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);

    const fileInputRef = useRef();

    function handleChange(e) {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    }

    function handleFile(e) {
        setFile(e.target.files[0]);
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!file) {
            alert("Selecciona una imagen");
            return;
        }

        if (!form.nombre || !form.precio) {
            alert("Faltan campos obligatorios");
            return;
        }

        try {
            setLoading(true);

            // 🔥 1. Subir imagen a Cloudinary
            const data = new FormData();
            data.append("file", file);
            data.append("upload_preset", "productos_preset"); // tu preset
const res = await fetch(
    "https://api.cloudinary.com/v1_1/dgc9aftk8/image/upload",
    {
        method: "POST",
        body: data
    }
);
           
        

            const fileData = await res.json();

            const imageUrl = fileData.secure_url;

            // 🔥 2. Guardar en Firestore
            await addDoc(collection(db, "itens"), {
                nombre: form.nombre,
                descripcion: form.descripcion,
                precio: Number(form.precio),
                precioOriginal: Number(form.precioOriginal) || 0,
                imagen: imageUrl,
                createdAt: Date.now()
            });

            alert("Producto creado ✅");

            setForm({
                nombre: "",
                descripcion: "",
                precio: "",
                precioOriginal: ""
            });

            setFile(null);
            fileInputRef.current.value = "";

        } catch (error) {
            console.error(error);
            alert("Error al subir ❌");
        } finally {
            setLoading(false);
        }
    }

    return (
        <form onSubmit={handleSubmit} style={{
            display: "flex",
            flexDirection: "column",
            gap: "10px",
            maxWidth: "300px",
            margin: "20px auto"
        }}>

            <input name="nombre" placeholder="Nombre" value={form.nombre} onChange={handleChange} />
            <input name="descripcion" placeholder="Descripción" value={form.descripcion} onChange={handleChange} />

            <input type="file" accept="image/*" onChange={handleFile} ref={fileInputRef} />

            <input name="precio" type="number" placeholder="Precio" value={form.precio} onChange={handleChange} />
            <input name="precioOriginal" type="number" placeholder="Precio original" value={form.precioOriginal} onChange={handleChange} />

            <button type="submit" disabled={loading}>
                {loading ? "Subiendo..." : "Guardar producto"}
            </button>

        </form>
    );
}