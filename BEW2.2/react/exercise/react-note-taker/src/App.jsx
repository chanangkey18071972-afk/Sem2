import { useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Navigation from "./components/Navigation";
import Home from "./components/Home";
import EditNote from "./components/EditNote";
import Categories from "./components/Categories";

const App = () => {
    const [notes, setNotes] = useState([
        {
            id: 1,
            title: "Which theme should we pick?",
            category: "Ideas",
            content: "Pick a theme that we should follow",
            timestamp: "2026-08-02T10:00:00Z",
        },
        {
            id: 2,
            title: "Project making week",
            category: "Personal",
            content: "Do my project",
            timestamp: "2026-08-01T10:00:00Z",
        },
        {
            id: 3,
            title: "Assignment Sheets",
            category: "Work",
            content: "Remember to do assignment sheets",
            timestamp: "2026-08-01T10:00:00Z",
        },
    ]);
    const [categories, setCategories] = useState([
        {
            id: 1,
            label: "Personal",
        },
        {
            id: 2,
            label: "Work",
        },
        {
            id: 3,
            label: "Ideas",
        },
    ]);

    const newCategory = (cat) => {
        setCategories([
            ...categories,
            {
                id: categories.length + 1,
                label: cat,
            },
        ]);
    };
    const removeCategory = (id) => {
        setCategories(categories.filter((cat) => cat.id !== id));
    };
    const newNote = (note) => {
        setNotes([...notes, note]);
    };
    const removeNote = (id) => {
        setNotes(notes.filter((note) => note.id !== id));
    };
    return (
        <BrowserRouter>
            <Navigation />
            <Routes>
                <Route path="/" element={<Home notes={notes} categories={categories} />}></Route>
                <Route path="/add" element={<h1>Add Note</h1>}></Route>
                <Route path="/edit/:id" element={<EditNote notes={notes} categories={categories} />}></Route>
                <Route path="/categories" element={<Categories categories={categories} />}></Route>
            </Routes>
        </BrowserRouter>
    );
};

export default App;
