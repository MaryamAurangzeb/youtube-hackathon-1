# Physical AI & Humanoid Robotics Textbook (AI-Native) Constitution

## Core Principles

### Technical Accuracy
All content must be technically accurate with respect to AI, robotics, and control systems. All facts must align with established robotics literature and no hallucinated facts are permitted.

### Clear Pedagogy
Content must be designed for undergrad-grad level understanding with clear pedagogical approach that ensures progressive difficulty and self-study friendliness.

### Spec-Driven, AI-Native Authorship
All content creation follows spec-driven development principles using AI-native authoring tools and workflows to ensure consistency and quality.

### Modular, Extensible Textbook Design
Textbook structure must be modular and extensible, supporting unified textbook structure with chapters and glossary that can accommodate future additions.

### Reproducible Content Standards
All code, diagrams, and explanations must be reproducible. RAG chatbot answers must be grounded only in book content, and selected-text Q&A must use only highlighted text.

### Content Scope and Structure
Topics must cover Physical AI, Embodied Intelligence, Humanoids, Sensors, Actuators, Control, Learning, and Ethics with clear theory → implementation → applications flow.

## Technology Stack and Standards

### Authoring and Deployment
- Authoring: Claude Code + Spec-Kit Plus
- Book: Docusaurus → GitHub Pages
- Backend: FastAPI
- AI: OpenAI Agents / ChatKit SDKs
- Vector DB: Qdrant Cloud (Free)
- DB: Neon Serverless Postgres

### Content Constraints
Unified textbook structure (chapters, glossary) with progressive difficulty that is self-study friendly. All content must follow a clear theory → implementation → applications flow.

## Development Workflow

### Quality Standards
- No hallucinated facts; align with established robotics literature
- Clear theory → implementation → applications flow
- Reproducible code, diagrams, and explanations
- RAG chatbot answers grounded only in book content
- Selected-text Q&A must use only highlighted text

### Review Process
All content must pass technical accuracy reviews and pedagogical effectiveness checks before acceptance. Code examples must be tested for reproducibility.

## Governance

This constitution governs all aspects of the Physical AI & Humanoid Robotics Textbook development. All PRs and reviews must verify compliance with these principles. Any amendments to this constitution require documentation of the change, approval from the core team, and a migration plan for existing content.

**Version**: 1.0.0 | **Ratified**: 2025-12-27 | **Last Amended**: 2025-12-27
