const Categories = ({ categories }) => {
    return (
        <div className="container mt-4">
            <div className="row">
                <div className="col-lg-6">
                    <h1>Manage Categories ({categories.length})</h1>
                </div>
            </div>
            <div className="row mt-4">
                <div className="col-lg-12 mx-auto">
                    <div className="card">
                        <div className="card-body">
                            <h5 className="card-title">Add New Category</h5>
                            <form>
                                <div className="mb-3">
                                    <input type="text" className="form-control" placeholder="Enter category name" id="category" />
                                </div>
                                <button type="submit" className="btn btn-primary">
                                    Add Category
                                </button>
                            </form>
                        </div>
                    </div>
                    <div className="card mt-4">
                        <div className="card-body">
                            <h5 className="card-title">Existing Categories</h5>
                            <ul className="list-group list-group-flush">
                                {categories.map((cat) => (
                                    <li key={cat.id} className="list-group-item d-flex justify-content-between align-items-center">
                                        {cat.label}
                                        <div className="btn-group" role="group" aria-label="Category Actions">
                                            <button className="btn btn-outline-secondary btn-sm me-2">
                                                <span className="bi bi-pencil-fill"></span>
                                            </button>
                                            <button className="btn btn-outline-danger btn-sm">
                                                <span className="bi bi-trash-fill"></span>
                                            </button>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};
export default Categories;
