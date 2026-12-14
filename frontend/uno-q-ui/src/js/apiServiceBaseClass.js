//Api service base class for other api services to utilize. Recipe API, Ai service class, etc...
class ApiService {
    constructor(baseURL = "") {
        this.url = baseURL;
        this.initialized = false;
        this.factory = null;
    }

    async init() {
        this.initialized = true;
    }
    setNewBaseURL(newURL) {
        this.url = newURL;
    }
    getURL() {
        return this.url;
    }
    getInit() {
        return this.initialized;
    }
    getFactory() {
        return this.factory;
    }
    setFactory(Factory) {
        this.factory = Factory;
    }
}

export default ApiService;