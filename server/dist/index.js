"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const helmet_1 = __importDefault(require("helmet"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = require("dotenv");
const path_1 = require("path");
const error_1 = require("./middleware/error");
const auth_1 = require("./middleware/auth");
const auth_2 = __importDefault(require("./routes/auth"));
const diagrams_1 = __importDefault(require("./routes/diagrams"));
const auth_3 = require("./services/auth");
(0, dotenv_1.config)();
const app = (0, express_1.default)();
const port = process.env.PORT || 3001;
// Initialize auth service
const authService = new auth_3.AuthService();
authService.initializeAdmin().catch(console.error);
// Middleware
app.use((0, helmet_1.default)({
    contentSecurityPolicy: {
        directives: {
            ...helmet_1.default.contentSecurityPolicy.getDefaultDirectives(),
            "script-src": ["'self'", "'unsafe-inline'"],
            "style-src": ["'self'", "'unsafe-inline'", "https://cdn.jsdelivr.net"],
        },
    },
}));
app.use((0, cors_1.default)());
app.use((0, morgan_1.default)('dev'));
app.use(express_1.default.json());
// Serve static files
app.use(express_1.default.static((0, path_1.join)(__dirname, '../../public')));
// Public routes
app.use('/api/auth', auth_2.default);
// Protected routes
app.use('/api/diagrams', auth_1.auth, diagrams_1.default);
// Serve index.html for the root route (login page)
app.get('/', (req, res) => {
    res.sendFile((0, path_1.join)(__dirname, '../../public/index.html'));
});
// Protected dashboard route
app.get('/dashboard', auth_1.auth, (req, res) => {
    res.sendFile((0, path_1.join)(__dirname, '../../public/dashboard.html'));
});
// Error handling
app.use(error_1.errorHandler);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
