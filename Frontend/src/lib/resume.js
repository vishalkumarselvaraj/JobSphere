// Read the text of a PDF resume in the browser (pdf.js is loaded only when needed).
export async function readPdfText(file) {
  const pdfjs = await import('pdfjs-dist')
  const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url')
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default
  const task = pdfjs.getDocument({ data: await file.arrayBuffer() })
  const doc = await task.promise
  let text = ''
  const pages = Math.min(doc.numPages, 10)
  for (let i = 1; i <= pages; i++) {
    const page = await doc.getPage(i)
    const content = await page.getTextContent()
    text += content.items.map((it) => it.str || '').join(' ') + '\n'
  }
  await task.destroy()
  return text
}
