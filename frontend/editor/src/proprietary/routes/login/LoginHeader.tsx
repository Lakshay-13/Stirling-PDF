import { LogoIcon } from "@app/components/shared/LogoIcon";
import { Wordmark } from "@app/components/shared/Wordmark";
import { DEFAULT_APP_NAME } from "@app/constants/branding";

interface LoginHeaderProps {
  title: string;
  subtitle?: string;
  centerOnly?: boolean;
}

export default function LoginHeader({
  title,
  subtitle,
  centerOnly = false,
}: LoginHeaderProps) {
  return (
    <div
      className={`login-header${centerOnly ? " login-header-centered" : ""}`}
    >
      <div className="login-header-logos">
        <LogoIcon alt={DEFAULT_APP_NAME} className="login-logo-icon" />
        <Wordmark alt={DEFAULT_APP_NAME} className="login-logo-text" />
      </div>
      {title && <h1 className="login-title">{title}</h1>}
      {subtitle && <p className="login-subtitle">{subtitle}</p>}
    </div>
  );
}
