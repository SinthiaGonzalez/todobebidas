import { createInterface } from 'node:readline/promises';
import { Writable } from 'node:stream';

/** Pide los datos en la terminal. La contraseña no se ve al escribirla. */
export async function preguntarCuenta(entrada: NodeJS.ReadableStream, salida: NodeJS.WritableStream) {
  let oculto = false;
  const pantalla = new Writable({
    write(trozo, _codificacion, listo) {
      if (!oculto) salida.write(trozo);
      listo();
    },
  });
  const terminal = createInterface({ input: entrada, output: pantalla, terminal: true });

  async function preguntarOculto(pregunta: string): Promise<string> {
    const respuesta = terminal.question(pregunta); // muestra la pregunta...
    oculto = true; // ...y deja de mostrar lo que se escribe
    try {
      return await respuesta;
    } finally {
      oculto = false;
      salida.write('\n');
    }
  }

  try {
    const nombre = await terminal.question('Nombre: ');
    const email = await terminal.question('Email: ');
    const contrasena = await preguntarOculto('Contraseña (no se verá al escribir): ');
    const repetida = await preguntarOculto('Repite la contraseña: ');
    if (contrasena !== repetida) throw new Error('Las contraseñas no coinciden');
    return { nombre, email, contrasena };
  } finally {
    terminal.close();
  }
}
