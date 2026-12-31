# App Routing & Pages Documentation

This application uses **React Router** (`react-router-dom`) with `React.lazy` code splitting, nested layouts, and role-aware route guards (`ProtectedRoute`).

## Architecture Overview

- **Root Layout:** All routes are nested under `./Layout`.
- **Code Splitting:** Every page and sub-panel (except `PageNotFound404`) is lazy-loaded via `React.lazy` and `@pages/*` path aliases.
- **Access Control:**
  - **Public routes:** Browsing, search, profiles, auth, and legal pages.
  - **Authenticated routes:** Mock exams and user settings wrapped in `<ProtectedRoute />`.
  - **Admin routes:** Content management and question uploads wrapped in `<ProtectedRoute requiredRole="admin" />`.
- **Fallback:** Unmatched paths (`*`) render `PageNotFound404` (`@pages/404`).

## Route Map

| Path                      | Access | Component / Layout   | Notes                                                           |
| :------------------------ | :----- | :------------------- | :-------------------------------------------------------------- |
| `/`                       | Public | `HomePage`           | Index route inside `Layout`                                     |
| `/signup`                 | Public | `SignupPage`         | Account registration                                            |
| `/login`                  | Public | `LoginPage`          | Authentication                                                  |
| `/practice`               | Public | `PracticePage`       | Redirects index to `topics` (`replace`)                         |
| `/practice/topics`        | Public | `TopicsPanel`        | Topic-based practice                                            |
| `/practice/exams`         | Public | `ExamsPanel`         | Exam-based practice                                             |
| `/topic/:topic`           | Public | `TopicPage`          | Single topic view                                               |
| `/exam/:examId`           | Public | `ExamPage`           | Redirects index to `info` (`replace`)                           |
| `/exam/:examId/info`      | Public | `ExamInfo`           | Exam overview                                                   |
| `/exam/:examId/questions` | Public | `ExamQuestions`      | Exam question bank                                              |
| `/question/:questionId`   | Public | `QuestionPage`       | Question detail view                                            |
| `/changelog`              | Public | `ChangelogPage`      | Release notes                                                   |
| `/search`                 | Public | `SearchPage`         | Global search                                                   |
| `/user/:username`         | Public | `ProfilePage`        | Public user profile                                             |
| `/mock/:ExamId`           | Auth   | `MockPage`           | Guarded by `<ProtectedRoute />`                                 |
| `/mock/:ExamId/start`     | Auth   | `StartPage`          | Mock exam lobby/start                                           |
| `/mock/:ExamId/questions` | Auth   | `QuestionsPage`      | Active mock test                                                |
| `/mock/:ExamId/result`    | Auth   | `ResultPage`         | Mock score & breakdown                                          |
| `/admin`                  | Admin  | `AdminPage`          | Guarded by `requiredRole="admin"`; index renders `AdminContent` |
| `/admin/new/question`     | Admin  | `UploadQuestionPage` | Question upload form                                            |
| `/settings`               | Auth   | `SettingsPage`       | Redirects index to `general` (`replace`)                        |
| `/settings/general`       | Auth   | `GeneralSettings`    | App preferences                                                 |
| `/settings/account`       | Auth   | `AccountSettings`    | Account management                                              |
| `/legal`                  | Public | `LegalPage`          | Parent layout (no index redirect defined)                       |
| `/legal/disclaimer`       | Public | `DisclaimerPage`     | Disclaimer                                                      |
| `/legal/terms-of-service` | Public | `TermsOfServicePage` | Terms of Service                                                |
| `/legal/privacy-policy`   | Public | `PrivacyPolicyPage`  | Privacy Policy                                                  |
| `*`                       | Public | `PageNotFound404`    | 404 fallback                                                    |

## Suggested Page Directory Structure

- [`pages/`](src/pages/)
  - [`404`](src/pages/404.tsx)
  - [`HomePage/`](src/pages/HomePage/)
  - [`SignupPage/`](src/pages/SignupPage/)
  - [`LoginPage/`](src/pages/LoginPage/)
  - [`PracticePage/`](src/pages/PracticePage/)
    - [`TopicsPanel`](src/pages/PracticePage/TopicsPanel.tsx)
    - [`ExamsPanel`](src/pages/PracticePage/ExamsPanel.tsx)
  - [`TopicPage/`](src/pages/TopicPage/)
  - [`ExamPage/`](src/pages/ExamPage/)
    - [`ExamInfo`](src/pages/ExamPage/ExamInfo.tsx)
    - [`ExamQuestions`](src/pages/ExamPage/ExamQuestions.tsx)
  - [`QuestionPage/`](src/pages/QuestionPage/)
  - [`ChangelogPage/`](src/pages/ChangelogPage/)
  - [`SearchPage/`](src/pages/SearchPage/)
  - [`ProfilePage/`](src/pages/ProfilePage/)
  - [`MockPage/`](src/pages/MockPage/)
    - [`StartPage`](src/pages/MockPage/StartPage.tsx)
    - [`QuestionsPage`](src/pages/MockPage/QuestionsPage.tsx)
    - [`ResultPage`](src/pages/MockPage/ResultPage.tsx)
  - [`AdminPage/`](src/pages/AdminPage/)
    - [`AdminContent`](src/pages/AdminPage/AdminContent.tsx)
    - [`UploadQuestionPage`](src/pages/AdminPage/UploadQuestionPage.tsx)
  - [`SettingsPage/`](src/pages/SettingsPage/)
    - [`GeneralSettings`](src/pages/SettingsPage/GeneralSettings.tsx)
    - [`AccountSettings`](src/pages/SettingsPage/AccountSettings.tsx)
  - [`LegalPage/`](src/pages/LegalPage/)
    - [`DisclaimerPage`](src/pages/LegalPage/DisclaimerPage.tsx)
    - [`TermsOfServicePage`](src/pages/LegalPage/TermsOfServicePage.tsx)
    - [`PrivacyPolicyPage`](src/pages/LegalPage/PrivacyPolicyPage.tsx)
