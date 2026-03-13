export default class Home {
    constructor() {
        document.title = "DevConnect | Home";
    }

    async getHtml() {
        return `
            <div class="home-view fade-in">
                <div class="hero">
                    <h1 class="hero-title">Welcome to the Single Page Application</h1>
                    <p class="hero-subtitle">
                        This view was dynamically generated via Javascript and injected into the DOM.
                        No page reloads occurred.
                    </p>
                    <a href="/register" class="btn-primary hero-btn" data-link>Test Complex Validation Form</a>
                </div>
                
                <div class="feature-grid">
                    <div class="feature-card">
                        <h3>⚡ Client-Side Routing</h3>
                        <p>Navigating between pages intercepts network requests and maps directly to Javascript modules.</p>
                    </div>
                    <div class="feature-card">
                        <h3>🛠️ Dynamic DOM Execution</h3>
                        <p>We are using <code>document.createElement</code> and Regex capabilities.</p>
                    </div>
                </div>
            </div>
        `;
    }
}
