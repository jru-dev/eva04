import { useState } from "react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    let newErrors = {};
    if (!form.name) newErrors.name = "Nombre requerido";
    if (!form.email) newErrors.email = "Email requerido";
    if (!form.message) newErrors.message = "Mensaje requerido";

    setErrors(newErrors);

    if (Object.keys(newErrors).length === 0) alert("Mensaje enviado!");
  };

  return (
    <div className="card p-4 shadow-sm">
      <h2 className="mb-3">Contacto</h2>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            type="text"
            name="name"
            className="form-control"
            onChange={handleChange}
          />
          {errors.name && <small className="text-danger">{errors.name}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className="form-control"
            onChange={handleChange}
          />
          {errors.email && <small className="text-danger">{errors.email}</small>}
        </div>

        <div className="mb-3">
          <label className="form-label">Mensaje</label>
          <textarea
            name="message"
            className="form-control"
            rows="4"
            onChange={handleChange}
          ></textarea>
          {errors.message && (
            <small className="text-danger">{errors.message}</small>
          )}
        </div>

        <button className="btn btn-success w-100">Enviar</button>
      </form>
    </div>
  );
}
