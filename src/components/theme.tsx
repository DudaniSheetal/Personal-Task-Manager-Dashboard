import { IconMoon, IconSun } from "@tabler/icons-react";
import { useEffect, useState } from "react";

const ThemeSwitch = () => {
    const [dark, setDark] = useState<boolean>(false);

    useEffect(() => {
        const root = document.documentElement;
        if (dark) {
            root.classList.add("dark");
        } else {
            root.classList.remove("dark");
        }
    }, [dark]);

    return (
        <button
            onClick={() => setDark(!dark)}
        >
            {dark ? (
                <IconSun />
            ) : (
                <IconMoon />
            )}
        </button>
    )

}
export default ThemeSwitch;