export default function ProductCard({ producto }) {
    return (
        <div style={{
            border: "1px solid #ddd",
            borderRadius: "10px",
            padding: "10px",
            width: "200px",
            boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            display: "flex",
            flexDirection: "column",
            gap: "8px"
        }}>
            <img 
                src={producto.imagen} 
                alt={producto.nombre} 
                style={{ width: "100%", borderRadius: "8px" }}
            />

            <h3 style={{ fontSize: "16px" }}>{producto.nombre}</h3>

            <p style={{ fontSize: "14px", color: "#555" }}>
                {producto.descripcion}
            </p>

            <div>
                <strong>${producto.precio}</strong>
                {producto.precioOriginal > 0 && (
                    <span style={{
                        textDecoration: "line-through",
                        marginLeft: "8px",
                        color: "#999"
                    }}>
                        ${producto.precioOriginal}
                    </span>
                )}
            </div>
        </div>
    );
}