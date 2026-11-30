'use client';

import { useMemo } from "react";
import { getAllBoxModels, BOX_LISTING_IMAGES } from "@/data/boxes-data";
import BoxPDPView from "@/components/boxes/BoxPDPView";

export { BOX_LISTING_IMAGES };

export default function JewelleryBoxesClient() {
  const allModels = useMemo(() => getAllBoxModels(), []);
  const defaultModel = allModels[0];

  if (!defaultModel) {
    return null;
  }

  return (
    <BoxPDPView
      model={defaultModel}
      allModels={allModels}
    />
  );
}
