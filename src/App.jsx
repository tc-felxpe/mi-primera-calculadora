import { useState } from 'react';
import './App.css';

const Boton = ({ etiqueta, onClick, claseExtra = "" }) => {
  return (
    <button className={`boton ${claseExtra}`} onClick={() => onClick(etiqueta)}>
      {etiqueta}
    </button>
  );
};

function App() {
  const [actual, setActual] = useState('0');
  const [anterior, setAnterior] = useState(null);
  const [operacion, setOperacion] = useState(null);

  const clickNumero = (num) => {
    if (actual === '0') {
      setActual(num);
    } else {
      setActual(actual + num);
    }
  };

  const clickOperador = (op) => {
    setOperacion(op);
    setAnterior(actual);
    setActual('0');
  };

  const calcular = () => {
    if (!operacion || !anterior) return;
    
    let res = 0;
    let num1 = parseFloat(anterior);
    let num2 = parseFloat(actual);

    if (operacion === '+') res = num1 + num2;
    if (operacion === '-') res = num1 - num2;
    if (operacion === 'x') res = num1 * num2;
    if (operacion === '/') res = num1 / num2;

    setActual(res.toString());
    setAnterior(null);
    setOperacion(null);
  };

  const borrar = () => {
    setActual('0');
    setAnterior(null);
    setOperacion(null);
  };

  return (
    <div className="contenedor-principal">
      <div className="calculadora">
        <div className="pantalla">
          <div className="operacion-previa">
            {anterior} {operacion}
          </div>
          <div className="valor-actual">{actual}</div>
        </div>
        
        <div className="teclado">
          <Boton etiqueta="C" onClick={borrar} claseExtra="boton-limpiar" />
          <Boton etiqueta="/" onClick={clickOperador} claseExtra="boton-operador" />
          
          <Boton etiqueta="7" onClick={clickNumero} />
          <Boton etiqueta="8" onClick={clickNumero} />
          <Boton etiqueta="9" onClick={clickNumero} />
          <Boton etiqueta="x" onClick={clickOperador} claseExtra="boton-operador" />
          
          <Boton etiqueta="4" onClick={clickNumero} />
          <Boton etiqueta="5" onClick={clickNumero} />
          <Boton etiqueta="6" onClick={clickNumero} />
          <Boton etiqueta="-" onClick={clickOperador} claseExtra="boton-operador" />
          
          <Boton etiqueta="1" onClick={clickNumero} />
          <Boton etiqueta="2" onClick={clickNumero} />
          <Boton etiqueta="3" onClick={clickNumero} />
          <Boton etiqueta="+" onClick={clickOperador} claseExtra="boton-operador" />
          
          <Boton etiqueta="0" onClick={clickNumero} claseExtra="boton-cero" />
          <Boton etiqueta="." onClick={clickNumero} />
          <Boton etiqueta="=" onClick={calcular} claseExtra="boton-igual" />
        </div>
      </div>
    </div>
  );
}

export default App;