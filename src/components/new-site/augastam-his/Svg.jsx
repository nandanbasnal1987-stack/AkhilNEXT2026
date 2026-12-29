export default function Svg() {
  return (
    <svg width="0" height="0" style={{"position": "absolute"}} aria-hidden="true" focusable="false">
      <defs>{" "}<filter id="knock" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 .32  0 0 0 0 .39  0 0 0 0 .48  -.42 -.826 -.154 0 1.32" />
        </filter>{" "}<filter id="knock-h" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 .04  0 0 0 0 .16  0 0 0 0 .34  -.42 -.826 -.154 0 1.32" />
        </filter>{" "}<filter id="knock-w" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.42 -.826 -.154 0 1.32" />
        </filter>{" "}<filter id="knock-w2" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  -.47 -1.57 -.16 0 2.08" result="k" />
          <feComposite in="k" in2="SourceAlpha" operator="in" />
        </filter>{" "}<filter id="knock-c" colorInterpolationFilters="sRGB">
          <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  -.47 -1.57 -.16 0 2.08" result="k" />
          <feComposite in="k" in2="SourceAlpha" operator="in" />
        </filter>{" "}</defs>
    </svg>
  );
}
