import { IconClipboardListFilled } from "@tabler/icons-react";
import ThemeSwitch from "./theme";

const Header = () => {
    return (
        <header className="flex items-center justify-between px-6 py-4 border-b bg-white dark:bg-gray-900 dark:border-gray-700">
            <div className="flex items-center gap-3">
                <IconClipboardListFilled />
                <h1 className="text-xl font-semibold text-gray-800 dark:text-white">
                    Personal Task Manager
                </h1>
            </div>
            <ThemeSwitch />
        </header>
    );
};

export default Header;
