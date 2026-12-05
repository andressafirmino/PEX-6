import { invalidDataError } from '@/errors';
import { NextFunction, Request, Response } from 'express';
import multer from 'multer';

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/gif',
]);

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
  fileFilter: (_req, file, callback) => {
    if (!ALLOWED_MIME_TYPES.has(file.mimetype)) {
      callback(
        new Error('Formato de imagem inválido. Use JPEG, PNG, WEBP ou GIF.'),
      );
      return;
    }
    callback(null, true);
  },
});

export const uploadProductImage = upload.single('image');

export function requireProductImage(
  req: Request,
  _res: Response,
  next: NextFunction,
): void {
  if (!req.file) {
    throw invalidDataError('A imagem do produto é obrigatória.');
  }
  next();
}
