import { useState, useContext, useRef, useMemo, useEffect } from "react";
import { NotesContext } from "./context/NotesContext.jsx";
import NotesList from "./components/NotesList.jsx";

function App() {
  const { notes, addNote } = useContext(NotesContext);

  const [input, setInput] = useState("");
  const [selected, setSelected] = useState(null);

  const inputRef = useRef(null);

  //focus input when page loads
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  const handleAdd = () => {
    if (!input || input.trim() === "")
      return;
    addNote(input);
    setInput("");
  };

  //useMemo to calculate total notes
  const totalNotes = useMemo(() => {
    return notes.length;

  }, [notes]);

  return (
    < div style={{ padding: "20px" }}>
      <h1> Notes Dashboard </h1>
      <input
      ref={inputRef}
      type="text"
      placeholder="Enter note"
      value={input}
      onChange={(e) => setInput(e.targetValue)}
      />

      <button onClick={handleAdd} >Add Note</button>
      <h3> Total Notes: {totalNotes}</h3>

      <NotesList selected ={selected}
      setSelected={setSelected} />
    </div>
  );
 }

 export default App;