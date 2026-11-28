const Navigation = () => {
    return (
        <nav class="navbar navbar-expand-lg navbar-dark bg-primary px-4">
            <a class="navbar-brand" href="#">
                My Notes App
            </a>
            <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav">
                    <li class="nav-item active">
                        <a class="nav-link" href="/">
                            <i className="bi bi-house-door-fill pe-2"></i>
                            All Notes
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/">
                            <i className="bi bi-plus-lg pe-2"></i>
                            Add Note
                        </a>
                    </li>
                    <li class="nav-item">
                        <a class="nav-link" href="/categories">
                            <i className="bi bi-diamond-fill pe-2"></i>
                            Categories
                        </a>
                    </li>
                </ul>
            </div>
        </nav>
    );
};
export default Navigation;
