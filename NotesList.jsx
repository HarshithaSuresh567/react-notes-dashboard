import { useContext } from "react";
import { NotesContext } from "../context/NotesContext.jsx";

const NotesList = ({ selected, setSelected }) => {
    const { notes } = useContext(NotesContext);

    return (
        <ul>
            {notes.map((note, index) => (
                <li
                key={index}
                onClick={() =>
                    setSelected(index)}
                    style={{
                        curser: "pointer",
                        background: selected === index ? "yellow": "white",
                        padding:"5px",
                        margin:"5px"
                    }}
                >
                    {note}
                </li>
            ))}
        </ul>
    );
    
};

export default NotesList;