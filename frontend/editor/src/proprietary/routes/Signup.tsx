import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useDocumentMeta } from "@app/hooks/useDocumentMeta";
import { useAuth } from "@app/auth/UseSession";
import AuthLayout from "@app/routes/authShared/AuthLayout";
import "@shared/auth/ui/auth.css";
import { BASE_PATH, withBasePath } from "@app/constants/app";
import loginHeader from "@shared/assets/login/LoginLightModeHeader.svg";
import { DEFAULT_APP_NAME, formatPageTitle } from "@app/constants/branding";

export default function Signup() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { session, loading } = useAuth();

  useEffect(() => {
    if (!loading && session) {
      navigate("/", { replace: true });
    }
  }, [session, loading, navigate]);

  const baseUrl = window.location.origin + BASE_PATH;

  useDocumentMeta({
    title: formatPageTitle(t("signup.inviteOnlyTitle", "Invite required")),
    description: t(
      "app.description",
      "The Free Adobe Acrobat alternative (10M+ Downloads)",
    ),
    ogTitle: formatPageTitle(t("signup.inviteOnlyTitle", "Invite required")),
    ogDescription: t(
      "app.description",
      "The Free Adobe Acrobat alternative (10M+ Downloads)",
    ),
    ogImage: `${baseUrl}/og_images/home.png`,
    ogUrl: `${window.location.origin}${window.location.pathname}`,
  });

  return (
    <AuthLayout>
      <div className="auth-logo-block">
        <img
          src={loginHeader}
          alt={DEFAULT_APP_NAME}
          className="auth-logo-header auth-logo-header--light"
        />
        <img
          src={withBasePath("/modern-logo/LoginDarkModeHeader.svg")}
          alt={DEFAULT_APP_NAME}
          className="auth-logo-header auth-logo-header--dark"
        />
      </div>

      <div
        className="auth-section"
        style={{
          padding: "1.5rem",
          marginTop: "1rem",
          borderRadius: "0.75rem",
          backgroundColor: "rgba(124, 93, 255, 0.08)",
          border: "1px solid rgba(124, 93, 255, 0.22)",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            margin: "0 0 0.75rem 0",
            color: "var(--text-primary)",
            fontSize: "1.25rem",
            fontWeight: 700,
          }}
        >
          {t("signup.inviteOnlyTitle", "Invite required")}
        </h2>
        <p
          style={{
            margin: 0,
            color: "var(--text-secondary)",
            lineHeight: 1.6,
          }}
        >
          {t(
            "signup.inviteOnlyBody",
            "Public signup is disabled for this workspace. Ask an administrator to create your account or send you an invite link.",
          )}
        </p>
      </div>

      <button
        type="button"
        onClick={() => navigate("/login")}
        className="auth-cta-button px-4 py-[0.75rem] rounded-[0.625rem] text-base font-semibold mt-5 border-0 cursor-pointer"
        style={{ width: "100%" }}
      >
        {t("login.logIn", "Log In")}
      </button>
    </AuthLayout>
  );
}
