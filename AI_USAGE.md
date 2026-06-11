# AI Usage Declaration

Project: GemStone AI Advisor

This project includes code and modules that were generated or assisted by an AI code assistant. The AI provided project scaffolding, example implementations, and documentation. This file explains what the AI contributed and how to responsibly use the generated code.

What the AI contributed
- Repository scaffolding and folder structure for backend and frontend.
- Express API endpoints and controllers for gemstone recommendations.
- PostgreSQL schema (SQL) for the `recommendations` table.
- Vite + React frontend with Tailwind CSS and Framer Motion components.
- Example Postman collection and deployment guidance.

Limitations and responsibilities
- The AI-generated code is a starting point and may require security, performance, and correctness reviews before production use.
- Secrets and environment variables (e.g., `DATABASE_URL`) must be set and managed securely by the project maintainer. Do not commit secrets to version control.
- Validate and sanitize all external inputs (the project includes basic sanitization but further validation may be needed per your use case).
- The AI may have omitted project-specific configuration (CI, infra-as-code, exact production settings). Treat the generated files as templates.

Licensing and attribution
- The code generated in this repository is offered without warranty. Use and adapt under your project's chosen license.

OpenAI and third-party services
- If you integrate OpenAI or other paid APIs, ensure API keys are stored as environment variables and not committed to source control.

Security best practices
- Rotate and store secrets in a secure secret manager.
- Use HTTPS in production and configure CORS to only allow trusted origins.
- Review dependencies for vulnerabilities before deploying.

If you want, I can now add an explicit OpenAI integration service, implement JWT auth, or harden the deployment configuration.
