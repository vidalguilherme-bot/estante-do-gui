import { useState } from "react";
import * as XLSX from "xlsx";

export default function App() {
  const [discos, setDiscos] = useState([]);
  const [disco, setDisco] = useState(null);

  const carregar = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();
    reader.onload = (evt) => {
      const data = new Uint8Array(evt.target.result);
      const wb = XLSX.read(data, { type: "array" });
      const sheet = wb.Sheets[wb.SheetNames[0]];
      const json = XLSX.utils.sheet_to_json(sheet);
      const lista = json.map(i => ({
        artista: i.Artista || i.Artist,
        album: i.Álbum || i.Album || i.Title
      }));
      setDiscos(lista);
    };
    reader.readAsArrayBuffer(file);
  };

  const sortear = () => {
    if (!discos.length) return;
    const r = discos[Math.floor(Math.random()*discos.length)];
    setDisco(r);
  };

  return (
    <div style={{padding:20,textAlign:"center"}}>
      <h1>🎧 Estante do Gui</h1>
      <input type="file" onChange={carregar} />
      <br/><br/>
      <button onClick={sortear}>🎰 Sortear Disco</button>
      {disco && (
        <div style={{marginTop:20}}>
          <h2>{disco.album}</h2>
          <p>{disco.artista}</p>
        </div>
      )}
    </div>
  );
}
