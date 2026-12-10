/**
 * Triggers a browser file download from in-memory content.
 * @param {string} filename
 * @param {string} content
 * @param {string} mimeType
 */
function triggerDownload(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Formats rows and headers into an RFC-4180 CSV string and downloads it.
 * @param {string} filename
 * @param {string[]} headers
 * @param {Array<Array<unknown>>} rows
 */
export function downloadCsv(filename, headers, rows) {
  const csvContent = [headers, ...rows]
    .map((row) => row.map((v) => `"${String(v ?? '').replace(/"/g, '""')}"`).join(','))
    .join('\n');
  triggerDownload(filename, csvContent, 'text/csv;charset=utf-8;');
}

/**
 * Serializes data as formatted JSON and downloads it.
 * @param {string} filename
 * @param {unknown} data
 */
export function downloadJson(filename, data) {
  triggerDownload(filename, JSON.stringify(data, null, 2), 'application/json');
}
