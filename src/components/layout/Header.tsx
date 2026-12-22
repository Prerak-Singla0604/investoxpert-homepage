import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";

/** Logo and "Contact Us" button. It sits on top of the hero photo, as in the design. */
export function Header() {
  return (
    <header className="mx-auto flex w-full max-w-[1240px] items-center justify-between px-5 pt-5 sm:px-8 lg:pt-7 xl:px-0">
      <Logo className="block w-[110px] sm:w-[142px]" />
      <a
        href="#contact"
        className={buttonClasses({
          variant: "white",
          className: "h-11 rounded-full px-5 text-sm sm:h-[72px] sm:px-8 sm:text-base",
        })}
      >
        Contact Us
      </a>
    </header>
  );
}
