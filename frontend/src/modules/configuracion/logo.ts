/** Preparación del logo que sube cada negocio. */

/** Lado máximo del logo guardado: alcanza para el menú y pesa pocos KB. */
const MAX_SIDE = 160;
/** Tamaño máximo del archivo original: 5 MB. */
const MAX_FILE_BYTES = 5 * 1024 * 1024;

/**
 * Achica la imagen elegida y la devuelve como data URL (PNG, conserva la
 * transparencia). Se guarda achicada porque el navegador tiene poco espacio.
 *
 * @param file Imagen elegida en el selector de archivos.
 * @returns La imagen achicada como texto ("data:image/png;base64,…"), lista para guardar.
 * @throws Error con un mensaje para mostrar si no es una imagen, pesa mucho o no se puede leer.
 */
export async function prepareLogo(file: File): Promise<string> {
  if (!file.type.startsWith("image/")) throw new Error("El archivo tiene que ser una imagen.");
  if (file.size > MAX_FILE_BYTES) throw new Error("La imagen pesa más de 5 MB. Probá con una más chica.");

  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode().catch(() => {
      throw new Error("No se pudo leer la imagen. Probá con un PNG o JPG.");
    });

    // Factor de achique para que el lado más largo mida como mucho MAX_SIDE (nunca agranda).
    const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
    // Se dibuja la imagen en un lienzo del tamaño nuevo y se exporta como PNG.
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
    canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
    canvas.getContext("2d")?.drawImage(image, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL("image/png");
  } finally {
    URL.revokeObjectURL(url);
  }
}
