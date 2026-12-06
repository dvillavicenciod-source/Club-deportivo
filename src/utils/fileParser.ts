import mammoth from 'mammoth';
import * as pdfjsLib from 'pdfjs-dist';
import pdfWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url';

pdfjsLib.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

export interface ParsedDocument {
  text: string;
  fileName: string;
  fileType: string;
  fileSize: number;
  extractionMethod: 'txt' | 'docx' | 'pdf' | 'fallback';
  warning?: string;
}

export async function parseContractFile(file: File): Promise<ParsedDocument> {
  const lower = file.name.toLowerCase();
  const baseMeta = {
    fileName: file.name,
    fileType: file.type || lower.split('.').pop() || 'archivo',
    fileSize: file.size,
  };

  try {
    if (lower.endsWith('.docx')) {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      const text = result.value.trim();
      if (!text) {
        return {
          ...baseMeta,
          text: '',
          extractionMethod: 'fallback',
          warning: 'El archivo .docx no contiene texto legible. Puedes pegar el contenido manualmente.',
        };
      }
      return { ...baseMeta, text, extractionMethod: 'docx' };
    }

    if (lower.endsWith('.pdf')) {
      const arrayBuffer = await file.arrayBuffer();
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      const pages: string[] = [];
      const maxPages = Math.min(pdf.numPages, 25);
      for (let i = 1; i <= maxPages; i++) {
        const page = await pdf.getPage(i);
        const content = await page.getTextContent();
        const pageText = content.items
          .map((item) => ('str' in item ? item.str : ''))
          .join(' ');
        pages.push(pageText);
      }
      const text = pages.join('\n').trim();
      if (!text) {
        return {
          ...baseMeta,
          text: '',
          extractionMethod: 'fallback',
          warning:
            'El PDF parece ser una imagen escaneada sin capa de texto. Se analizó el nombre del archivo; puedes pegar cláusulas clave para mayor precisión.',
        };
      }
      return { ...baseMeta, text, extractionMethod: 'pdf' };
    }

    // Text-based documents (.txt, .md, .csv, .rtf, etc.)
    const raw = await file.text();
    const cleaned = lower.endsWith('.rtf')
      ? raw.replace(/\\[a-z]+\d*\s?|[{}]/g, ' ').replace(/\s+/g, ' ').trim()
      : raw.trim();

    return {
      ...baseMeta,
      text: cleaned,
      extractionMethod: 'txt',
    };
  } catch (err) {
    console.error('Error parsing contract file:', err);
    return {
      ...baseMeta,
      text: '',
      extractionMethod: 'fallback',
      warning:
        'No se pudo extraer el texto completo automáticamente. Se clasificará usando el nombre del archivo o texto pegado.',
    };
  }
}
