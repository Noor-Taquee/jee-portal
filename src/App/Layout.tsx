import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";

import PageLoader from "@components/PageLoader";
import ProtectedRoute from "./ProtectedRoute";

import PageNotFound404 from "@pages/404";

const SignupPage = lazy(() => import("@pages/SignupPage"));
const LoginPage = lazy(() => import("@pages/LoginPage"));

const HomePage = lazy(() => import("@pages/HomePage"));

const PracticePage = lazy(() => import("@pages/PracticePage"));
const TopicsPanel = lazy(() => import("@pages/PracticePage/TopicsPanel"));
const ExamsPanel = lazy(() => import("@pages/PracticePage/ExamsPanel"));

const TopicPage = lazy(() => import("@pages/TopicPage"));

const ExamPage = lazy(() => import("@pages/ExamPage"));
const ExamInfo = lazy(() => import("@pages/ExamPage/ExamInfo"));
const ExamQuestions = lazy(() => import("@pages/ExamPage/ExamQuestions"));

const QuestionPage = lazy(() => import("@pages/QuestionPage"));

const ChangelogPage = lazy(() => import("@pages/ChangelogPage"));

const SearchPage = lazy(() => import("@pages/SearchPage"));

const ProfilePage = lazy(() => import("@pages/ProfilePage"));

const MockPage = lazy(() => import("@pages/MockPage"));
const StartPage = lazy(() => import("@pages/MockPage/StartPage"));
const QuestionsPage = lazy(() => import("@pages/MockPage/QuestionsPage"));
const ResultPage = lazy(() => import("@pages/MockPage/ResultPage"));

const AdminPage = lazy(() => import("@pages/AdminPage"));
const AdminContent = lazy(() => import("@pages/AdminPage/AdminContent"));
const UploadQuestionPage = lazy(
  () => import("@pages/AdminPage/UploadQuestionPage")
);

const SettingsPage = lazy(() => import("@pages/SettingsPage"));
const AccountSettings = lazy(
  () => import("@pages/SettingsPage/AccountSettings")
);
const GeneralSettings = lazy(
  () => import("@pages/SettingsPage/GeneralSettings")
);

const LegalPage = lazy(() => import("@pages/LegalPage"));
const DisclaimerPage = lazy(() => import("@pages/LegalPage/DisclaimerPage"));
const TermsOfServicePage = lazy(
  () => import("@pages/LegalPage/TermsOfServicePage")
);
const PrivacyPolicyPage = lazy(
  () => import("@pages/LegalPage/PrivacyPolicyPage")
);

/** Layout component for the main application structure */
export default function Layout() {
  return (
    <main id="panel-container">
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route
            index
            element={<HomePage />}
          />

          <Route
            path="/signup"
            element={<SignupPage />}
          />
          <Route
            path="/login"
            element={<LoginPage />}
          />

          <Route
            path="/practice"
            element={<PracticePage />}
          >
            <Route
              index
              element={
                <Navigate
                  to={"topics"}
                  replace
                />
              }
            />
            <Route
              path="topics"
              element={<TopicsPanel />}
            />
            <Route
              path="exams"
              element={<ExamsPanel />}
            />
          </Route>

          <Route
            path="topic/:topic"
            element={<TopicPage />}
          />

          <Route
            path="exam/:examId"
            element={<ExamPage />}
          >
            <Route
              index
              element={
                <Navigate
                  to={"info"}
                  replace
                />
              }
            />
            <Route
              path="info"
              element={<ExamInfo />}
            />
            <Route
              path="questions"
              element={<ExamQuestions />}
            />
          </Route>

          <Route
            path="/question/:questionId"
            element={<QuestionPage />}
          />

          <Route
            path="/changelog"
            element={<ChangelogPage />}
          />

          <Route
            path="/search"
            element={<SearchPage />}
          />

          <Route
            path="/user/:username"
            element={<ProfilePage />}
          />

          <Route element={<ProtectedRoute />}>
            <Route
              path="/mock/:ExamId"
              element={<MockPage />}
            >
              <Route
                path="start"
                element={<StartPage />}
              />
              <Route
                path="questions"
                element={<QuestionsPage />}
              />
              <Route
                path="result"
                element={<ResultPage />}
              />
            </Route>
          </Route>

          <Route element={<ProtectedRoute requiredRole="admin" />}>
            <Route
              path="/admin"
              element={<AdminPage />}
            >
              <Route
                index
                element={<AdminContent />}
              />
              <Route
                path="new/question"
                element={<UploadQuestionPage />}
              />
            </Route>
          </Route>

          <Route element={<ProtectedRoute />}>
            <Route
              path="/settings"
              element={<SettingsPage />}
            >
              <Route
                index
                element={
                  <Navigate
                    to={"general"}
                    replace
                  />
                }
              />
              <Route
                path="general"
                element={<GeneralSettings />}
              />
              <Route
                path="account"
                element={<AccountSettings />}
              />
            </Route>
          </Route>

          <Route
            path="/legal"
            element={<LegalPage />}
          >
            <Route
              path="disclaimer"
              element={<DisclaimerPage />}
            />
            <Route
              path="terms-of-service"
              element={<TermsOfServicePage />}
            />
            <Route
              path="privacy-policy"
              element={<PrivacyPolicyPage />}
            />
          </Route>

          <Route
            path="*"
            element={<PageNotFound404 />}
          />
        </Routes>
      </Suspense>
    </main>
  );
}
