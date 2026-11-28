import { useNavigate } from "react-router";
const Home = ({ notes, categories }) => {
    const navigate = useNavigate();

    const goToEdit = (id) => {
        navigate(`/edit/${id}`);
    };
    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-lg-4">
                    <h1>All Notes ({notes.length})</h1>
                </div>
                <div className="col-lg-8 d-flex justify-content-end">
                    <select name="category" id="category" className="form-select w-auto">
                        <option value="all">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat.id} value={cat.id}>
                                {cat.label}
                            </option>
                        ))}
                    </select>
                    <select name="sortby" id="sortby" className="ms-4 form-select w-auto">
                        <option value="last_updated">Last Updated</option>
                    </select>
                </div>
            </div>
            <div className="row mt-4">
                {notes.map((note, index) => (
                    <div className="col-lg-3 mb-4" key={index}>
                        <div className="card">
                            <div className="card-body">
                                <h5 className="card-title">{note.title}</h5>
                                <h6 className="card-subtitle mb-2 text-muted">
                                    {" "}
                                    <span className="badge bg-secondary">{note.category}</span>
                                </h6>
                                <p className="text-muted small">Updated: {new Date(note.timestamp).toLocaleString()}</p>
                                <button className="btn btn-outline-primary btn-sm me-2" onClick={() => goToEdit(note.id)}>
                                    <span className="bi bi-pencil-fill"></span> Edit
                                </button>
                                <button className="btn btn-outline-danger btn-sm">
                                    <span className="bi bi-trash-fill"></span> Delete
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};
export default Home;
