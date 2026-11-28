import { useParams } from "react-router";
const EditNote = ({ notes, categories }) => {
    const { id } = useParams();
    const note = notes.find((note) => note.id === parseInt(id));
    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-lg-6">
                    <h1>Edit Note</h1>
                </div>
            </div>
            <div className="row mt-4 card p-4">
                <div className="col-lg-6">
                    <form>
                        <div className="mb-3">
                            <label htmlFor="title" className="form-label">
                                Title
                            </label>
                            <input type="text" className="form-control" id="title" value={note.title} />
                        </div>
                        <div className="mb-3">
                            <label htmlFor="category" className="form-label">
                                Category
                            </label>
                            <select name="category" id="category" className="form-select w-auto">
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id} selected={cat.label === note.category}>
                                        {cat.label}
                                    </option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label htmlFor="content" className="form-label">
                                Content
                            </label>
                            <textarea className="form-control" id="content" rows="5" value={note.content}></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary">
                            Save Changes
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};
export default EditNote;
