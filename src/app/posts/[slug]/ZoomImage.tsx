"use client";

import { Maximize2 } from "lucide-react";
import Zoom from "react-medium-image-zoom";
import "react-medium-image-zoom/dist/styles.css";
import styles from "./article.module.css";

function Expand() {
  return <><Maximize2 size={15} aria-hidden="true" />이미지 확대</>;
}

export default function ZoomImage({ children, original }: {
  children: React.ReactNode;
  original?: string;
}) {
  return (
    <span className={original ? styles.cover : styles.inlineImage}>
      <Zoom wrapElement="span" classDialog={styles.dialog} zoomMargin={12}
        zoomImg={original ? { src: original } : undefined}
        IconZoom={original ? undefined : Expand}
        a11yNameButtonZoom="이미지 확대" a11yNameButtonUnzoom="확대 닫기">
        {children}
      </Zoom>
    </span>
  );
}
