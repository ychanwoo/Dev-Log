"use client";

import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import styles from "./article.module.css";

export default function ZoomImage({ children, label, original }: {
  children: React.ReactNode;
  label: string;
  original?: string;
}) {
  return (
    <span className={original ? styles.cover : styles.inlineImage}>
      <Zoom wrapElement="span" classDialog={styles.dialog} zoomMargin={12}
        zoomImg={original ? { src: original } : undefined}
        a11yNameButtonZoom={label + " 확대"} a11yNameButtonUnzoom="확대 닫기">
        {children}
      </Zoom>
    </span>
  );
}
