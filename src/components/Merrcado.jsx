export default function Mercado({ info }) {

    if (!info || typeof info !== "object") return null;

    const precio = Number(info.precio || 0);
    const precioOriginal = Number(info.precioOriginal || 0);

    const tieneDescuento =
        precioOriginal > 0 && precioOriginal > precio;

    const descuento = tieneDescuento
        ? Math.round(100 - (precio / precioOriginal) * 100)
        : 0;

    return (
        <div style={{
            height: "400px",
            width: "250px",
            backgroundColor: "#ffffff",
            border: "1px solid black",
            borderRadius: "10px",
            boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
            overflow: "hidden"
        }}>

            <img
                style={{
                    width: "100%",
                    height: "50%",
                    objectFit: "cover"
                }}
                src={info.imagen || "https://via.placeholder.com/250"}
                alt={info.nombre || "producto"}
            />

            <div style={{
                height: "50%",
                backgroundColor: "#d3cfcf",
                display: "flex",
                flexDirection: "column",
                gap: "5px",
                padding: "10px"
            }}>

                <div style={{ fontSize: "20px", fontWeight: "bold" }}>
                    {info.nombre || "Sin nombre"}
                </div>

                <div style={{ fontSize: "14px" }}>
                    {info.descripcion || "Sin descripción"}
                </div>

                {tieneDescuento && (
                    <div style={{
                        textDecoration: "line-through",
                        color: "#555"
                    }}>
                        R${precioOriginal.toFixed(2)}
                    </div>
                )}

                <div style={{
                    color: "green",
                    fontSize: "24px",
                    display: "flex",
                    gap: "10px",
                    alignItems: "center"
                }}>
                    <span>R${precio.toFixed(2)}</span>

                    {tieneDescuento && (
                        <span style={{
                            backgroundColor: "#2d573b",
                            color: "#fff",
                            padding: "3px 6px",
                            borderRadius: "6px",
                            fontSize: "14px"
                        }}>
                            {descuento}% OFF
                        </span>
                    )}
                </div>

            </div>
        </div>
    );
}