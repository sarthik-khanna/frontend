import { CreditCardIcon, ImageIcon, LinkSimpleIcon } from "@phosphor-icons/react/ssr";
import { cx } from "@/lib/cx";
import { COLORS, FONTS, type SiteColor, type SiteFont } from "./themes";

const BENEFITS = [
  { Icon: ImageIcon, text: "Post exclusive content for your subscribers" },
  { Icon: CreditCardIcon, text: "Sell memberships & one-off unlocks" },
  { Icon: LinkSimpleIcon, text: "Replace every other bio link with this one" },
];

const PANEL = "rounded-2xl border border-line bg-white p-7 shadow-panel";
const LEGEND = "text-[14px] font-medium text-secondary";

type CustomizePanelProps = {
  color: SiteColor;
  font: SiteFont;
  onColor: (color: SiteColor) => void;
  onFont: (font: SiteFont) => void;
};

export function CustomizePanel({ color, font, onColor, onFont }: CustomizePanelProps) {
  return (
    <section aria-labelledby="customize-title" className={cx(PANEL, "lg:h-[574px]")}>
      <h2 id="customize-title" className="text-[20px] font-bold text-primary">Make it yours</h2>
      <p className="mt-6 text-[14px] text-secondary">Pick a look for your site. You can change this anytime.</p>

      <fieldset className="mt-6">
        <legend className={LEGEND}>Color</legend>
        <div className="mt-6 flex gap-4">
          {COLORS.map((option) => (
            <label key={option.name} className="flex w-12 cursor-pointer flex-col items-center gap-2 text-[12px] text-secondary">
              <span className="flex size-12 items-center justify-center rounded-full has-checked:border-2 has-checked:border-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent">
                <input type="radio" name="color" className="sr-only" checked={option.name === color.name} onChange={() => onColor(option)} aria-label={option.name} />
                <span className="size-9 rounded-full" style={{ background: option.value }} />
              </span>
              <span aria-hidden>{option.name}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-6">
        <legend className={LEGEND}>Font</legend>
        <div className="mt-6 flex flex-col gap-2.5">
          {FONTS.map((option) => (
            <label
              key={option.name}
              className="flex h-[46px] cursor-pointer items-center gap-3 rounded-[10px] bg-sand px-3.5 text-[13px] text-primary ring-1 ring-line ring-inset has-checked:ring-[1.5px] has-checked:ring-ink has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input type="radio" name="font" className="sr-only" checked={option.name === font.name} onChange={() => onFont(option)} aria-label={option.name} />
              <span aria-hidden className="text-[18px]" style={{ fontFamily: option.family }}>Aa</span>
              {option.name}
            </label>
          ))}
        </div>
      </fieldset>
    </section>
  );
}

export function Benefits() {
  return (
    <ul className={cx(PANEL, "flex flex-col gap-6 text-[16px] text-secondary lg:h-[171px]")}>
      {BENEFITS.map(({ Icon, text }) => (
        <li key={text} className="flex items-center gap-3">
          <Icon size={18} aria-hidden className="shrink-0 text-primary" />
          {text}
        </li>
      ))}
    </ul>
  );
}
