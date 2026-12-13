import { useEffect, useState } from "react";

export function useTypingEffect(roles: readonly string[], reduceMotion: boolean) {
  const initialRole = roles[0] ?? "";
  const [displayed, setDisplayed] = useState(initialRole);

  useEffect(() => {
    if (reduceMotion || roles.length === 0) {
      setDisplayed(initialRole);
      return;
    }

    let roleIndex = 0;
    let characterIndex = 0;
    let deleting = false;
    let timeoutId = 0;

    const tick = () => {
      const role = roles[roleIndex] ?? initialRole;
      if (!deleting) {
        characterIndex = Math.min(characterIndex + 1, role.length);
        setDisplayed(role.slice(0, characterIndex));
        if (characterIndex >= role.length) {
          deleting = true;
          timeoutId = window.setTimeout(tick, 1250);
          return;
        }
      } else {
        characterIndex = Math.max(characterIndex - 1, 0);
        setDisplayed(role.slice(0, characterIndex));
        if (characterIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          timeoutId = window.setTimeout(tick, 320);
          return;
        }
      }
      timeoutId = window.setTimeout(tick, deleting ? 42 : 78);
    };

    timeoutId = window.setTimeout(tick, 250);
    return () => window.clearTimeout(timeoutId);
  }, [initialRole, reduceMotion, roles]);

  return displayed;
}
