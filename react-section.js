function ConsejoReact() {
  const consejos = [
    "Respira profundamente durante un minuto.",
    "Date permiso de descansar sin culpa.",
    "Hablar de lo que sientes también es sanarte.",
    "Pequeños pasos también son progreso.",
    "Cuida tu mente como cuidas tu cuerpo."
  ];

  const [mensaje, setMensaje] = React.useState(consejos[0]);

  function cambiarConsejo() {
    const indice = Math.floor(Math.random() * consejos.length);
    setMensaje(consejos[indice]);
  }

  return (
    <div className="react-box">
      <h2>Consejo interactivo (React)</h2>
      <p>{mensaje}</p>
      <button onClick={cambiarConsejo}>
        Nuevo consejo
      </button>
    </div>
  );
}

const root = ReactDOM.createRoot(
  document.getElementById("react-root")
);
root.render(<ConsejoReact />);
