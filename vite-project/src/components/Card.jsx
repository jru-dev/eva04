export default function Card({ name, image, race, ki }) {
  return (
    <div className="col-md-4 col-lg-3 mb-4">
      <div className="card h-100 shadow-sm">

        {/* Imagen con tamaño uniforme */}
        <div
          className="d-flex justify-content-center align-items-center"
          style={{
            height: "280px",
            overflow: "hidden",
            background: "#f8f9fa",
            borderRadius: "10px"
          }}
        >
          <img
            src={image}
            alt={name}
            style={{
              maxHeight: "100%",
              width: "auto",
              objectFit: "contain"
            }}
          />
        </div>

        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <p className="card-text">
            <strong>Raza:</strong> {race}
          </p>
          <p className="card-text">
            <strong>Ki:</strong> {ki}
          </p>
        </div>

      </div>
    </div>
  );
}
