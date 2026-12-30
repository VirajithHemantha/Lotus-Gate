/* Interlocked AR */
export default function Monogram() {
  return (
    <svg className="monogram" viewBox="360 88 390 546" aria-hidden="true">
      {/* hairlines: left leg of the A, shared crossbar, bowl of the R */}
      <path
        d="M500 108 L394 392 M422 323 H635 C738 323 738 471 635 471 H550"
        fill="none"
        stroke="currentColor"
        strokeWidth="7"
      />
      {/* A: thick right leg and serifs */}
      <path d="M503 90 L515 108 L604 372 Q613 397 641 401 V406 H574 V401 Q592 397 586 378 L490 122 Z" />
      <path d="M392 384 L402 386 Q402 397 413 401 V406 H363 V401 Q385 398 392 384 Z" />
      {/* R: stem and leg */}
      <path d="M510 320 H552 V596 Q553 618 572 625 V631 H506 V625 Q524 618 525 596 V346 Q525 328 510 326 Z" />
      <path d="M602 470 H630 L690 575 Q712 615 747 626 V631 Q712 633 690 606 Z" />
    </svg>
  );
}
