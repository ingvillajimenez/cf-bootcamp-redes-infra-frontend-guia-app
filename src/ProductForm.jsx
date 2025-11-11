import { useState } from "react";

function ProductForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(false);

  const sendData = async (e) => {
    e.preventDefault();

    setIsSubmitting(true);

    const response = await fetch("/product", {
      method: "POST",
      body: JSON.stringify({ name, email }),
    });

    const data = await response.json();
    console.log(data);

    if (response.ok) {
      setError(null);
      setSuccess(true);
    } else {
      setError(data.error);
    }

    setIsSubmitting(false);
    setName("");
    setEmail("");
  };

  return (
    <form
      onSubmit={sendData}
      className="flex flex-col gap-4 shadow-lg bg-black p-4 rounded-lg w-full max-w-lg"
    >
      <p className="text-xl font-bold mb-2">Recibe la guia en tu correo:</p>
      <div>
        <label htmlFor="name">Nombre:</label>
        <input
          className="block bg-slate-900 w-full px-4 py-2 rounded-md text-sm font-medium text-gray-300"
          type="text"
          disabled={isSubmitting}
          name="name"
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label htmlFor="email">Correo electronico:</label>
        <input
          className="block bg-slate-900 w-full px-4 py-2 rounded-md text-sm font-medium text-gray-300"
          type="email"
          disabled={isSubmitting}
          name="email"
          id="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button
        className="bg-red-500 text-white p-2 rounded-lg mt-4"
        type="submit"
      >
        {isSubmitting
          ? "Enviando... ⌛️"
          : success
          ? "Enviado ✅"
          : "Recibir gratis"}
      </button>
      {error && <p className="text-red-500">{error}</p>}
      {success && <p className="text-green-500">Gracias por tu interes</p>}
    </form>
  );
}

export default ProductForm;
