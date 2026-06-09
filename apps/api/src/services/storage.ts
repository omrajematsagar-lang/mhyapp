import fs from 'fs';
import path from 'path';
import AWS from 'aws-sdk';
import PDFDocument from 'pdfkit';

const uploadsFolder = path.resolve(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsFolder)) {
  fs.mkdirSync(uploadsFolder, { recursive: true });
}

const s3Config = {
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
  region: process.env.AWS_REGION
};

const s3 = new AWS.S3(s3Config);

export async function uploadFile(file: Express.Multer.File) {
  const key = `${Date.now()}-${file.originalname}`;
  const url = process.env.AWS_ACCESS_KEY_ID ? await uploadToS3(file.buffer, key, file.mimetype) : saveLocally(file.buffer, key);
  return { key, url, mimeType: file.mimetype, originalName: file.originalname };
}

function saveLocally(buffer: Buffer, key: string) {
  const filePath = path.join(uploadsFolder, key);
  fs.writeFileSync(filePath, buffer);
  return `/uploads/${key}`;
}

async function uploadToS3(buffer: Buffer, key: string, mimeType: string) {
  const bucket = process.env.UPLOAD_BUCKET;
  if (!bucket) {
    throw new Error('S3 upload bucket is not configured.');
  }
  const result = await s3
    .upload({ Bucket: bucket, Key: key, Body: buffer, ContentType: mimeType, ACL: 'private' })
    .promise();
  return result.Location;
}

export function createPdfStream(messages: Array<{ role: string; content: string; created_at: string }>) {
  const doc = new PDFDocument({ size: 'A4', margin: 40 });
  doc.fontSize(22).fillColor('#0f172a').text('Nova AI Conversation Export', { underline: true });
  doc.moveDown(1);

  messages.forEach((message) => {
    doc.fontSize(10).fillColor('#475569').text(`${new Date(message.created_at).toLocaleString()} · ${message.role}`, { continued: false });
    doc.moveDown(0.2);
    doc.fontSize(12).fillColor('#0f172a').text(message.content);
    doc.moveDown(0.8);
  });

  return doc;
}
