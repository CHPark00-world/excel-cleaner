import { useState } from "react";
import * as XLSX from "xlsx";
import { removeDuplicates, computeSums, type Row } from "./utils/cleanData";
import "./App.css";

function App() {
  const [originalCount, setOriginalCount] = useState(0);
  const [rows, setRows] = useState<Row[]>([]);
  const [sums, setSums] = useState<Record<string, number>>({});
  const [columns, setColumns] = useState<string[]>([]);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target!.result as ArrayBuffer);
      const wb = XLSX.read(data, { type: "array" });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const json: Row[] = XLSX.utils.sheet_to_json(ws);

      setOriginalCount(json.length);
      const cleaned = removeDuplicates(json);
      setRows(cleaned);
      setSums(computeSums(cleaned));
      setColumns(json.length > 0 ? Object.keys(json[0]) : []);
    };
    reader.readAsArrayBuffer(file);
  };

  const handleDownload = () => {
    const ws = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "Cleaned");
    XLSX.writeFile(wb, "cleaned.xlsx");
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Excel Cleaner</h1>

      <input type="file" accept=".xlsx" onChange={handleFile} />

      {rows.length > 0 && (
        <>
          <p>
            원본 행 수: <strong>{originalCount}</strong> / 중복 제거 후:{" "}
            <strong>{rows.length}</strong>
          </p>

          <table border={1} cellPadding={6} style={{ borderCollapse: "collapse", marginTop: "1rem", marginLeft: "auto", marginRight: "auto" }}>
            <thead>
              <tr>
                {columns.map((col) => (
                  <th key={col}>{col}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <tr key={i}>
                  {columns.map((col) => (
                    <td key={col}>{String(row[col] ?? "")}</td>
                  ))}
                </tr>
              ))}
              <tr style={{ fontWeight: "bold", backgroundColor: "#2c3e50", color: "#ffffff" }}>
                {columns.map((col, i) => (
                  <td key={col}>
                    {i === 0 ? "합계" : col in sums ? sums[col] : ""}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>

          <button onClick={handleDownload} style={{ marginTop: "1rem" }}>
            정리된 엑셀 다운로드
          </button>
        </>
      )}
    </div>
  );
}

export default App;
