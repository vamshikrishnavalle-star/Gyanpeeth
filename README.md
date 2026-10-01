Gyanpeeth is a UPSC exam-preparation web app. Learners enter through authentication and onboarding, then use a dashboard to reach syllabus content, practice and assessments, current affairs, writing preparation, progress tracking, and visual study tools. The visual engine combines map and history-timeline views with shared selection state; content pages organize subject-specific material. Firebase provides the evidenced authentication and profile-storage layer, while Gemini is identified by the practice component as its question-generation integration. Several page implementations are unsampled, so their internal dependencies are not inferred.

## Run Locally

**Prerequisites:**  Node.js


1. Install dependencies:
   `npm install`
2. Set the `GEMINI_API_KEY` in [.env.local](.env.local) to your Gemini API key
3. Run the app:
   `npm run dev`
