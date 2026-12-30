import { useEffect, useRef, useState } from "react";
import { useLanguage } from "../../components/language-context";

type SocialLinksProps = {
  compact?: boolean;
  inverse?: boolean;
};

export default function SocialLinks({
  compact = false,
  inverse = false,
}: SocialLinksProps) {
  const { t } = useLanguage();
  const [openQr, setOpenQr] = useState<"wechat" | "telegram" | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpenQr(null);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    return () => document.removeEventListener("mousedown", onPointerDown);
  }, []);

  return (
    <div ref={rootRef} className={compact ? "" : "pt-2"}>
      {!compact && (
        <h3
          className={`mb-3 font-semibold ${inverse ? "landing-contact-label" : "text-mingtai-blue"}`}
        >
          {t("Follow us", "ติดตามเรา", "关注我们")}
        </h3>
      )}

      <div className="flex flex-wrap gap-3">
        <a
          href="https://www.facebook.com/people/Ming-Tai/100071655926962"
          target="_blank"
          rel="noopener noreferrer"
          className="h-10 w-10 bg-[#1877F2] rounded-md flex items-center justify-center hover:opacity-90 transition-opacity"
          aria-label="Facebook"
        >
          <i className="fab fa-facebook-f text-white" aria-hidden="true" />
        </a>

        <a
          href="https://www.linkedin.com/in/admin-mingtai-a84297289/"
          target="_blank"
          rel="noopener noreferrer"
          className="h-10 w-10 bg-[#0077B5] rounded-md flex items-center justify-center hover:opacity-90 transition-opacity"
          aria-label="LinkedIn"
        >
          <i className="fab fa-linkedin-in text-white" aria-hidden="true" />
        </a>

        <a
          href="https://www.youtube.com/watch?v=rQU7LoGYnCw"
          target="_blank"
          rel="noopener noreferrer"
          className="h-10 w-10 bg-[#FF0000] rounded-md flex items-center justify-center hover:opacity-90 transition-opacity"
          aria-label="YouTube"
        >
          <i className="fab fa-youtube text-white" aria-hidden="true" />
        </a>

        <div className="relative">
          <button
            type="button"
            className="h-10 w-10 bg-[#07C160] rounded-md flex items-center justify-center hover:opacity-90 transition-opacity"
            aria-label="WeChat"
            aria-expanded={openQr === "wechat"}
            onClick={() =>
              setOpenQr((current) => (current === "wechat" ? null : "wechat"))
            }
          >
            <i className="fab fa-weixin text-white" aria-hidden="true" />
          </button>
          {openQr === "wechat" && (
            <div className="absolute z-20 bottom-12 left-1/2 w-44 -translate-x-1/2 rounded-md border border-gray-200 bg-white p-3 shadow-lg">
              <img
                src="/images/social-links/weChat.jpeg"
                alt="WeChat QR Code"
                className="h-auto w-full"
              />
              <p className="mt-2 text-center text-xs font-medium text-mingtai-dark">
                {t("Scan to add", "สแกนเพื่อเพิ่ม", "扫码添加")}
              </p>
            </div>
          )}
        </div>

        <div className="relative">
          <button
            type="button"
            className="h-10 w-10 bg-[#0088CC] rounded-md flex items-center justify-center hover:opacity-90 transition-opacity"
            aria-label="Telegram"
            aria-expanded={openQr === "telegram"}
            onClick={() =>
              setOpenQr((current) =>
                current === "telegram" ? null : "telegram",
              )
            }
          >
            <i
              className="fab fa-telegram-plane text-white"
              aria-hidden="true"
            />
          </button>
          {openQr === "telegram" && (
            <div className="absolute z-20 bottom-12 right-0 w-44 rounded-md border border-gray-200 bg-white p-3 shadow-lg sm:left-1/2 sm:right-auto sm:-translate-x-1/2">
              <img
                src="/images/social-links/telegram-mingtai.jpeg"
                alt="Telegram QR Code"
                className="h-auto w-full"
              />
              <p className="mt-2 text-center text-xs font-medium text-mingtai-dark">
                {t("Scan to join", "สแกนเพื่อเข้าร่วม", "扫码加入")}
              </p>
            </div>
          )}
        </div>
      </div>

      {!compact && (
        <p
          className={`mt-3 text-sm ${inverse ? "landing-contact-text" : "text-[hsl(210,15%,45%)]"}`}
        >
          {t(
            "Tap WeChat or Telegram to show a QR code.",
            "แตะ WeChat หรือ Telegram เพื่อแสดง QR Code",
            "点击微信或 Telegram 显示二维码。",
          )}
        </p>
      )}
    </div>
  );
}
