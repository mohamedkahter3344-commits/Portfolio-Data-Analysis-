import { useEffect, useState } from "react";

export function useTypingEffect(roles: readonly string[]) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    const uniqueRoles = [...new Set(roles)];
    if (uniqueRoles.length === 0) {
      setDisplayed("");
      return;
    }

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId = 0;

    const tick = () => {
      const role = uniqueRoles[roleIndex] ?? "";
      if (!deleting) {
        characterIndex = Math.min(characterIndex + 1, role.length);
        setDisplayed(role.slice(0, characterIndex));
        if (characterIndex >= role.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1800);
          return;
        }
      } else {
        characterIndex = Math.max(characterIndex - 1, 0);
        setDisplayed(role.slice(0, characterIndex));
        if (characterIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % uniqueRoles.length;
          timeoutId = window.setTimeout(tick, 400);
          return;
        }
      }
      timeoutId = window.setTimeout(tick, deleting ? 45 : 80);
    };

    setDisplayed("");
    timeoutId = window.setTimeout(tick, 80);
    return () => window.clearTimeout(timeoutId);
  }, [roles]);

  return displayed;
}
