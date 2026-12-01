import multer from "multer";
import { fileTypeFromBuffer } from "file-type";
import path from "path";
import fs from "fs/promises";
import crypto from "crypto";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// File upload Path 
export const UPLOAD_DIR = path.resolve(__dirname, "../../uploads");

// set file size
const MAX_SIZE = 50 * 1024 * 1024;

// set the file types
const ALLOWED_FILE_TYPES = ["image/jpeg", "image/png", "image/webp"];

export const memoryUpload = multer({
    storage: multer.memoryStorage(),
    limits: { fileSize: MAX_SIZE },
});

export const processAndSaveFile = async (fileBuffer, originalName) => {
    const detectedType = await fileTypeFromBuffer(fileBuffer);

    if (!detectedType || !ALLOWED_FILE_TYPES.includes(detectedType.mime)) {
        throw new Error('Security Alert: File content mismatch. Malicious file suspected.')
    };

    await fs.mkdir(UPLOAD_DIR, { recursive: true });

    const secureFileName = `${crypto.randomUUID()} ${path.extname(originalName).trim().toLowerCase()}`;
    const secureFilePath = path.join(UPLOAD_DIR, secureFileName);
    await fs.writeFile(secureFilePath, fileBuffer);

    return {
        fileName: secureFileName,
        filePath: secureFilePath,
        mimeType: detectedType.mime
    };
};

export const deleteFile = async (fileIdentifier) => {
    if (!fileIdentifier) return false;

    try {
        const rawFileName = fileIdentifier.split("?")[0].split("#")[0].split("/").pop();
        if (!rawFileName) return false;

        const decodedFileName = decodeURIComponent(rawFileName);

        const possibleDirs = [
            UPLOAD_DIR,
            path.resolve("./uploads"),
            path.resolve(process.cwd(), "uploads"),
            path.resolve(process.cwd(), "backend", "uploads"),
        ];

        for (const dir of [...new Set(possibleDirs)]) {
            const targetPath = path.join(dir, decodedFileName);
            try {
                await fs.unlink(targetPath);
                return true;
            } catch (err) {
                if (err.code !== "ENOENT") {
                    console.error(`Error deleting file at ${targetPath}:`, err.message);
                }
            }
        }
    } catch (error) {
        console.error("Error processing file deletion:", error.message);
    }

    return false;
};
