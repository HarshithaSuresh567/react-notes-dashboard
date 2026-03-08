import { createContext, useState, useEffect } from "react";

export const NotesContext = createContext();

export const NotesProvider = ({ children }) => {
    const [notes, setNotes] = useState([]);

    //load notes from localStorage when app loads
    useEffect(() => {
        const savedNotes = JSON.parse(localStorage.getItem("notes"));

        if (savedNotes) {
            setNotes(savedNotes);
        }
    }, []);

    //save notes to localStrage whenever notes change 
    useEffect(() => {
        localStorage.setItem("notes", JSON.stringify(notes));
    }, [notes]);

    const addNote = (note) => {
        setNotes([...notes, note]);
    };

    return (
        <NotesContext.Provider value={{ notes, addNote }}>{ children } </NotesContext.Provider>
    );

};