export const isVideo = (src) => /\.(mp4|webm|mov)(\?.*)?$/i.test(String(src || ''));
