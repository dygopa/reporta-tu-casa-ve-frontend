import { useTranslation } from "react-i18next";
import { useCitizenAuth } from "../../../../features/auth/hooks/authentication/useCitizenAuth";
import { Link, useLocation } from "react-router-dom";
import { Home, PlusCircle } from "lucide-react";
import { LanguageSwitcher } from "../../language-switcher";

export default function CitizenNavbar() {
    const { logout } = useCitizenAuth();
    const { t } = useTranslation();
    const location = useLocation();

    const navItems = [
        { to: "/citizen/dashboard", label: t("nav.myProperties"), icon: Home },
        { to: "/citizen/register", label: t("nav.register"), icon: PlusCircle },
    ];

    return (
        <div className="w-full flex flex-wrap justify-between items-center">
            <p className="text-lg font-medium text-app-text">{t("common.appName")}</p>
            <div className="w-fit flex justify-center items-center relative">
                <nav
                    className="flex flex-wrap items-center gap-1"
                    aria-label={t("common.appName")}
                >
                    {navItems.map(({ to, label, icon: Icon }) => {
                        const isActive = location.pathname === to;
                        return (
                            <Link
                                key={to}
                                to={to}
                                className={`inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${isActive
                                        ? "bg-app-forest text-white"
                                        : "text-app-muted hover:bg-app-surface hover:text-app-text"
                                    }`}
                            >
                                <Icon className="size-4" aria-hidden />
                                <span className="hidden sm:inline">{label}</span>
                            </Link>
                        );
                    })}
                </nav>
                <button
                    type="button"
                    onClick={logout}
                    className="ml-auto rounded-lg px-3 py-2 text-sm font-medium text-app-muted hover:bg-app-surface hover:text-app-text sm:ml-0"
                >
                    {t("common.logout")}
                </button>
                <LanguageSwitcher />
            </div>
        </div>
    );
}
