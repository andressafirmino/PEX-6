import path from 'path';
import { cloudinary, configureCloudinary } from '@/config/cloudinary';
import { ProductCategory } from '@/protocols';

let configured = false;

function ensureConfigured(): void {
  if (!configured) {
    configureCloudinary();
    configured = true;
  }
}

type UploadSource =
  | { kind: 'buffer'; buffer: Buffer; originalName: string }
  | { kind: 'path'; filePath: string };

async function uploadImage(
  source: UploadSource,
  type: ProductCategory,
): Promise<string> {
  ensureConfigured();

  const folder = `pex5/products/${type}`;
  const publicIdBase =
    source.kind === 'path'
      ? path.parse(source.filePath).name
      : path.parse(source.originalName).name;

  const options = {
    folder,
    public_id: publicIdBase,
    overwrite: true,
    resource_type: 'image' as const,
  };

  const result =
    source.kind === 'path'
      ? await cloudinary.uploader.upload(source.filePath, options)
      : await new Promise<{ secure_url: string }>((resolve, reject) => {
          cloudinary.uploader
            .upload_stream(options, (error, uploadResult) => {
              if (error || !uploadResult) {
                reject(error ?? new Error('Falha no upload para o Cloudinary.'));
                return;
              }
              resolve(uploadResult);
            })
            .end(source.buffer);
        });

  return result.secure_url;
}

async function uploadProductImageFromFile(
  file: Express.Multer.File,
  type: ProductCategory,
): Promise<string> {
  return uploadImage(
    { kind: 'buffer', buffer: file.buffer, originalName: file.originalname },
    type,
  );
}

async function uploadProductImageFromPath(
  filePath: string,
  type: ProductCategory,
): Promise<string> {
  return uploadImage({ kind: 'path', filePath }, type);
}

export const cloudinaryService = {
  uploadProductImageFromFile,
  uploadProductImageFromPath,
};
