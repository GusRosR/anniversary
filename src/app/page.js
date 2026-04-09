"use client"

import { useState } from "react";
import { useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {

  const playKeySound = () => {
  const audio = new Audio("/type.mp3");
  audio.volume = 0.1;
  audio.play();
  };
  const startMusic = () => {
  if (!musicStarted) {
    const audio = new Audio("/love_me_like_you_do.mp3");
    audio.loop = true;
    audio.volume = 0.3;
    audio.play();
    setMusicStarted(true);
  }
};
  const [input, setInput] = useState("");
  const [mode, setMode] = useState("normal");
  const [musicStarted, setMusicStarted] = useState(false);
  const [awaitingCode, setAwaitingCode] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const [history, setHistory] = useState([]);
  const introLines = [
  "> Iniciando historia_de_amor.exe...",
  "> Cargando memorias...",
  "> Hola mi cielo, hoy es nuestro quinto aniversario de mes",
  "> y como sabes, me gusta hacer cosas originales, siempre voy a ser detallista contigo.",
  "> Hoy, te hice esta página sencilla pero llena de cosas importantes para mí y que creo",
  "> que te van a gustar. Lo hice interactivo para que tengas una experiencia diferente a sólo leer",
  "> Espero que te guste mi Pandita preciosa 🐼💝",
  "> Sistema listo. Escribe 'ayuda'"
];

const runIntro = async () => {
  setIsTyping(true);

  for (let line of introLines) {
    // agrega línea vacía
    setHistory(prev => [...prev, ""]);

    let current = "";

    for (let i = 0; i < line.length; i++) {
      current += line[i];

      setHistory(prev => {
        const updated = [...prev];
        updated[updated.length - 1] = current;
        return updated;
      });

      await new Promise(res => setTimeout(res, 20));
    }

    // pequeña pausa entre líneas (esto es CLAVE)
    await new Promise(res => setTimeout(res, 400));
  }

  setIsTyping(false);
};
  /*const [history, setHistory] = useState([
    "> Iniciando historia_de_amor.exe...",
    "> Cargando memorias...",
    "> Hola mi cielo, hoy es nuestro quinto aniversario de mes",
    "> y como sabes, me gusta hacer cosas originales, siempre voy a ser detallista contigo.",
    "> Hoy, te hice esta página sencilla pero llena de cosas importantes para mí y que creo",
    "> que te van a gustar. Lo hice interactivo para que tengas una experiencia diferente a sólo leer",
    "> Espero que te guste mi Pandita preciosa 🐼💝",
    "> Sistema listo. Escribe 'ayuda'"
  ]);*/

  useEffect(() => {
    runIntro();
  }, []);

  const commands = {
    ayuda: "Comandos disponibles: abrir_corazon, por_que_tu, mostrar_memorias, descifrar_carta, decision, secreto, amor",
  abrir_corazon: "Accediendo a mi centro emocional... Tú haces que todo se sienta bien, eres perfecta y, no necesito más tiempo que el que llevamos ahora para saber \nque eres tú la persona con la que quiero \npasar la eternidad, cada día mi corazón se convence más de que tú fuiste hecha para mí \ny que yo fui hecho para tí. Te adoro mi niña 💖",
    por_que_tu: "Analizando...\nNo fue casualidad.\nNo fue suerte.\nFuiste tú.\n La vida ya me había entregado a tí desde que nací, mi reina. \n\n ¿Qué te puedo decir mi Nanita hermosa? Hay tantos motivos por los cuales tú eres a quien quiero que, no me darían todos los libros del mundo para nombrar todos. \nEres amable, trabajadora, inteligente, carismática, alegre, con sentido del humor, responsable, valiente, esforzada, hermosa, preciosa, sexy, buena besadora, llevada, sencilla, juguetona, con espíritu aventurero, comprensiva, solidaria, empática, emocional, simplemente eres perfecta desde cualquier ángulo en el que yo te vea mi Pandita preciosa 👑💌",
    decision: "Elige un camino: 'felices' 💛 o 'profundos' 🌙",
    secreto: "Hay un código secreto... si lo descubres, desbloquearás algo especial 🔐. Pista: Desbloquea la PC que tenías que ahora tengo yo 🔢",
    mostrar_memorias: "Memoria 1: La primera vez que supe que eras especial... \nFue cuando ví por primera vez esos ojitos hermosos y tu sonrisa tan perfecta. \nNunca creí que iba a encontrar al amor de mi vida yendo a resolver un ticket de soporte, pero bien dicen que \nel verdadero amor se encuentra a veces de la forma más inesperada y, esta es uno de esos momentos✨ \n\n Memoria 2: Como ya te he dicho antes, el día que te quedaste dormida en mi pecho ha sido uno de los momentos más felices y al mismo tiempo de los más profundos de nuestra historia. \nSentir tu respiración tranquila, tu expresión tan relajada, nunca había sentido una necesidad tan grande de cuidar y hacer feliz a alguien como ese día",
    descifrar_carta: "Mensaje encriptado: Dxqtxh qxqfd wh exvtxh, huhv hadfwdphqwh or txh pl dopd txhuld hqfrqwudu. Pista: Encriptado César 🔒💘"
  };

  const glitchText = async (finalText) => {
  setIsTyping(true);

  const chars = "!<>-_\\/[]{}—=+*^?#________";
  let iterations = 0;

  const interval = setInterval(() => {
    setHistory(prev => {
      const updated = [...prev];
      let glitched = finalText
        .split("")
        .map((char, index) => {
          if (index < iterations) {
            return finalText[index];
          }
          return chars[Math.floor(Math.random() * chars.length)];
        })
        .join("");

      updated[updated.length - 1] = glitched;
      return updated;
    });

    if (iterations >= finalText.length) {
      clearInterval(interval);
      setIsTyping(false);
    }

    iterations += 1 / 2; // speed of reveal
  }, 30);
  };
  const typeLine = async (text) => {
  setIsTyping(true);

  let current = "";

  for (let i = 0; i < text.length; i++) {
    current += text[i];

    setHistory(prev => {
      const updated = [...prev];
      updated[updated.length - 1] = current;
      return updated;
    });

    // 🔊 optional typing sound
    playKeySound();

    await new Promise(res => setTimeout(res, 20));
  }

  setIsTyping(false);
};

  const handleCommand = () => {
  const cmd = input.toLowerCase();
  let response = commands[cmd] || "Comando no reconocido.";

  // 🔐 Secret code flow (has priority)
  if (awaitingCode) {
    if (cmd === "281125") { // ← puedes cambiar el código
      response = "Acceso concedido...\nAbriendo sorpresa final ❤️\nhttps://youtu.be/mqiStInbR-U";
    } else {
      response = "Código incorrecto... intenta de nuevo 💭";
    }
    setAwaitingCode(false);

  } else {

    // 🎮 Activate decision mode
    if (cmd === "decision") {
      setMode("decision");
    }

    // 🎮 Handle decision choices
    else if (mode === "decision") {
      if (cmd === "felices") {
        response = "Recuerdo feliz: ¿Recuerdas el día que nos estábamos dando besitos y... \nde lo mucho que te gustó, se te reinició el Windows? Jajajajajaja 😄💋";
        setMode("normal");
      } else if (cmd === "profundos") {
        response = "Recuerdo profundo: Luego de nuestra primera 'excursión' jajajaj, te quedaste dormida en mi pecho. \nDesde ese día, supe que sin importar el lugar, era a tí a quien siempre quería tener conmigo 💍💞";
        setMode("normal");
      }
    }

    // 🔐 Trigger secret input
    else if (cmd === "secreto") {
      response = "Hay un código secreto... si lo descubres, desbloquearás algo especial 🔐. Pista: Desbloquea la PC que tenías que ahora tengo yo 🔢";
      setAwaitingCode(true);
    }

    // 🧩 Encrypted message hint
    else if (cmd === "descifrar_carta") {
      response += "\nOtra pista: Desplaza las letras 3 posiciones atrás 😉";
    }

    // 💔 Emotional override
    else if (cmd === "amor") {
      response = "...\nError: no es posible cuantificar este sentimiento...\nPorque lo que siento por ti no es algo que pueda medir. \nSé que no soy el mejor expresando mis sentimientos pero, te prometo que cada día trato de enfrentar mis miedos en ese aspecto y, todos los días mi objetivo es hacerte la mujer más feliz del mundo, que todos los días \nsepas que tienes a alguien que te ama, que te adora y para quien es importante todo lo que sientas. Sabes que mi alma es de científico y todo lo quiero medir y cuantificar pero, el amor que siento por tí, es algo que ya he dejado de tratar de medir y simplemente sé que es real y que es muchísimo más de lo que puedo medir 📏💋.";

      setHistory(prev => [...prev, `> ${input}`, ""]);
      setInput("");

      
      glitchText(response);
      return;
    }
  }

  setHistory(prev => [...prev, `> ${input}`, ""]);
  setInput("");

  // typing effect
  typeLine(response);
};
  return (
    <div className="bg-black text-green-400 h-screen p-6 font-mono"
     style={{ textShadow: "0 0 5px #00ff00" }}>
      <div className="max-w-2xl mx-auto">
        {history.map((line, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {line}
          </motion.div>
        ))}

        <div className="flex mt-4">
          <span>&gt;</span>
          <input
            disabled={isTyping}
            className="bg-black outline-none ml-2 flex-1"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                startMusic(); // 👈 starts music only once
                handleCommand();
              }
            }}
          />
        </div>
      </div>
    </div>
  );
}
