import type { ErrorRequestHandler, RequestHandler } from 'express';

/** Error previsto: su mensaje sí se puede enseñar a quien usa la app. */
export class ErrorApi extends Error {
  constructor(
    readonly estado: number,
    readonly codigo: string,
    mensaje: string,
  ) {
    super(mensaje);
  }
}

export const rutaNoEncontrada: RequestHandler = () => {
  throw new ErrorApi(404, 'RUTA_NO_ENCONTRADA', 'La ruta no existe');
};

/** Convierte cualquier error en la respuesta común. Express lo reconoce por sus cuatro parámetros. */
export const manejarErrores: ErrorRequestHandler = (error, _req, res, next) => {
  if (res.headersSent) return next(error);

  const { estado, codigo, message } = traducir(error);
  res.status(estado).json({ error: { codigo, mensaje: message } });
};

function traducir(error: unknown): ErrorApi {
  if (error instanceof ErrorApi) return error;

  // Errores que lanza Express cuando la petición está mal formada.
  const { status, type } = (error ?? {}) as { status?: unknown; type?: unknown };
  if (type === 'entity.parse.failed') {
    return new ErrorApi(400, 'JSON_NO_VALIDO', 'El JSON enviado no es válido');
  }
  if (typeof status === 'number' && status >= 400 && status < 500) {
    return new ErrorApi(status, 'PETICION_NO_VALIDA', 'La petición no es válida');
  }

  // Error inesperado: el detalle se queda en el servidor.
  console.error(error);
  return new ErrorApi(500, 'ERROR_INTERNO', 'Ha ocurrido un error inesperado');
}
