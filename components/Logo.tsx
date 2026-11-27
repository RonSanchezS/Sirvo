// Logo oficial en vector (trazos del SVG de marca, sin redibujar). Sobre ciruela va en placa crema.
const ORANGE = "#D45023";
const PLUM = "#480E32";

// Logo completo apilado (viewBox 1254, recortado al contenido).
const STACK_STEAM = [
  "M519 258Q526 256 524 262C495 295 508 331 531 366C562 412 567 449 536 491C522 511 505 526 490 534Q480 539 484 530C515 482 503 442 478 402C456 367 448 348 461 314C472 286 496 267 519 258Z",
  "M647 152Q654 150 652 156C615 204 627 253 650 296C675 343 689 381 674 431C659 479 629 519 599 534Q589 539 592 530C629 468 620 413 593 358C569 307 560 274 577 228C591 191 619 163 647 152Z",
  "M761 255Q768 253 767 259C741 290 757 329 780 361C809 403 812 442 786 483C768 511 749 525 731 534Q721 539 725 530C756 482 750 440 726 397C704 361 698 335 711 304C722 280 740 263 761 255Z",
];
const STACK_BOWL =
  "M192 914C368 930 883 930 1057 912C1073 910 1082 920 1074 934C1014 1022 923 1064 776 1069C765 1069 763 1073 761 1080C758 1093 746 1099 731 1099H515C495 1099 485 1093 482 1078C480 1071 477 1069 467 1069C332 1065 240 1022 176 938C166 924 176 912 192 914Z";
const WORDMARK = [
  "M282 540C310 540 344 547 362 560C377 571 380 592 368 611C358 630 340 632 321 621C302 610 290 606 273 607C246 608 244 632 260 645C276 657 305 665 329 679C363 698 382 723 382 759C382 825 330 864 262 864C223 864 184 850 161 827C143 809 143 788 154 770C165 751 185 752 202 765C224 782 242 790 262 789C281 789 292 777 290 763C287 746 268 740 233 724C184 701 160 675 161 638C162 578 215 540 282 540Z",
  "M437 552C459 552 475 568 475 587C475 609 459 624 437 624C415 624 400 609 400 588C400 568 416 552 437 552Z",
  "M433 638C457 638 471 651 471 676V821C471 847 458 861 434 861C410 861 396 848 396 822V678C396 652 409 638 433 638Z",
  "M523 629C544 629 557 639 558 657C573 637 588 628 607 629C631 629 643 643 639 668C636 696 625 708 602 705C573 701 562 722 562 755V822C562 848 549 861 526 861C503 861 489 848 489 823V665C489 642 500 629 523 629Z",
  "M685 628C709 628 722 635 729 656L759 770L789 663C797 639 811 628 838 628C867 628 883 643 878 668C869 710 839 796 807 840C796 856 779 863 757 863C735 863 720 856 708 837C681 794 654 708 648 672C644 645 656 629 685 628Z",
  "M984 624C1054 624 1103 673 1103 745C1103 816 1052 867 982 867C913 867 865 817 865 746C865 675 914 624 984 624ZM984 693C962 693 947 714 947 743C947 773 961 794 983 794C1006 794 1021 773 1021 743C1021 714 1006 693 984 693Z",
];

// Variante compacta (viewBox 64): plato ciruela con vapor. También es el favicon (app/icon.svg).
export const ICON_STEAM = [
  "M21 15c-9 4-12 10-8 16 3 4 4 7 1 10 8-4 11-10 6-16-3-4-2-7 1-10Z",
  "M36 8c-11 5-14 12-9 20 3 5 4 9 0 13 10-5 13-12 8-20-4-5-3-9 1-13Z",
  "M49 15c-9 4-12 10-8 16 3 4 4 7 1 10 8-4 11-10 6-16-3-4-2-7 1-10Z",
];
const ICON_BOWL = "M8 44Q32 46 56 44Q58 44 57 46C52 53 44 55 38 55Q38 58 35 58H29Q26 58 26 55C20 55 12 53 7 46Q6 44 8 44Z";

const Wordmark = ({ fill }: { fill: string }) => (
  <g fill={fill} fillRule="evenodd">
    {WORDMARK.map((d) => (
      <path key={d} d={d} />
    ))}
  </g>
);

const LAYOUTS = {
  // Apilado: el logo oficial tal cual.
  stack: {
    viewBox: "138 147 970 957",
    ratio: 957 / 970,
    body: (
      <>
        <g fill={ORANGE}>
          {STACK_STEAM.map((d) => (
            <path key={d} d={d} />
          ))}
          <path d={STACK_BOWL} />
        </g>
        <Wordmark fill={PLUM} />
      </>
    ),
  },
  // Horizontal para barras: variante + wordmark, el texto centrado con el ícono.
  row: {
    viewBox: "5 6 160 54",
    ratio: 54 / 160,
    body: (
      <>
        <g fill={ORANGE}>
          {ICON_STEAM.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <path fill={PLUM} d={ICON_BOWL} />
        <g transform="translate(49.13 -40.1) scale(0.104)">
          <Wordmark fill={PLUM} />
        </g>
      </>
    ),
  },
};

// Solo la variante (plato con vapor), p. ej. para el sticker de mesa.
export function LogoMark({ size = 40 }: { size?: number }) {
  return (
    <svg viewBox="5 6 54 54" width={size} height={size} aria-hidden="true" focusable="false">
      <g fill={ORANGE}>
        {ICON_STEAM.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path fill={PLUM} d={ICON_BOWL} />
    </svg>
  );
}

export function Logo({ layout = "row", plate = false, width = 128 }: { layout?: keyof typeof LAYOUTS; plate?: boolean; width?: number }) {
  const { viewBox, ratio, body } = LAYOUTS[layout];
  const svg = (
    <svg viewBox={viewBox} width={width} height={Math.round(width * ratio)} role="img" aria-label="Sirvo">
      {body}
    </svg>
  );
  return plate ? <span className="logo-plate">{svg}</span> : svg;
}
