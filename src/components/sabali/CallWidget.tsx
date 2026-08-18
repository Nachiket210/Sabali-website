export function CallWidget() {
  return (
    <a
      href="tel:+919082088736"
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-foreground text-background shadow-lg transition-transform duration-300 hover:scale-105"
      aria-label="Call Sabali The Band"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        className="h-6 w-6"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.6 3.5 9 3c.6-.1 1.2.2 1.4.8l1.1 2.8c.2.5.1 1-.3 1.4L9.7 8.9a14.5 14.5 0 0 0 5.4 5.4l.9-1.5c.3-.4.9-.6 1.4-.3l2.8 1.1c.6.2.9.8.8 1.4l-.5 2.4c-.1.6-.7 1-1.3 1C11.7 18.4 5.6 12.3 6 4.8c0-.6.4-1.2 1-1.3Z"
        />
      </svg>
    </a>
  );
}